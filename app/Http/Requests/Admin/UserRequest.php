<?php

namespace App\Http\Requests\Admin;

use App\Services\Admin\UserService;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

/** Validasi tambah (POST) & ubah (PUT/PATCH) akun pengguna. */
class UserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Akses dibatasi middleware role:admin pada route.
    }

    public function rules(): array
    {
        $roles = array_keys(UserService::ROLES);
        $isPemohon = $this->input('role') === 'pemohon';
        $user = $this->route('user');
        $userId = $user?->id;

        $uptUniqueRule = Rule::unique('users', 'upt_bidang')
            ->where(fn ($query) => $query->where('role', 'pemohon'));
        if ($userId) {
            $uptUniqueRule = $uptUniqueRule->ignore($userId);
        }

        if ($this->isMethod('POST')) {
            return [
                'role' => ['required', Rule::in($roles)],
                'pegawai_id' => $isPemohon
                    ? ['nullable']
                    : [
                        'required',
                        Rule::exists('pegawai', 'id')->where('is_active', true),
                        'unique:users,pegawai_id',
                    ],
                'upt_bidang' => $isPemohon
                    ? [
                        'required',
                        'string',
                        'max:255',
                        Rule::exists('upt_bidang', 'nama')->where('is_active', true),
                        $uptUniqueRule,
                    ]
                    : ['nullable', 'string', 'max:255'],
                'email' => 'required|email|max:255|unique:users,email',
                'password' => 'required|string|min:8|max:255',
            ];
        }

        return [
            'role' => ['required', Rule::in($roles)],
            'pegawai_id' => $isPemohon
                ? ['nullable']
                : [
                    Rule::requiredIf($user?->pegawai_id !== null),
                    'nullable',
                    Rule::exists('pegawai', 'id')->where('is_active', true),
                    Rule::unique('users', 'pegawai_id')->ignore($userId),
                ],
            'upt_bidang' => $isPemohon
                ? [
                    'required',
                    'string',
                    'max:255',
                    Rule::exists('upt_bidang', 'nama')->where('is_active', true),
                    $uptUniqueRule,
                ]
                : ['nullable', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255', Rule::unique('users', 'email')->ignore($userId)],
            'password' => 'nullable|string|min:8|max:255',
        ];
    }

    public function messages(): array
    {
        return [
            'pegawai_id.required' => 'Pilih pegawai dari daftar data pegawai.',
            'pegawai_id.unique' => $this->isMethod('POST') ? 'Pegawai ini sudah memiliki akun.' : 'Pegawai ini sudah memiliki akun lain.',
            'pegawai_id.exists' => 'Pegawai tidak ditemukan.',
            'upt_bidang.required' => 'Pilih UPT/Bidang untuk akun PIC / Pemohon.',
            'upt_bidang.exists' => 'UPT/Bidang tidak ditemukan atau tidak aktif.',
            'upt_bidang.unique' => 'UPT/Bidang ini sudah memiliki akun PIC / Pemohon (maksimal 1 akun per UPT).',
        ];
    }
}
