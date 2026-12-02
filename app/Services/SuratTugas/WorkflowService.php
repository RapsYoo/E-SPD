<?php

namespace App\Services\SuratTugas;

use App\Exceptions\WorkflowException;
use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\User;
use App\Services\Admin\RbacService;
use App\Support\SuratTugasStatus as S;
use Illuminate\Database\UniqueConstraintViolationException;
use Illuminate\Support\Facades\DB;

/**
 * Transisi status pada alur Surat Tugas: disposisi Kapus, penomoran TU, TTD PPK, draft aktor, arsip, cetak.
 * Pelanggaran peran/status dilempar sebagai WorkflowException (dirender sebagai redirect back + flash error).
 */
class WorkflowService
{
    public function __construct(private AuditLogger $audit) {}

    /** Draft hanya dapat dibuka pada status tertentu dan oleh admin/pemilik yang memiliki izin surat_tugas.create. */
    public function assertDraftAccessible(SuratTugas $suratTugas, ?User $user): void
    {
        abort_unless(in_array($suratTugas->status, S::EDITABLE_DRAFT, true), 404);
        abort_unless(
            $user?->role === 'admin' || (
                app(RbacService::class)->hasPermission($user, 'surat_tugas.create')
                && $suratTugas->user_id === $user?->id
            ),
            403,
            'Anda tidak memiliki akses ke draft ini.'
        );
    }

    // Step 3: Disposisi Kapus
    public function disposisi(SuratTugas $suratTugas, User $user, array $validated): void
    {
        $this->assertModule($user, 'surat_tugas.disposisi', 'Hanya Kepala Pusat (Kapus) atau Admin yang berhak memberikan disposisi.');
        $this->assertStatus($suratTugas, S::MENUNGGU_DISPOSISI_KAPUS, 'Disposisi Kapus hanya dapat dilakukan setelah usulan dikirim oleh Sesparlu.');

        $status = match ($validated['kapus_decision']) {
            'YA' => S::MENUNGGU_PENOMORAN_TU,
            'REVISI' => S::DISPOSISI_KAPUS_REVISI,
            'STOP' => S::DISPOSISI_KAPUS_STOP,
            default => S::MENUNGGU_DISPOSISI_KAPUS,
        };

        $draftData = $suratTugas->draft_data ?? [];
        unset($draftData['kapus']);

        $kapus = $this->kapusAktif($user);

        $dari = $suratTugas->status;
        $nomorSt = $validated['kapus_decision'] === 'YA'
            ? (trim((string) ($validated['nomor_st'] ?? $suratTugas->nomor_st)) ?: null)
            : $suratTugas->nomor_st;

        try {
            $suratTugas->update([
                'kapus_decision' => $validated['kapus_decision'],
                'catatan_kapus' => $validated['catatan_kapus'] ?? null,
                'nomor_st' => $nomorSt,
                'kapus_nama_snapshot' => $validated['kapus_decision'] === 'YA'
                    ? ($kapus['nama'] ?? $suratTugas->kapus_nama_snapshot)
                    : $suratTugas->kapus_nama_snapshot,
                'kapus_nip_snapshot' => $validated['kapus_decision'] === 'YA'
                    ? ($kapus['nip'] ?? $suratTugas->kapus_nip_snapshot)
                    : $suratTugas->kapus_nip_snapshot,
                'status' => $status,
                'draft_data' => $draftData ?: null,
            ]);
        } catch (UniqueConstraintViolationException $e) {
            throw new WorkflowException('Nomor ST sudah dipakai surat lain. Gunakan nomor berbeda.', 0, $e);
        }

        $keterangan = $validated['catatan_kapus'] ?? null;
        if ($validated['kapus_decision'] === 'YA' && $nomorSt) {
            $keterangan = trim('No. ST: '.$nomorSt.($keterangan ? ' | '.$keterangan : ''));
        }

        $this->audit->log($suratTugas->fresh(), 'DISPOSISI_'.$validated['kapus_decision'], $dari, $status, $keterangan);
    }

    // Step 4: Penomoran Resmi TU
    public function penomoran(SuratTugas $suratTugas, User $user, array $validated): void
    {
        $this->assertModule($user, 'surat_tugas.penomoran', 'Hanya Tata Usaha (TU) atau Admin yang berhak melakukan penomoran naskah dinas.');
        $this->assertStatus($suratTugas, S::MENUNGGU_PENOMORAN_TU, 'Penomoran TU hanya dapat dilakukan setelah disposisi Kapus menyetujui usulan.');

        $draftData = $suratTugas->draft_data ?? [];
        unset($draftData['tu']);

        $kapus = $this->kapusAktif();
        $ppk = $this->ppkSnapshot($suratTugas->ppk_id);

        try {
            // P1: lock baris agar dua TU tidak bisa rebut nomor yang sama.
            $dari = $suratTugas->status;
            $resolvedNomorSt = ! empty($validated['nomor_st']) ? $validated['nomor_st'] : $suratTugas->nomor_st;

            DB::transaction(function () use ($suratTugas, $validated, $draftData, $kapus, $ppk, $resolvedNomorSt) {
                SuratTugas::whereKey($suratTugas->id)->lockForUpdate()->firstOrFail();
                $suratTugas->update([
                    'nomor_st' => $resolvedNomorSt,
                    'nomor_spd' => $validated['nomor_spd'],
                    'tanggal_surat' => $validated['tanggal_surat'],
                    'status' => S::SELESAI_TERBIT,
                    // Pertahankan snapshot Kapus & PPK yang sudah terkunci saat pengajuan/disposisi; hanya isi jika masih kosong.
                    'kapus_nama_snapshot' => $suratTugas->kapus_nama_snapshot ?: $kapus['nama'],
                    'kapus_nip_snapshot' => $suratTugas->kapus_nip_snapshot ?: $kapus['nip'],
                    'ppk_nama_snapshot' => $suratTugas->ppk_nama_snapshot ?: $ppk['nama'],
                    'ppk_nip_snapshot' => $suratTugas->ppk_nip_snapshot ?: $ppk['nip'],
                    'draft_data' => $draftData ?: null,
                ]);
            });
            $this->audit->log($suratTugas->fresh(), 'PENOMORAN', $dari, S::SELESAI_TERBIT, 'ST: '.$resolvedNomorSt.' | SPD: '.$validated['nomor_spd']);
        } catch (UniqueConstraintViolationException $e) {
            throw new WorkflowException('Nomor ST/SPD sudah dipakai surat lain. Gunakan nomor berbeda.', 0, $e);
        }
    }

    // Step 5: Signature PPK
    public function signPpk(SuratTugas $suratTugas, User $user, bool $isSigned): void
    {
        $this->assertModule($user, 'surat_tugas.sign_ppk', 'Hanya Pejabat Pembuat Komitmen (PPK) atau Admin yang berhak menyematkan TTD digital.');
        $this->assertStatus($suratTugas, S::SELESAI_TERBIT, 'TTD PPK dapat dilakukan setelah dokumen selesai diterbitkan oleh TU.');

        $draftData = $suratTugas->draft_data ?? [];
        unset($draftData['ppk']);

        $suratTugas->update([
            'is_ppk_signed' => $isSigned,
            'signed_at' => $isSigned ? now() : null,
            'draft_data' => $draftData ?: null,
        ]);
        $this->audit->log(
            $suratTugas->fresh(),
            $isSigned ? 'TTD_PPK' : 'BATAL_TTD_PPK',
            S::SELESAI_TERBIT,
            S::SELESAI_TERBIT,
            $isSigned ? 'PPK menandatangani SPD' : 'TTD PPK dibatalkan'
        );
    }

    /** Simpan draft sementara milik aktor (kapus/tu/ppk) tanpa mengubah status surat. */
    public function saveActorDraft(SuratTugas $suratTugas, string $actor, array $validated): void
    {
        $draftData = $suratTugas->draft_data ?? [];
        $draftData[$actor] = array_merge($draftData[$actor] ?? [], $validated, [
            'saved_at' => now()->toISOString(),
        ]);
        $suratTugas->update(['draft_data' => $draftData]);
    }

    /** Soft-delete (arsip) oleh admin; bisa dipulihkan. */
    public function archive(SuratTugas $suratTugas, ?User $user): void
    {
        abort_unless($user?->role === 'admin', 403, 'Hanya Admin yang dapat menghapus histori Surat Tugas.');

        // P1: soft-delete recoverable — jangan hapus file/snapshot permanen di sini.
        // File fisik hanya dihapus saat forceDelete (via tinker/console), bukan dari UI.
        $this->audit->log($suratTugas, 'HAPUS', $suratTugas->status, null, 'Soft-delete oleh admin');
        $suratTugas->delete();
    }

    /**
     * Usulan yang dihentikan Kapus dapat dibuka kembali oleh pengusul (pemilik) atau admin sebagai draft baru,
     * sehingga alur tidak berhenti buntu. Catatan Kapus dipertahankan sebagai acuan perbaikan.
     */
    public function ajukanUlang(SuratTugas $suratTugas, User $user): void
    {
        $isOwner = app(RbacService::class)->hasPermission($user, 'surat_tugas.create')
            && $suratTugas->user_id === $user->id;
        if ($user->role !== 'admin' && ! $isOwner) {
            throw new WorkflowException('Hanya pengusul surat ini atau Admin yang dapat mengajukan ulang.');
        }
        $this->assertStatus($suratTugas, S::DISPOSISI_KAPUS_STOP, 'Pengajuan ulang hanya untuk usulan yang dihentikan Kapus.');

        $suratTugas->update([
            'status' => S::DRAFT,
            'nomor_st' => null,
            'kapus_decision' => null,
            'kapus_nama_snapshot' => null,
            'kapus_nip_snapshot' => null,
            'draft_step' => 1,
        ]);
        $this->audit->log($suratTugas->fresh(), 'AJUKAN_ULANG', S::DISPOSISI_KAPUS_STOP, S::DRAFT, 'Usulan dibuka kembali sebagai draft setelah dihentikan Kapus');
    }

    /**
     * Sesparlu atau Admin dapat menarik kembali surat yang sudah disetujui Kapus (MENUNGGU_PENOMORAN_TU)
     * selama TU belum memberikan nomor resmi, agar surat dapat direvisi dan diajukan ulang.
     *
     * @throws WorkflowException
     */
    public function tarikKembali(SuratTugas $suratTugas, User $user, string $alasan): void
    {
        $isOwner = app(RbacService::class)->hasPermission($user, 'surat_tugas.create')
            && $suratTugas->user_id === $user->id;

        if ($user->role !== 'admin' && ! $isOwner) {
            throw new WorkflowException('Hanya pengusul surat ini atau Admin yang dapat menarik kembali surat.');
        }

        $this->assertStatus(
            $suratTugas,
            S::MENUNGGU_PENOMORAN_TU,
            'Penarikan kembali hanya dapat dilakukan saat surat sedang menunggu penomoran oleh TU.'
        );

        $dari = $suratTugas->status;
        $suratTugas->update([
            'status' => S::DRAFT,
            'nomor_st' => null,
            'kapus_decision' => null,
            'kapus_nama_snapshot' => null,
            'kapus_nip_snapshot' => null,
            'draft_step' => 1,
        ]);

        $this->audit->log($suratTugas->fresh(), 'TARIK_KEMBALI', $dari, S::DRAFT, $alasan);
    }

    /**
     * TU atau pihak berwenang (RBAC surat_tugas.tarik_nomor) menarik nomor surat ST & SPD yang sudah terbit,
     * sehingga status kembali ke DRAFT agar Sesparlu/pengusul dapat merevisi seluruh persuratan termasuk RPD & Nominatif.
     *
     * @throws WorkflowException
     */
    public function tarikNomor(SuratTugas $suratTugas, User $user, string $alasan): void
    {
        $this->assertModule(
            $user,
            'surat_tugas.tarik_nomor',
            'Anda tidak memiliki hak akses untuk menarik nomor surat.'
        );

        $this->assertStatus(
            $suratTugas,
            S::SELESAI_TERBIT,
            'Penarikan nomor surat hanya dapat dilakukan pada surat yang sudah selesai terbit (bernomor ST & SPD).'
        );

        $dari = $suratTugas->status;
        $oldNomorSt = $suratTugas->nomor_st ?: '-';
        $oldNomorSpd = $suratTugas->nomor_spd ?: '-';

        $draftData = $suratTugas->draft_data ?? [];
        unset($draftData['tu'], $draftData['ppk'], $draftData['kapus']);

        $suratTugas->update([
            'status' => S::DRAFT,
            'nomor_st' => null,
            'nomor_spd' => null,
            'is_ppk_signed' => false,
            'signed_at' => null,
            'kapus_decision' => null,
            'kapus_nama_snapshot' => null,
            'kapus_nip_snapshot' => null,
            'pembiayaan_status' => $suratTugas->pembiayaan_status === SuratTugas::PEMBIAYAAN_BELUM_DIISI
                ? SuratTugas::PEMBIAYAAN_BELUM_DIISI
                : SuratTugas::PEMBIAYAAN_MENUNGGU,
            'pembiayaan_approved_at' => null,
            'pembiayaan_approved_by' => null,
            'draft_data' => $draftData ?: null,
            'draft_step' => 1,
        ]);

        $this->audit->log(
            $suratTugas->fresh(),
            'TARIK_NOMOR',
            $dari,
            S::DRAFT,
            "Nomor surat ditarik (ST: {$oldNomorSt} | SPD: {$oldNomorSpd}). Alasan: {$alasan}"
        );
    }

    /**
     * Pejabat Kapus aktif (akun role kapus atau pegawai berjabatan Kepala Pusat) untuk penandatangan Surat Tugas.
     *
     * @return array{nama: ?string, nip: ?string}
     */
    public function kapusAktif(?User $actor = null): array
    {
        $kapus = ($actor && $actor->role === 'kapus')
            ? $actor->loadMissing('pegawai')
            : User::with('pegawai')->where('role', 'kapus')->orderBy('id')->first();

        $nama = $kapus?->pegawai?->nama ?? $kapus?->name;
        $nip = $kapus?->pegawai?->nip;

        // Fallback ke master pegawai bila akun kapus belum ditautkan ke pegawai_id atau belum ada akun kapus.
        if (! $nama || ! $nip) {
            $pegawaiKapus = null;
            if ($nama) {
                $pegawaiKapus = Pegawai::where('nama', $nama)->first();
            }
            if (! $pegawaiKapus) {
                $pegawaiKapus = Pegawai::where('is_active', true)
                    ->where(function ($q) {
                        $q->where('jabatan', 'like', '%Kepala Pusat%')
                            ->orWhere('jabatan', 'like', '%Kapus%');
                    })
                    ->orderBy('id')
                    ->first();
            }

            $nama = $nama ?: $pegawaiKapus?->nama;
            $nip = $nip ?: $pegawaiKapus?->nip;
        }

        return [
            'nama' => $nama,
            'nip' => $nip,
        ];
    }

    /**
     * Ambil snapshot nama & NIP PPK dari akun PPK dan master pegawai terkait.
     *
     * @return array{nama: ?string, nip: ?string}
     */
    public function ppkSnapshot(?int $ppkId): array
    {
        if (! $ppkId) {
            return ['nama' => null, 'nip' => null];
        }

        $ppk = User::with('pegawai')->find($ppkId);
        if (! $ppk) {
            return ['nama' => null, 'nip' => null];
        }

        $nama = $ppk->pegawai?->nama ?? $ppk->name;
        $nip = $ppk->pegawai?->nip;

        if (! $nip && $nama) {
            $nip = Pegawai::where('nama', $nama)->value('nip');
        }

        return [
            'nama' => $nama,
            'nip' => $nip ?? '',
        ];
    }

    /**
     * Pastikan surat yang sudah disetujui Kapus / siap dicetak / selesai terbit memiliki snapshot
     * Kapus & PPK yang terkunci permanen di database agar perubahan DB di kemudian hari tidak mengubah arsip surat.
     */
    public function ensureSnapshotsLocked(SuratTugas $suratTugas): void
    {
        if (! in_array($suratTugas->status, [S::MENUNGGU_DISPOSISI_KAPUS, S::DISPOSISI_KAPUS_YA, S::MENUNGGU_PENOMORAN_TU, S::SELESAI_TERBIT], true)) {
            return;
        }

        $updates = [];

        if (! $suratTugas->kapus_nama_snapshot || ! $suratTugas->kapus_nip_snapshot) {
            $kapus = $this->kapusAktif();
            if (! $suratTugas->kapus_nama_snapshot && $kapus['nama']) {
                $updates['kapus_nama_snapshot'] = $kapus['nama'];
            }
            if (! $suratTugas->kapus_nip_snapshot && $kapus['nip']) {
                $updates['kapus_nip_snapshot'] = $kapus['nip'];
            }
        }

        if ($suratTugas->ppk_id && (! $suratTugas->ppk_nama_snapshot || ! $suratTugas->ppk_nip_snapshot)) {
            $ppk = $this->ppkSnapshot($suratTugas->ppk_id);
            if (! $suratTugas->ppk_nama_snapshot && $ppk['nama']) {
                $updates['ppk_nama_snapshot'] = $ppk['nama'];
            }
            if (! $suratTugas->ppk_nip_snapshot && $ppk['nip']) {
                $updates['ppk_nip_snapshot'] = $ppk['nip'];
            }
        }

        if (! empty($updates)) {
            $suratTugas->update($updates);
        }
    }

    /** P1: akses cetak luas — ketika sudah SELESAI_TERBIT, semua user yang berhak melihat surat dapat melihat/mencetak dokumen. */
    public function canPrint(SuratTugas $suratTugas, ?User $user): bool
    {
        if (! $user || ! app(RbacService::class)->hasPermission($user, 'surat_tugas.print')) {
            return false;
        }

        if ($user->role === S::PEGAWAI_ROLE) {
            return $this->canView($suratTugas, $user);
        }

        if ($suratTugas->status === S::SELESAI_TERBIT) {
            return $this->canView($suratTugas, $user);
        }

        if (
            $suratTugas->status === S::MENUNGGU_DISPOSISI_KAPUS
            && app(RbacService::class)->hasPermission($user, 'surat_tugas.disposisi')
        ) {
            return true;
        }

        $isOwner = $suratTugas->user_id === $user->id;
        $allowedRole = in_array($user->role, S::PRINT_ROLES, true)
            || $isOwner
            || app(RbacService::class)->hasAnyPermission($user, [
                'surat_tugas.disposisi',
                'surat_tugas.penomoran',
                'surat_tugas.sign_ppk',
            ]);
        $allowedStatus = in_array($suratTugas->status, S::PRINTABLE, true);

        return $allowedRole && $allowedStatus;
    }

    /** Role pegawai hanya boleh melihat surat terbit yang menugaskan dirinya; role lain tidak dibatasi selama modul surat_tugas.view aktif. */
    public function canView(SuratTugas $suratTugas, ?User $user): bool
    {
        if (! $user || ! app(RbacService::class)->hasPermission($user, 'surat_tugas.view')) {
            return false;
        }

        if ($user->role !== S::PEGAWAI_ROLE) {
            return true;
        }

        return in_array($suratTugas->status, S::PEGAWAI_VISIBLE, true)
            && $suratTugas->isDiikutiPegawai($user->pegawai_id);
    }

    public function logPrint(SuratTugas $suratTugas, ?User $user): void
    {
        $this->audit->log($suratTugas, 'CETAK', $suratTugas->status, $suratTugas->status, 'Dokumen dicetak oleh '.$user?->role);
    }

    private function assertModule(User $user, string $moduleKey, string $message): void
    {
        if (! app(RbacService::class)->hasPermission($user, $moduleKey)) {
            throw new WorkflowException($message);
        }
    }

    private function assertStatus(SuratTugas $suratTugas, string $status, string $message): void
    {
        if ($suratTugas->status !== $status) {
            throw new WorkflowException($message);
        }
    }
}
