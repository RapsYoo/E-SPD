<?php

namespace App\Http\Controllers;

use App\Models\Pegawai;
use App\Models\PegawaiUpdateRequest;
use App\Models\UptBidang;
use App\Models\User;
use Closure;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Redirect;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    /**
     * Display the user's profile form.
     */
    public function edit(Request $request): Response
    {
        $user = $request->user();

        // Pastikan user memiliki relasi pegawai agar bisa mengunggah foto dan mengubah data pegawainya.
        $pegawai = $user->pegawai;
        if (! $pegawai) {
            $existingPegawai = Pegawai::where('nama', $user->name)->whereDoesntHave('user')->first();
            if ($existingPegawai) {
                $user->update(['pegawai_id' => $existingPegawai->id]);
                $pegawai = $existingPegawai;
            } else {
                $pegawai = Pegawai::create([
                    'nama' => $user->name,
                    'nip' => '-',
                    'is_active' => true,
                ]);
                $user->update(['pegawai_id' => $pegawai->id]);
            }
        }

        $pegawai->load('upt');

        $pendingRequest = null;
        $latestReviewedRequest = null;

        if (Schema::hasTable('pegawai_update_requests')) {
            $pending = PegawaiUpdateRequest::query()
                ->where('user_id', $user->id)
                ->where('status', PegawaiUpdateRequest::STATUS_PENDING)
                ->latest('id')
                ->first();

            if ($pending) {
                $pendingRequest = [
                    'id' => $pending->id,
                    'created_at' => $pending->created_at?->toIso8601String(),
                    'changes' => $pending->diffSummary(),
                ];
            }

            $reviewed = PegawaiUpdateRequest::query()
                ->with('reviewer:id,name')
                ->where('user_id', $user->id)
                ->whereIn('status', [PegawaiUpdateRequest::STATUS_APPROVED, PegawaiUpdateRequest::STATUS_REJECTED])
                ->latest('reviewed_at')
                ->first();

            if ($reviewed) {
                $latestReviewedRequest = [
                    'id' => $reviewed->id,
                    'status' => $reviewed->status,
                    'review_note' => $reviewed->review_note,
                    'reviewer_name' => $reviewed->reviewer?->name ?? 'Admin',
                    'reviewed_at' => $reviewed->reviewed_at?->toIso8601String(),
                ];
            }
        }

        return Inertia::render('Profile/Edit', [
            'mustVerifyEmail' => $user instanceof MustVerifyEmail,
            'status' => session('status'),
            'pegawai' => $pegawai,
            'uptBidangList' => UptBidang::where('is_active', true)->orderBy('nama')->get(['id', 'nama', 'kode']),
            'requiresApproval' => $user->role !== 'admin',
            'pendingUpdateRequest' => $pendingRequest,
            'latestReviewedRequest' => $latestReviewedRequest,
        ]);
    }

    /**
     * Update the user's profile information and linked pegawai data.
     * Non-admin users submit an approval request to Admin so UPT/role data cannot be changed unilaterally.
     */
    public function update(Request $request): RedirectResponse
    {
        $user = $request->user();
        $pegawai = $user->pegawai;

        // Validasi akun & data pegawai
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($user->id),
            ],
            'nip' => [
                'nullable', 'string', 'max:255',
                function (string $attribute, mixed $value, Closure $fail) use ($pegawai): void {
                    $nip = trim((string) $value);
                    if ($nip === '' || $nip === '-') {
                        return;
                    }
                    $exists = Pegawai::where('nip', $nip)
                        ->when($pegawai, fn ($q) => $q->where('id', '!=', $pegawai->id))
                        ->exists();
                    if ($exists) {
                        $fail('NIP sudah digunakan oleh pegawai lain.');
                    }
                },
            ],
            'jabatan' => ['nullable', 'string', 'max:255'],
            'pangkat' => ['nullable', 'string', 'max:255'],
            'golongan' => ['nullable', 'string', 'max:255'],
            'upt_bidang_id' => ['nullable', 'integer', 'exists:upt_bidang,id'],
            'jenis_kelamin' => ['nullable', 'string', 'max:255'],
            'agama' => ['nullable', 'string', 'max:255'],
            'status_kepegawaian' => ['nullable', 'string', 'max:255'],
            'bank' => ['nullable', 'string', 'max:255'],
            'no_rekening' => ['nullable', 'string', 'max:255'],
            'nama_rekening' => ['nullable', 'string', 'max:255'],
            'keterangan' => ['nullable', 'string'],
            'foto' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
            'hapus_foto' => ['nullable', 'boolean'],
        ]);

        if (! $pegawai) {
            $pegawai = Pegawai::create([
                'nama' => $user->name,
                'nip' => '-',
                'is_active' => true,
            ]);
            $user->update(['pegawai_id' => $pegawai->id]);
        }

        // Non-admin: setiap perubahan profil/data pegawai wajib melalui persetujuan Admin.
        if ($user->role !== 'admin') {
            return $this->submitForAdminApproval($request, $user, $pegawai, $validated);
        }

        // Admin Master: langsung diterapkan.
        if ($request->hasFile('foto')) {
            if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
                Storage::disk('public')->delete($pegawai->foto);
            }
            $pegawai->foto = $request->file('foto')->store('pegawai_foto', 'public');
        } elseif ($request->boolean('hapus_foto')) {
            if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
                Storage::disk('public')->delete($pegawai->foto);
            }
            $pegawai->foto = null;
        }

        $pegawai->nama = $validated['name'];
        foreach ([
            'nip', 'jabatan', 'pangkat', 'golongan', 'upt_bidang_id',
            'jenis_kelamin', 'agama', 'status_kepegawaian', 'bank',
            'no_rekening', 'nama_rekening', 'keterangan',
        ] as $field) {
            if (array_key_exists($field, $validated)) {
                $pegawai->{$field} = $validated[$field];
            }
        }
        $pegawai->save();

        $user->name = $validated['name'];
        $user->email = $validated['email'];
        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }
        $user->save();

        return Redirect::route('profile.edit')->with('success', 'Profil dan data pegawai berhasil diperbarui.');
    }

    /**
     * Batalkan pengajuan perubahan profil yang masih berstatus PENDING milik user sendiri.
     */
    public function cancelUpdateRequest(Request $request): RedirectResponse
    {
        $pending = PegawaiUpdateRequest::query()
            ->where('user_id', $request->user()->id)
            ->where('status', PegawaiUpdateRequest::STATUS_PENDING)
            ->get();

        foreach ($pending as $item) {
            $pendingPhoto = $item->payload['foto'] ?? null;
            if (is_string($pendingPhoto) && str_starts_with($pendingPhoto, 'pegawai_foto/pending/') && Storage::disk('public')->exists($pendingPhoto)) {
                Storage::disk('public')->delete($pendingPhoto);
            }
            $item->delete();
        }

        return Redirect::route('profile.edit')->with('success', 'Pengajuan perubahan data pegawai berhasil dibatalkan.');
    }

    /**
     * Delete the user's account.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $request->validate([
            'password' => ['required', 'current_password'],
        ]);

        $user = $request->user();

        Auth::logout();

        $user->delete();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Redirect::to('/');
    }

    /**
     * @param  array<string, mixed>  $validated
     */
    private function submitForAdminApproval(
        Request $request,
        User $user,
        Pegawai $pegawai,
        array $validated
    ): RedirectResponse {
        $pegawai->loadMissing('upt');

        $newUptId = array_key_exists('upt_bidang_id', $validated)
            ? ($validated['upt_bidang_id'] ? (int) $validated['upt_bidang_id'] : null)
            : $pegawai->upt_bidang_id;

        $newUptNama = $newUptId
            ? UptBidang::query()->whereKey($newUptId)->value('nama')
            : null;

        $oldData = [
            'name' => $user->name,
            'email' => $user->email,
            'nip' => $pegawai->nip,
            'upt_bidang_id' => $pegawai->upt_bidang_id,
            'upt_bidang' => $pegawai->upt?->nama ?: $pegawai->upt_bidang,
            'jabatan' => $pegawai->jabatan,
            'pangkat' => $pegawai->pangkat,
            'golongan' => $pegawai->golongan,
            'jenis_kelamin' => $pegawai->jenis_kelamin,
            'agama' => $pegawai->agama,
            'status_kepegawaian' => $pegawai->status_kepegawaian,
            'bank' => $pegawai->bank,
            'no_rekening' => $pegawai->no_rekening,
            'nama_rekening' => $pegawai->nama_rekening,
            'keterangan' => $pegawai->keterangan,
            'foto' => $pegawai->foto,
        ];

        $payload = [
            'name' => $validated['name'],
            'email' => $validated['email'],
            'upt_bidang_id' => $newUptId,
            'upt_bidang' => $newUptNama,
            'hapus_foto' => $request->boolean('hapus_foto'),
        ];

        foreach ([
            'nip', 'jabatan', 'pangkat', 'golongan', 'jenis_kelamin',
            'agama', 'status_kepegawaian', 'bank', 'no_rekening',
            'nama_rekening', 'keterangan',
        ] as $field) {
            if (array_key_exists($field, $validated)) {
                $payload[$field] = $validated[$field];
            }
        }

        if ($request->hasFile('foto')) {
            $payload['foto'] = $request->file('foto')->store('pegawai_foto/pending', 'public');
            $payload['hapus_foto'] = false;
        }

        // Ganti pengajuan PENDING sebelumnya milik user ini agar tidak menumpuk.
        $existingPending = PegawaiUpdateRequest::query()
            ->where('user_id', $user->id)
            ->where('status', PegawaiUpdateRequest::STATUS_PENDING)
            ->get();

        foreach ($existingPending as $oldReq) {
            $oldPendingFoto = $oldReq->payload['foto'] ?? null;
            if (is_string($oldPendingFoto) && str_starts_with($oldPendingFoto, 'pegawai_foto/pending/') && Storage::disk('public')->exists($oldPendingFoto)) {
                Storage::disk('public')->delete($oldPendingFoto);
            }
            $oldReq->delete();
        }

        $updateRequest = PegawaiUpdateRequest::query()->create([
            'user_id' => $user->id,
            'pegawai_id' => $pegawai->id,
            'status' => PegawaiUpdateRequest::STATUS_PENDING,
            'payload' => $payload,
            'old_data' => $oldData,
        ]);

        if (empty($updateRequest->diffSummary())) {
            $updateRequest->delete();

            return Redirect::route('profile.edit')->with('success', 'Tidak ada perubahan data yang perlu diajukan.');
        }

        return Redirect::route('profile.edit')->with(
            'success',
            'Pengajuan perubahan profil & data pegawai telah dikirim dan menunggu persetujuan Admin.'
        );
    }
}
