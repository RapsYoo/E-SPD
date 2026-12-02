<?php

namespace App\Http\Requests\SuratTugas;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class DisposisiRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Peran & status dicek di WorkflowService (pesan error khusus).
    }

    public function rules(): array
    {
        $suratTugas = $this->route('suratTugas');
        $id = $suratTugas?->id;

        return [
            'kapus_decision' => 'required|in:YA,REVISI,STOP',
            'nomor_st' => [
                'nullable',
                'required_if:kapus_decision,YA',
                'string',
                'max:255',
                Rule::unique('surat_tugas', 'nomor_st')->ignore($id),
            ],
            'catatan_kapus' => 'nullable|string',
        ];
    }

    /**
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'nomor_st.required_if' => 'Nomor Surat Tugas (ST) wajib diisi saat Kapus menyetujui disposisi.',
            'nomor_st.unique' => 'Nomor Surat Tugas tersebut sudah digunakan pada surat lain. Gunakan nomor urutan berikutnya.',
        ];
    }
}
