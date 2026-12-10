<?php

namespace App\Services\SuratTugas;

use App\Models\JenisAngkutan;
use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\TingkatBiaya;
use App\Models\UnitKerja;
use App\Models\User;
use App\Services\UptScopeService;
use App\Support\SuratTugasStatus;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;

/**
 * Penyimpanan & pembacaan draft usulan Surat Tugas.
 */
class DraftService
{
    public function __construct(
        private AttachmentService $attachments,
        private PegawaiSnapshotService $snapshots,
    ) {}

    /** Daftar referensi aktif untuk form pembuatan/pengeditan usulan (dibatasi per UPT untuk non-admin). */
    public function formOptions(?User $user = null): array
    {
        $uptScope = app(UptScopeService::class);
        $pegawaiQuery = Pegawai::query()->where('is_active', true)->orderBy('nama');
        $uptScope->filterPegawaiForProposal($pegawaiQuery, $user);

        $isUptRestricted = $uptScope->isProposalRestricted($user);
        $userUpt = $isUptRestricted ? $uptScope->resolveUserUpt($user) : ['id' => null, 'nama' => null];

        return [
            'pegawaiList' => $pegawaiQuery->get(),
            'isUptRestricted' => $isUptRestricted,
            'lockedUpt' => $userUpt['nama'],
            'ppkList' => User::where('role', 'ppk')
                ->with('pegawai')
                ->orderBy('name')
                ->get()
                ->map(fn (User $u) => [
                    'id' => $u->id,
                    'nama' => $u->pegawai?->nama ?? $u->name,
                    'nip' => $u->pegawai?->nip ?? '-',
                    'jabatan' => $u->pegawai?->jabatan ?: 'Pejabat Pembuat Komitmen (PPK)',
                    'email' => $u->email,
                ]),
            'bendaharaList' => User::where('role', 'bendahara')
                ->with('pegawai')
                ->orderBy('name')
                ->get()
                ->map(fn (User $u) => [
                    'id' => $u->id,
                    'nama' => $u->pegawai?->nama ?? $u->name,
                    'nip' => $u->pegawai?->nip ?? '-',
                    'jabatan' => $u->pegawai?->jabatan ?: 'Bendahara Pengeluaran',
                    'email' => $u->email,
                ]),
            'unitKerjaList' => UnitKerja::where('is_active', true)->orderBy('nama')->get(),
            'tingkatBiayaList' => TingkatBiaya::where('is_active', true)->orderBy('kode')->get(),
            'jenisAngkutanList' => JenisAngkutan::where('is_active', true)->orderBy('nama')->get(),
        ];
    }

    /** Data awal form saat draft dibuka kembali. */
    public function editPayload(SuratTugas $suratTugas): array
    {
        $suratTugas->load(['pegawaiList', 'ppk']);

        $draftStep = match ($suratTugas->status) {
            SuratTugasStatus::DISPOSISI_KAPUS_YA,
            SuratTugasStatus::DISPOSISI_KAPUS_REVISI => 2,
            default => max(1, min($suratTugas->draft_step ?? 1, 3)),
        };

        $existingRpdData = [];
        $existingTingkatBiaya = [];
        foreach ($suratTugas->pegawaiList as $peserta) {
            if ($peserta->pegawai_id) {
                $existingRpdData[(string) $peserta->pegawai_id] = [
                    'items' => $peserta->rpd_items ?? [],
                    'telah_dibayar' => $peserta->rpd_telah_dibayar,
                    'nama_rekening' => $peserta->nama_rekening,
                    'no_rekening' => $peserta->no_rekening,
                    'kode_bank' => $peserta->kode_bank,
                ];
                if (filled($peserta->tingkat_biaya_kode)) {
                    $existingTingkatBiaya[(string) $peserta->pegawai_id] = $peserta->tingkat_biaya_kode;
                }
            }
        }

        $draftData = array_merge([
            'kategori_perjalanan' => $suratTugas->kategori_perjalanan,
            'sumber_asal' => $suratTugas->sumber_asal,
            'nomor_nota' => $suratTugas->nomor_nota,
            'pengirim_nota' => $suratTugas->pengirim_nota,
            'tanggal_nota' => $suratTugas->tanggal_nota?->format('Y-m-d'),
            'perihal_nota' => $suratTugas->perihal_nota,
            'perihal_bawah' => $suratTugas->perihal_bawah,
            'ppk_id' => $suratTugas->ppk_id ?? '',
            'bendahara_id' => $suratTugas->bendahara_id ?? '',
            'tingkat_biaya_kode' => $suratTugas->tingkat_biaya_kode,
            'tingkat_biaya_per_pegawai' => $existingTingkatBiaya,
            'jenis_angkutan_nama' => $suratTugas->jenis_angkutan_nama,
            'tempat_berangkat' => $suratTugas->tempat_berangkat,
            'tempat_tujuan' => $suratTugas->tempat_tujuan,
            'is_multi_trip' => (bool) ($suratTugas->is_multi_trip ?? false),
            'tampilkan_pengikut_spd' => (bool) ($suratTugas->tampilkan_pengikut_spd ?? false),
            'rute_perjalanan' => $suratTugas->rute_perjalanan ?? [],
            'negara_tujuan' => $suratTugas->negara_tujuan,
            'no_setneg' => $suratTugas->no_setneg,
            'tanggal_berangkat' => $suratTugas->tanggal_berangkat?->format('Y-m-d'),
            'tanggal_kembali' => $suratTugas->tanggal_kembali?->format('Y-m-d'),
            'tanggal_surat' => $suratTugas->tanggal_surat?->format('Y-m-d'),
            'tanggal_rpd' => $suratTugas->tanggal_rpd?->format('Y-m-d'),
            'durasi_hari' => $suratTugas->durasi_hari,
            'rpd_data' => $existingRpdData,
        ], $suratTugas->draft_data ?? []);

        foreach (['tanggal_nota', 'tanggal_berangkat', 'tanggal_kembali', 'tanggal_surat', 'tanggal_rpd'] as $dateField) {
            if (! empty($draftData[$dateField]) && is_string($draftData[$dateField]) && str_contains($draftData[$dateField], 'T')) {
                $draftData[$dateField] = substr($draftData[$dateField], 0, 10);
            }
        }

        $draftData['draft_id'] = $suratTugas->id;
        $draftData['draft_step'] = $draftStep;
        $draftData['pegawai_ids'] = $draftData['pegawai_ids']
            ?? $suratTugas->pegawaiList->pluck('pegawai_id')->filter()->values()->all();

        return [
            'draft' => $suratTugas,
            'draftData' => $draftData,
            'draftStep' => $draftStep,
            'draftAttachments' => $this->attachments->payload($suratTugas, $draftData),
        ];
    }

    /**
     * Simpan draft (buat baru bila $suratTugas null). Validasi longgar: field kosong diberi default.
     *
     * @param  array<string, mixed>  $validated
     */
    public function save(array $validated, ?UploadedFile $undangan, ?UploadedFile $setneg, User $user, ?SuratTugas $suratTugas = null): SuratTugas
    {
        $draftData = collect($validated)->except(['file_undangan', 'file_izin_setneg', 'draft_step'])->all();

        // P0-verifikasi: bawa nama file lama + sub-draft actor agar tidak hilang saat update parsial.
        $existingDraft = $suratTugas?->draft_data ?? [];
        foreach (['file_undangan_name', 'file_izin_setneg_name', 'kapus', 'tu', 'ppk'] as $keep) {
            if (! array_key_exists($keep, $draftData) && array_key_exists($keep, $existingDraft)) {
                $draftData[$keep] = $existingDraft[$keep];
            }
        }
        // pegawai_ids kondisional LUAR_NEGERI/DALAM_NEGERI: jangan timpa dengan kosong bila tidak dikirim.
        if (! array_key_exists('pegawai_ids', $validated) && array_key_exists('pegawai_ids', $existingDraft)) {
            $draftData['pegawai_ids'] = $existingDraft['pegawai_ids'];
        }

        $files = $this->attachments->store($undangan, $setneg, $suratTugas);
        $draftData = array_merge($draftData, $files->names);

        $ppk = ! empty($validated['ppk_id'])
            ? User::with('pegawai')->where('role', 'ppk')->find($validated['ppk_id'])
            : null;
        $ppkNama = $ppk ? ($ppk->pegawai?->nama ?? $ppk->name) : null;
        $ppkNip = $ppk ? ($ppk->pegawai?->nip ?? '') : null;

        $bendahara = ! empty($validated['bendahara_id'])
            ? User::with('pegawai')->where('role', 'bendahara')->find($validated['bendahara_id'])
            : null;
        $bendaharaNama = $bendahara ? ($bendahara->pegawai?->nama ?? $bendahara->name) : null;
        $bendaharaNip = $bendahara ? ($bendahara->pegawai?->nip ?? '') : null;

        $values = [
            'user_id' => $suratTugas?->user_id ?? $user->id,
            'kategori_perjalanan' => $validated['kategori_perjalanan'] ?? 'DALAM_NEGERI',
            'sumber_asal' => $validated['sumber_asal'] ?? 'EKSTERNAL',
            'nomor_nota' => $validated['nomor_nota'] ?? '[Draft belum lengkap]',
            'pengirim_nota' => $validated['pengirim_nota'] ?? '[Belum diisi]',
            'tanggal_nota' => $validated['tanggal_nota'] ?? now()->toDateString(),
            'perihal_nota' => $validated['perihal_nota'] ?? '[Draft belum lengkap]',
            'perihal_bawah' => filled($validated['perihal_bawah'] ?? null) ? trim((string) $validated['perihal_bawah']) : null,
            'file_undangan' => $files->undangan,
            'file_izin_setneg' => $files->setneg,
            'status' => $suratTugas?->status ?? SuratTugasStatus::DRAFT,
            'ppk_id' => $ppk?->id,
            'ppk_nama_snapshot' => $ppkNama,
            'ppk_nip_snapshot' => $ppkNip,
            'bendahara_id' => $bendahara?->id,
            'bendahara_nama_snapshot' => $bendaharaNama,
            'bendahara_nip_snapshot' => $bendaharaNip,
            'tingkat_biaya_kode' => $validated['tingkat_biaya_kode'] ?? 'C',
            'jenis_angkutan_nama' => $validated['jenis_angkutan_nama'] ?? 'Perjalanan Darat',
            'tempat_berangkat' => $validated['tempat_berangkat'] ?? 'Jakarta',
            'tempat_tujuan' => $validated['tempat_tujuan'] ?? null,
            'is_multi_trip' => (bool) ($validated['is_multi_trip'] ?? false),
            'tampilkan_pengikut_spd' => (bool) ($validated['tampilkan_pengikut_spd'] ?? false),
            'rute_perjalanan' => ! empty($validated['is_multi_trip']) ? ($validated['rute_perjalanan'] ?? []) : null,
            'negara_tujuan' => $validated['negara_tujuan'] ?? null,
            'no_setneg' => $validated['no_setneg'] ?? null,
            'tanggal_berangkat' => $validated['tanggal_berangkat'] ?? null,
            'tanggal_kembali' => $validated['tanggal_kembali'] ?? null,
            'tanggal_surat' => $validated['tanggal_surat'] ?? null,
            'tanggal_rpd' => $validated['tanggal_rpd'] ?? null,
            'durasi_hari' => $validated['durasi_hari'] ?? 1,
            'draft_data' => $draftData,
            'draft_step' => $validated['draft_step'],
        ];

        $pegawaiIds = $validated['pegawai_ids'] ?? $draftData['pegawai_ids'] ?? [];
        $rpdData = is_array($validated['rpd_data'] ?? null)
            ? $validated['rpd_data']
            : (is_array($draftData['rpd_data'] ?? null) ? $draftData['rpd_data'] : []);
        $tingkatBiayaPerPegawai = is_array($validated['tingkat_biaya_per_pegawai'] ?? null)
            ? $validated['tingkat_biaya_per_pegawai']
            : (is_array($draftData['tingkat_biaya_per_pegawai'] ?? null) ? $draftData['tingkat_biaya_per_pegawai'] : []);

        $alreadyCreated = false;
        try {
            DB::transaction(function () use ($values, $pegawaiIds, $rpdData, $tingkatBiayaPerPegawai, &$suratTugas, &$alreadyCreated) {
                if ($suratTugas) {
                    $suratTugas->update($values);
                } else {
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

                    $suratTugas = SuratTugas::create($values);
                }

                $this->snapshots->sync($suratTugas, $pegawaiIds, $rpdData, $tingkatBiayaPerPegawai);
            });
        } catch (\Throwable $e) {
            // Rollback file baru agar tidak yatim saat DB gagal.
            $files->rollback();
            throw $e;
        }

        if ($alreadyCreated) {
            $files->rollback();

            return $suratTugas;
        }

        $files->commit();

        return $suratTugas;
    }
}
