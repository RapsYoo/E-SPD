<?php

namespace App\Http\Requests\SuratTugas;

use App\Models\SuratTugas;
use App\Services\SuratTugas\WorkflowService;
use App\Services\UptScopeService;
use Illuminate\Validation\Rule;
use Illuminate\Validation\Validator;

/**
 * Validasi simpan draft (longgar: semua field opsional).
 */
class SaveDraftRequest extends ProposerRequest
{
    protected function deniedMessage(): string
    {
        return 'Hanya PIC UPT / Pemohon atau Admin yang dapat menyimpan draft.';
    }

    public function authorize(): bool
    {
        if (! parent::authorize()) {
            return false;
        }

        // Update draft: pastikan draft boleh diakses sebelum validasi (404/403).
        $draft = $this->route('suratTugas');
        if ($draft instanceof SuratTugas) {
            app(WorkflowService::class)->assertDraftAccessible($draft, $this->user());
        }

        return true;
    }

    public function rules(): array
    {
        return [
            'draft_step' => 'required|integer|between:1,4',
            'kategori_perjalanan' => 'nullable|in:DALAM_NEGERI,LUAR_NEGERI',
            'sumber_asal' => 'nullable|in:INTERNAL,EKSTERNAL',
            'nomor_nota' => 'nullable|string|max:255',
            'pengirim_nota' => 'nullable|string|max:255',
            'tanggal_nota' => 'nullable|date',
            'perihal_nota' => 'nullable|string',
            'perihal_bawah' => 'nullable|string',
            'file_undangan' => 'nullable|file|mimes:pdf,jpg,jpeg,png|max:10240',
            'file_izin_setneg' => 'nullable|file|mimes:pdf,docx|max:10240',
            'ppk_id' => ['nullable', Rule::exists('users', 'id')->where('role', 'ppk')],
            'bendahara_id' => ['nullable', Rule::exists('users', 'id')->where('role', 'bendahara')],
            'tingkat_biaya_kode' => 'nullable|exists:tingkat_biaya,kode',
            'tingkat_biaya_per_pegawai' => 'nullable|array',
            'tingkat_biaya_per_pegawai.*' => 'nullable|string|max:20|exists:tingkat_biaya,kode',
            'jenis_angkutan_nama' => 'nullable|exists:jenis_angkutan,nama',
            'tempat_berangkat' => 'nullable|string|max:255',
            'tempat_tujuan' => 'nullable|string|max:255',
            'is_multi_trip' => 'nullable|boolean',
            'tampilkan_pengikut_spd' => 'nullable|boolean',
            'rute_perjalanan' => 'nullable|array|max:4',
            'negara_tujuan' => 'nullable|string|max:255',
            'no_setneg' => 'nullable|string|max:255',
            'tanggal_berangkat' => 'nullable|date',
            'tanggal_kembali' => 'nullable|date',
            'tanggal_surat' => 'nullable|date',
            'tanggal_rpd' => 'nullable|date',
            'durasi_hari' => 'nullable|integer|min:1',
            'pegawai_ids' => 'nullable|array',
            'pegawai_ids.*' => 'exists:pegawai,id',
            'rpd_data' => 'nullable|array',
        ];
    }

    public function after(): array
    {
        return [
            function (Validator $validator): void {
                $pegawaiIds = $this->input('pegawai_ids', []);
                if (! is_array($pegawaiIds) || empty($pegawaiIds)) {
                    return;
                }

                $disallowed = app(UptScopeService::class)->disallowedPegawaiNames($pegawaiIds, $this->user());
                if (! empty($disallowed)) {
                    $validator->errors()->add(
                        'pegawai_ids',
                        'Anda hanya dapat memilih pegawai dari UPT/Bidang Anda sendiri. Pegawai di luar UPT Anda: '.implode(', ', $disallowed).'.'
                    );
                }
            },
        ];
    }
}
