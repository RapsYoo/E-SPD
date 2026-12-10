<?php

namespace App\Services\SuratTugas;

use App\Models\SuratTugas;
use App\Models\User;
use App\Support\SuratTugasStatus;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

/**
 * Pengiriman usulan dan penyimpanan nota tahap awal sebelum draft lengkap dikirim ke Kapus.
 */
class SubmissionService
{
    public function __construct(
        private AttachmentService $attachments,
        private PegawaiSnapshotService $snapshots,
        private WorkflowService $workflow,
        private AuditLogger $audit,
    ) {}

    /** Pesan sukses untuk pengiriman lengkap, mengikuti status akhir. */
    public function messageFor(SuratTugas $suratTugas): string
    {
        return match ($suratTugas->status) {
            SuratTugasStatus::MENUNGGU_PENOMORAN_TU => 'Surat Tugas & SPD berhasil dikirim ke TU untuk verifikasi dan penomoran.',
            SuratTugasStatus::MENUNGGU_DISPOSISI_KAPUS => 'Nota/undangan beserta draft Surat Tugas & SPD berhasil dikirim ke Kapus untuk disposisi.',
            default => 'Pengajuan Surat Tugas berhasil disimpan.',
        };
    }

    /**
     * Simpan nota/undangan sebagai draft; dokumen belum dikirim ke Kapus.
     *
     * @param  array<string, mixed>  $validated
     */
    public function submitNote(array $validated, ?UploadedFile $undangan, ?UploadedFile $setneg, User $user, ?SuratTugas $draft = null): SuratTugas
    {
        $files = $this->attachments->store($undangan, $setneg, $draft);

        $draftData = $draft?->draft_data ?? [];
        unset($draftData['kapus']);
        $draftData = array_merge($draftData, $files->names);

        $values = [
            'user_id' => $draft?->user_id ?? $user->id,
            'kategori_perjalanan' => $validated['kategori_perjalanan'],
            'sumber_asal' => $validated['sumber_asal'],
            'nomor_nota' => $validated['nomor_nota'],
            'pengirim_nota' => $validated['pengirim_nota'],
            'tanggal_nota' => $validated['tanggal_nota'],
            'perihal_nota' => $validated['perihal_nota'],
            'perihal_bawah' => filled($validated['perihal_bawah'] ?? null) ? trim((string) $validated['perihal_bawah']) : null,
            'file_undangan' => $files->undangan,
            'file_izin_setneg' => $files->setneg,
            'status' => SuratTugasStatus::DRAFT,
            'kapus_decision' => null,
            'catatan_kapus' => null,
            'draft_data' => $draftData ?: null,
            'draft_step' => 2,
        ];

        $suratTugas = null;
        $alreadyCreated = false;
        try {
            DB::transaction(function () use ($draft, $values, &$suratTugas, &$alreadyCreated) {
                if ($draft === null) {
                    $recentDuplicate = SuratTugas::where('user_id', $values['user_id'])
                        ->where('nomor_nota', $values['nomor_nota'])
                        ->where('pengirim_nota', $values['pengirim_nota'])
                        ->where('perihal_nota', $values['perihal_nota'])
                        ->where('status', SuratTugasStatus::DRAFT)
                        ->where('created_at', '>=', now()->subSeconds(10))
                        ->orderByDesc('id')
                        ->first();

                    if ($recentDuplicate !== null) {
                        $suratTugas = $recentDuplicate;
                        $alreadyCreated = true;

                        return;
                    }
                }

                $suratTugas = $draft ?? new SuratTugas;
                $suratTugas->fill($values);
                $suratTugas->save();
            });
        } catch (\Throwable $e) {
            $files->rollback();
            throw $e;
        }

        if ($alreadyCreated) {
            $files->rollback();

            return $suratTugas;
        }

        $files->commit();

        $this->audit->log($suratTugas, 'SIMPAN_DRAFT_NOTA', $draft?->status ?? SuratTugasStatus::DRAFT, SuratTugasStatus::DRAFT, 'Nota disimpan sebagai draft sebelum pengisian ST & SPD');

        return $suratTugas;
    }

    /**
     * Pengiriman lengkap: nota/undangan dan draft Surat Tugas & SPD dikirim ke Kapus untuk disposisi.
     *
     * @param  array<string, mixed>  $validated
     */
    public function submitFull(array $validated, ?UploadedFile $undangan, ?UploadedFile $setneg, User $user, ?SuratTugas $draft = null): SuratTugas
    {
        $ppk = User::with('pegawai')->where('role', 'ppk')->findOrFail($validated['ppk_id']);
        $ppkSnapshot = $this->workflow->ppkSnapshot($ppk->id);
        $kapusSnapshot = $this->workflow->kapusAktif();

        $bendahara = ! empty($validated['bendahara_id'])
            ? User::with('pegawai')->where('role', 'bendahara')->find($validated['bendahara_id'])
            : User::with('pegawai')->where('role', 'bendahara')->orderBy('id')->first();
        $bendaharaNama = $bendahara ? ($bendahara->pegawai?->nama ?? $bendahara->name) : ($draft?->bendahara_nama_snapshot ?: null);
        $bendaharaNip = $bendahara ? ($bendahara->pegawai?->nip ?? '') : ($draft?->bendahara_nip_snapshot ?: null);

        $rpdData = is_array($validated['rpd_data'] ?? null) ? $validated['rpd_data'] : [];
        $hasRpdData = collect($rpdData)->contains(fn ($entry) => is_array($entry) && ! empty($entry['items']));
        $tingkatBiayaPerPegawai = is_array($validated['tingkat_biaya_per_pegawai'] ?? null) ? $validated['tingkat_biaya_per_pegawai'] : [];
        $resolvedTingkatBiaya = filled($validated['tingkat_biaya_kode'] ?? null)
            ? $validated['tingkat_biaya_kode']
            : (collect($tingkatBiayaPerPegawai)->filter()->first() ?? 'C');

        $files = $this->attachments->store($undangan, $setneg, $draft);

        $preservedNames = collect($draft?->draft_data ?? [])
            ->only(['file_undangan_name', 'file_izin_setneg_name'])
            ->merge($files->names)
            ->filter()
            ->all();

        $values = [
            'user_id' => $draft?->user_id ?? $user->id,
            'kategori_perjalanan' => $validated['kategori_perjalanan'],
            'sumber_asal' => $validated['sumber_asal'],
            'nomor_nota' => $validated['nomor_nota'],
            'pengirim_nota' => $validated['pengirim_nota'],
            'tanggal_nota' => $validated['tanggal_nota'],
            'perihal_nota' => $validated['perihal_nota'],
            'perihal_bawah' => filled($validated['perihal_bawah'] ?? null) ? trim((string) $validated['perihal_bawah']) : null,
            'file_undangan' => $files->undangan,
            'file_izin_setneg' => $files->setneg,
            'status' => SuratTugasStatus::MENUNGGU_DISPOSISI_KAPUS,
            'kapus_decision' => null,
            'catatan_kapus' => null,
            'ppk_id' => $ppk->id,
            'ppk_nama_snapshot' => $ppkSnapshot['nama'],
            'ppk_nip_snapshot' => $ppkSnapshot['nip'],
            'bendahara_id' => $bendahara?->id,
            'bendahara_nama_snapshot' => $bendaharaNama,
            'bendahara_nip_snapshot' => $bendaharaNip,
            'kapus_nama_snapshot' => $draft?->kapus_nama_snapshot ?: $kapusSnapshot['nama'],
            'kapus_nip_snapshot' => $draft?->kapus_nip_snapshot ?: $kapusSnapshot['nip'],
            'tingkat_biaya_kode' => $resolvedTingkatBiaya,
            'jenis_angkutan_nama' => $validated['jenis_angkutan_nama'],
            'tempat_berangkat' => $validated['tempat_berangkat'],
            'tempat_tujuan' => $validated['tempat_tujuan'],
            'is_multi_trip' => (bool) ($validated['is_multi_trip'] ?? false),
            'tampilkan_pengikut_spd' => (bool) ($validated['tampilkan_pengikut_spd'] ?? false),
            'rute_perjalanan' => ! empty($validated['is_multi_trip']) ? ($validated['rute_perjalanan'] ?? []) : null,
            'negara_tujuan' => $validated['negara_tujuan'] ?? null,
            'no_setneg' => $validated['no_setneg'] ?? null,
            'tanggal_berangkat' => $validated['tanggal_berangkat'],
            'tanggal_kembali' => $validated['tanggal_kembali'],
            'tanggal_surat' => $validated['tanggal_surat'] ?? $draft?->tanggal_surat ?? null,
            'tanggal_rpd' => $validated['tanggal_rpd'] ?? $draft?->tanggal_rpd ?? $validated['tanggal_surat'] ?? now()->toDateString(),
            'durasi_hari' => $validated['durasi_hari'],
            'pembiayaan_status' => $hasRpdData ? SuratTugas::PEMBIAYAAN_MENUNGGU : ($draft?->pembiayaan_status ?: SuratTugas::PEMBIAYAAN_BELUM_DIISI),
            'draft_data' => $preservedNames ?: null,
            'draft_step' => null,
        ];

        $suratTugas = null;
        $alreadyCreated = false;
        try {
            DB::transaction(function () use ($draft, $values, $validated, $rpdData, $tingkatBiayaPerPegawai, &$suratTugas, &$alreadyCreated) {
                if ($draft === null) {
                    $recentDuplicate = SuratTugas::where('user_id', $values['user_id'])
                        ->where('nomor_nota', $values['nomor_nota'])
                        ->where('pengirim_nota', $values['pengirim_nota'])
                        ->where('perihal_nota', $values['perihal_nota'])
                        ->where('status', $values['status'])
                        ->where('created_at', '>=', now()->subSeconds(10))
                        ->orderByDesc('id')
                        ->first();

                    if ($recentDuplicate !== null) {
                        $suratTugas = $recentDuplicate;
                        $alreadyCreated = true;

                        return;
                    }
                }

                $suratTugas = $draft ?? new SuratTugas;
                $suratTugas->fill($values);
                $suratTugas->save();

                $this->snapshots->sync($suratTugas, $validated['pegawai_ids'], $rpdData, $tingkatBiayaPerPegawai);
            });
        } catch (\Throwable $e) {
            $files->rollback();
            throw $e;
        }

        if ($alreadyCreated) {
            $files->rollback();

            return $suratTugas;
        }

        $files->commit();

        $this->audit->log(
            $suratTugas,
            'KIRIM_KE_KAPUS',
            $draft?->status ?? SuratTugasStatus::DRAFT,
            $suratTugas->status,
            $this->messageFor($suratTugas),
        );

        return $suratTugas;
    }
}
