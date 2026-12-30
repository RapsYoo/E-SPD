<?php

namespace App\Services\Admin;

use App\Exceptions\WorkflowException;
use App\Models\Pegawai;
use App\Models\UptBidang;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Validation\ValidationException;

/**
 * Manajemen akun pengguna.
 * - Role pemohon (PIC UPT): akun fungsional 1 per UPT tanpa identitas pegawai (pegawai_id = null, upt_bidang terisi).
 * - Role lainnya: nama akun mengikuti data pegawai terkait.
 */
class UserService
{
    /** Daftar peran yang tersedia pada sistem. */
    public const ROLES = [
        'admin' => 'Admin Master',
        'pemohon' => 'PIC UPT / Pemohon',
        'sespalu' => 'Sesparlu',
        'kapus' => 'Kepala Pusat (Kapus)',
        'tu' => 'Tata Usaha (TU)',
        'ppk' => 'PPK',
        'bendahara' => 'Bendahara Pengeluaran',
        'pegawai' => 'Pegawai',
    ];

    /** @param array{search?: ?string, role?: ?string} $filters */
    public function paginate(array $filters): LengthAwarePaginator
    {
        $query = User::with('pegawai:id,nama,nip,jabatan,upt_bidang');

        if (! empty($filters['search'])) {
            $search = $filters['search'];
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('upt_bidang', 'like', "%{$search}%")
                    ->orWhereHas('pegawai', fn ($p) => $p->where('nip', 'like', "%{$search}%"));
            });
        }

        if (! empty($filters['role']) && array_key_exists($filters['role'], self::ROLES)) {
            $query->where('role', $filters['role']);
        }

        $paginator = $query->orderBy('name')->paginate(10)->withQueryString();
        $paginator->getCollection()->transform(function (User $user): User {
            $user->setAttribute('has_active_session', $user->hasActiveSessionOnOtherDevice(''));

            return $user;
        });

        return $paginator;
    }

    /** Pegawai beserta id akun yang sudah memakainya (untuk memfilter pilihan di form). */
    public function pegawaiOptions(): Collection
    {
        return Pegawai::with('user:id,pegawai_id')
            ->where('is_active', true)
            ->orderBy('nama')
            ->get(['id', 'nama', 'nip', 'pangkat', 'golongan', 'jabatan', 'upt_bidang'])
            ->map(fn (Pegawai $p) => [
                'id' => $p->id,
                'nama' => $p->nama,
                'nip' => $p->nip,
                'pangkat' => $p->pangkat,
                'golongan' => $p->golongan,
                'jabatan' => $p->jabatan,
                'unit_kerja' => $p->unit_kerja,
                'email' => null, // master pegawai tidak menyimpan email; diisi manual saat membuat akun
                'user_id' => $p->user?->id,
            ]);
    }

    /** Daftar UPT aktif beserta id akun PIC (role pemohon) jika sudah ada. */
    public function uptOptions(): Collection
    {
        $picByUpt = User::query()
            ->where('role', 'pemohon')
            ->whereNotNull('upt_bidang')
            ->pluck('id', 'upt_bidang');

        return UptBidang::query()
            ->where('is_active', true)
            ->orderBy('nama')
            ->get(['id', 'kode', 'nama'])
            ->map(fn (UptBidang $upt) => [
                'id' => $upt->id,
                'kode' => $upt->kode,
                'nama' => $upt->nama,
                'pic_user_id' => $picByUpt[$upt->nama] ?? null,
            ]);
    }

    public function create(array $validated): User
    {
        if ($validated['role'] === 'pemohon') {
            $uptNama = trim((string) $validated['upt_bidang']);
            $user = new User([
                'name' => 'PIC '.$uptNama,
                'email' => $validated['email'],
                'password' => $validated['password'], // di-hash oleh cast 'hashed'
                'pegawai_id' => null,
                'upt_bidang' => $uptNama,
            ]);
            $user->forceFill(['role' => 'pemohon'])->save();

            return $user;
        }

        // Untuk role selain PIC UPT, nama selalu diambil dari data pegawai.
        $pegawai = Pegawai::findOrFail($validated['pegawai_id']);

        $user = new User([
            'name' => $pegawai->nama,
            'email' => $validated['email'],
            'password' => $validated['password'], // di-hash oleh cast 'hashed'
            'pegawai_id' => $pegawai->id,
            'upt_bidang' => null,
        ]);
        // role di luar fillable (anti mass-assign) -> paksa via forceFill.
        $user->forceFill(['role' => $validated['role']])->save();

        return $user;
    }

    public function update(User $user, array $validated, ?User $actor): User
    {
        if ($validated['role'] !== 'admin' && $user->role === 'admin') {
            if ($user->id === $actor?->id) {
                throw ValidationException::withMessages(['role' => 'Anda tidak dapat menurunkan peran akun Anda sendiri.']);
            }
            if ($this->isLastAdmin($user)) {
                throw ValidationException::withMessages(['role' => 'Minimal harus ada satu akun Admin Master.']);
            }
        }

        if ($validated['role'] === 'pemohon') {
            $uptNama = trim((string) $validated['upt_bidang']);
            $values = [
                'name' => 'PIC '.$uptNama,
                'email' => $validated['email'],
                'pegawai_id' => null,
                'upt_bidang' => $uptNama,
            ];
        } else {
            $values = [
                'email' => $validated['email'],
                'pegawai_id' => $validated['pegawai_id'] ?? null,
                'upt_bidang' => null,
            ];

            // Bila terhubung ke pegawai, nama selalu mengikuti data pegawai.
            if (! empty($validated['pegawai_id'])) {
                $values['name'] = Pegawai::findOrFail($validated['pegawai_id'])->nama;
            }
        }

        if (! empty($validated['password'])) {
            $values['password'] = $validated['password'];
        }

        $user->fill($values);
        $user->forceFill(['role' => $validated['role']])->save();

        return $user;
    }

    /** @return string Nama akun yang dihapus. */
    public function delete(User $user, ?User $actor): string
    {
        if ($user->id === $actor?->id) {
            throw new WorkflowException('Anda tidak dapat menghapus akun yang sedang Anda gunakan.');
        }

        if ($user->role === 'admin' && $this->isLastAdmin($user)) {
            throw new WorkflowException('Akun Admin Master terakhir tidak dapat dihapus.');
        }

        $name = $user->name;
        // surat_tugas.user_id & log memakai nullOnDelete, sehingga riwayat dokumen tetap aman.
        $user->delete();

        return $name;
    }

    /**
     * Paksa logout / reset sesi aktif suatu akun (berguna bila akun PIC lupa logout).
     *
     * @return string Nama akun yang sesinya direset.
     */
    public function resetSession(User $user, ?User $actor): string
    {
        if ($user->id === $actor?->id) {
            throw new WorkflowException('Gunakan tombol Keluar untuk mengakhiri sesi akun Anda sendiri.');
        }

        $columns = ['remember_token' => null];
        if (Schema::hasColumn('users', 'active_session_id')) {
            $columns['active_session_id'] = null;
        }
        if (Schema::hasColumn('users', 'active_session_last_activity')) {
            $columns['active_session_last_activity'] = null;
        }
        $user->forceFill($columns)->saveQuietly();

        if (config('session.driver') === 'database') {
            $sessionTable = (string) config('session.table', 'sessions');
            if (Schema::hasTable($sessionTable)) {
                DB::table($sessionTable)
                    ->where('user_id', $user->getKey())
                    ->delete();
            }
        }

        return $user->name;
    }

    private function isLastAdmin(User $user): bool
    {
        return User::where('role', 'admin')->where('id', '!=', $user->id)->doesntExist();
    }
}
