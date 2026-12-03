<?php

namespace App\Services\Admin;

use App\Models\RolePermission;
use App\Models\User;
use App\Models\UserPermission;
use App\Services\UptScopeService;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Throwable;

class RbacService
{
    public const CACHE_KEY = 'rbac.role_permissions.v1';

    public const USER_CACHE_PREFIX = 'rbac.user_permissions.v1.';

    /**
     * Daftar role yang dapat diatur hak aksesnya oleh Admin Master.
     *
     * @var array<string, array{label: string, description: string, badge: string}>
     */
    public const MANAGEABLE_ROLES = [
        'pemohon' => [
            'label' => 'PIC UPT / Pemohon',
            'description' => 'PIC per UPT/Bidang (Sesparlu, Sesdilu, Sekdilu, dll.) pengaju usulan jaldis & pemantau rekap khusus UPT-nya.',
            'badge' => 'PIC UPT',
        ],
        'sespalu' => [
            'label' => 'Sesparlu',
            'description' => 'Sekretariat Pusdiklat pengelola nota & draft ST/SPD.',
            'badge' => 'Sekretariat',
        ],
        'kapus' => [
            'label' => 'Kepala Pusat (Kapus)',
            'description' => 'Pejabat pemberi disposisi persetujuan Surat Tugas.',
            'badge' => 'Pejabat Disposisi',
        ],
        'tu' => [
            'label' => 'Tata Usaha (TU)',
            'description' => 'Petugas verifikasi & penerbitan nomor resmi ST dan SPD.',
            'badge' => 'Penomoran Resmi',
        ],
        'ppk' => [
            'label' => 'PPK',
            'description' => 'Pejabat Pembuat Komitmen penandatangan SPD & verifikator DPR.',
            'badge' => 'Komitmen & DPR',
        ],
        'bendahara' => [
            'label' => 'Bendahara Pengeluaran',
            'description' => 'Pemantau RPD & Daftar Nominatif serta pemberi persetujuan pembiayaan.',
            'badge' => 'Pembiayaan & RPD',
        ],
        'pegawai' => [
            'label' => 'Pegawai',
            'description' => 'Pelaksana perjalanan dinas & pengunggah bukti tiket DPR.',
            'badge' => 'Pelaksana Dinas',
        ],
    ];

    /**
     * Katalog seluruh modul hak akses yang dapat diatur per role.
     *
     * @var array<int, array{key: string, category: string, label: string, description: string, route_hint: string}>
     */
    public const MODULES = [
        [
            'key' => 'dashboard.filter_upt',
            'category' => 'Dashboard & Rekapitulasi',
            'label' => 'Filter Dashboard Lintas UPT (Seluruh Pusdiklat)',
            'description' => 'Mengizinkan pemilihan filter Jaldis lintas UPT dan tampilan seluruh Pusdiklat di Dashboard. Tanpa izin ini, Dashboard hanya menampilkan data UPT milik akun.',
            'route_hint' => '/dashboard?upt=...',
        ],
        [
            'key' => 'surat_tugas.view',
            'category' => 'Dokumen Jaldis',
            'label' => 'Lihat Daftar & Detail Jaldis',
            'description' => 'Menampilkan menu Daftar Jaldis di sidebar serta membuka halaman detail ruang kerja surat.',
            'route_hint' => '/surat-tugas',
        ],
        [
            'key' => 'surat_tugas.create',
            'category' => 'Dokumen Jaldis',
            'label' => 'Buat Penugasan Baru',
            'description' => 'Menampilkan menu Buat Penugasan di sidebar serta mengizinkan pembuatan/penyuntingan draft penugasan.',
            'route_hint' => '/surat-tugas/create',
        ],
        [
            'key' => 'surat_tugas.disposisi',
            'category' => 'Dokumen Jaldis',
            'label' => 'Proses Disposisi Kapus',
            'description' => 'Mengizinkan pemberian keputusan disposisi (Setuju, Revisi, atau Stop) pada usulan Surat Tugas.',
            'route_hint' => 'POST /surat-tugas/{id}/disposisi',
        ],
        [
            'key' => 'surat_tugas.penomoran',
            'category' => 'Dokumen Jaldis',
            'label' => 'Proses Penomoran Resmi TU',
            'description' => 'Mengizinkan pengisian nomor resmi Surat Tugas (ST) & SPD serta menerbitkan dokumen.',
            'route_hint' => 'POST /surat-tugas/{id}/penomoran',
        ],
        [
            'key' => 'surat_tugas.sign_ppk',
            'category' => 'Dokumen Jaldis',
            'label' => 'Sematkan TTD Digital PPK',
            'description' => 'Mengizinkan penyematan atau pembatalan tanda tangan digital PPK pada lembar SPD.',
            'route_hint' => 'POST /surat-tugas/{id}/sign-ppk',
        ],
        [
            'key' => 'surat_tugas.print',
            'category' => 'Dokumen Jaldis',
            'label' => 'Lihat & Cetak Dokumen Resmi',
            'description' => 'Mengizinkan akses halaman pratinjau/cetak Surat Tugas, SPD, Lampiran Matriks, dan Visum.',
            'route_hint' => '/surat-tugas/{id}/cetak',
        ],
        [
            'key' => 'surat_tugas.tarik_kembali',
            'category' => 'Dokumen Jaldis',
            'label' => 'Tarik Kembali Surat untuk Revisi',
            'description' => 'Mengizinkan penarikan kembali surat yang sudah disetujui Kapus (menunggu penomoran TU) ke Draft untuk direvisi sebelum diajukan ulang.',
            'route_hint' => 'POST /surat-tugas/{id}/tarik-kembali',
        ],
        [
            'key' => 'surat_tugas.tarik_nomor',
            'category' => 'Dokumen Jaldis',
            'label' => 'Tarik Nomor Surat (TU)',
            'description' => 'Mengizinkan penarikan nomor surat ST & SPD yang sudah terbit agar surat kembali ke Draft dan Sesparlu/pengusul dapat merevisi seluruh persuratan termasuk RPD & Daftar Nominatif.',
            'route_hint' => 'POST /surat-tugas/{id}/tarik-nomor',
        ],
        [
            'key' => 'rekapitulasi.view',
            'category' => 'Laporan & Rekapitulasi',
            'label' => 'Menu Rekapitulasi & Ekspor',
            'description' => 'Menampilkan menu Rekapitulasi di sidebar serta mengizinkan ekspor CSV/Excel/Cetak.',
            'route_hint' => '/rekapitulasi',
        ],
        [
            'key' => 'rekap_pegawai.view',
            'category' => 'Laporan & Rekapitulasi',
            'label' => 'Menu Rekap Jaldis & Biaya Pegawai',
            'description' => 'Menampilkan menu Rekap Jaldis Pegawai (grafik kombinasi & daftar rincian biaya) di sidebar.',
            'route_hint' => '/rekapitulasi-pegawai',
        ],
        [
            'key' => 'rekap_pegawai.edit_biaya',
            'category' => 'Laporan & Rekapitulasi',
            'label' => 'Ubah Nominal Biaya Jaldis Pegawai',
            'description' => 'Mengizinkan penyesuaian nominal biaya perjalanan dinas pegawai pada halaman Rekap Jaldis Pegawai.',
            'route_hint' => 'PUT /rekapitulasi-pegawai/biaya',
        ],
        [
            'key' => 'dpr.upload_tiket',
            'category' => 'DPR & Bukti Perjalanan',
            'label' => 'Unggah Tiket & Cetak Lembar DPR Pegawai',
            'description' => 'Mengizinkan pegawai mengunggah bukti tiket perjalanan selesai dinas dan mencetak lembar DPR.',
            'route_hint' => '/surat-tugas/{id}/pengeluaran-rill',
        ],
        [
            'key' => 'dpr.manage_ppk',
            'category' => 'DPR & Bukti Perjalanan',
            'label' => 'Menu Kelola DPR & Persetujuan PPK',
            'description' => 'Menampilkan menu Kelola DPR di sidebar serta mengizinkan verifikasi/persetujuan DPR pegawai.',
            'route_hint' => '/ppk/dpr',
        ],
        [
            'key' => 'pembiayaan.manage_bendahara',
            'category' => 'Pembiayaan & RPD',
            'label' => 'Menu Kelola RPD & Nominatif (Bendahara)',
            'description' => 'Menampilkan menu Kelola RPD & Nominatif di sidebar serta mengizinkan persetujuan pembiayaan perjalanan dinas.',
            'route_hint' => '/bendahara/pembiayaan',
        ],
        [
            'key' => 'pembiayaan.cetak_rpd_nominatif',
            'category' => 'Pembiayaan & RPD',
            'label' => 'Lihat & Cetak RPD serta Daftar Nominatif',
            'description' => 'Mengizinkan akses pratinjau dan cetak dokumen Rincian Biaya Perjalanan Dinas (RPD) dan Daftar Nominatif.',
            'route_hint' => '/surat-tugas/{id}/cetak-rpd',
        ],
        [
            'key' => 'pegawai_directory.view',
            'category' => 'Direktori & Master Database',
            'label' => 'Menu Direktori Data Pegawai (Read-Only)',
            'description' => 'Menampilkan menu Data Pegawai (mode baca & lihat profil) di sidebar.',
            'route_hint' => '/pegawai',
        ],
        [
            'key' => 'peta_jabatan.view',
            'category' => 'Direktori & Master Database',
            'label' => 'Lihat Visualisasi Peta Jabatan',
            'description' => 'Menampilkan menu Peta Jabatan (bagan struktur organisasi Pusdiklat Kemlu) di sidebar.',
            'route_hint' => '/peta-jabatan',
        ],
        [
            'key' => 'peta_jabatan.manage',
            'category' => 'Direktori & Master Database',
            'label' => 'Kelola Penempatan Peta Jabatan (Admin)',
            'description' => 'Mengizinkan penentuan, perubahan, dan penghapusan pegawai pada posisi jabatan di bagan Peta Jabatan.',
            'route_hint' => 'POST /peta-jabatan/{position}/assign',
        ],
        [
            'key' => 'master_pegawai.manage',
            'category' => 'Direktori & Master Database',
            'label' => 'Kelola Master Data Pegawai (CRUD)',
            'description' => 'Menampilkan menu Master Data Pegawai di sidebar & mengizinkan tambah/ubah/hapus pegawai.',
            'route_hint' => '/admin/pegawai',
        ],
        [
            'key' => 'master_upt.manage',
            'category' => 'Direktori & Master Database',
            'label' => 'Kelola Master UPT / Bidang (CRUD)',
            'description' => 'Menampilkan menu Master UPT / Bidang di sidebar & mengizinkan tambah/ubah/hapus UPT.',
            'route_hint' => '/admin/upt-bidang',
        ],
        [
            'key' => 'master_referensi.manage',
            'category' => 'Direktori & Master Database',
            'label' => 'Kelola Master Biaya & Angkutan (CRUD)',
            'description' => 'Menampilkan menu Biaya & Angkutan di sidebar & mengizinkan pengelolaan tingkat biaya dan jenis angkutan.',
            'route_hint' => '/admin/referensi',
        ],
        [
            'key' => 'master_template.manage',
            'category' => 'Direktori & Master Database',
            'label' => 'Kelola Template Surat (Editor & Versi)',
            'description' => 'Menampilkan menu Template Surat di sidebar & mengizinkan penyuntingan format kop, isi, dan aktivasi versi template untuk seluruh dokumen cetak.',
            'route_hint' => '/admin/template-surat',
        ],
    ];

    /**
     * Hak akses bawaan (default) untuk masing-masing role sesuai alur baku e-SPD Pusdiklat.
     *
     * @var array<string, array<int, string>>
     */
    public const DEFAULT_ROLE_MODULES = [
        'pemohon' => [
            'surat_tugas.view',
            'surat_tugas.create',
            'surat_tugas.tarik_kembali',
            'surat_tugas.print',
            'pembiayaan.cetak_rpd_nominatif',
            'rekapitulasi.view',
            'rekap_pegawai.view',
            'peta_jabatan.view',
        ],
        'sespalu' => [
            'surat_tugas.view',
            'surat_tugas.create',
            'surat_tugas.tarik_kembali',
            'surat_tugas.print',
            'pembiayaan.cetak_rpd_nominatif',
            'rekapitulasi.view',
            'rekap_pegawai.view',
            'peta_jabatan.view',
        ],
        'kapus' => [
            'surat_tugas.view',
            'surat_tugas.disposisi',
            'surat_tugas.print',
            'pembiayaan.cetak_rpd_nominatif',
            'rekapitulasi.view',
            'rekap_pegawai.view',
            'peta_jabatan.view',
        ],
        'tu' => [
            'surat_tugas.view',
            'surat_tugas.penomoran',
            'surat_tugas.tarik_nomor',
            'surat_tugas.print',
            'pembiayaan.cetak_rpd_nominatif',
            'rekapitulasi.view',
            'rekap_pegawai.view',
            'rekap_pegawai.edit_biaya',
            'peta_jabatan.view',
        ],
        'ppk' => [
            'surat_tugas.view',
            'surat_tugas.sign_ppk',
            'surat_tugas.print',
            'pembiayaan.cetak_rpd_nominatif',
            'rekapitulasi.view',
            'rekap_pegawai.view',
            'rekap_pegawai.edit_biaya',
            'dpr.manage_ppk',
            'peta_jabatan.view',
        ],
        'bendahara' => [
            'surat_tugas.view',
            'surat_tugas.print',
            'rekapitulasi.view',
            'rekap_pegawai.view',
            'pembiayaan.manage_bendahara',
            'pembiayaan.cetak_rpd_nominatif',
            'peta_jabatan.view',
        ],
        'pegawai' => [
            'surat_tugas.view',
            'surat_tugas.print',
            'rekap_pegawai.view',
            'dpr.upload_tiket',
            'pegawai_directory.view',
            'peta_jabatan.view',
        ],
    ];

    /**
     * Semua kode modul yang terdaftar.
     *
     * @return array<int, string>
     */
    public function allModuleKeys(): array
    {
        return array_column(self::MODULES, 'key');
    }

    /**
     * Mengembalikan daftar module_key yang aktif untuk suatu user.
     *
     * @return array<int, string>
     */
    public function permissionsForUser(?User $user): array
    {
        if (! $user) {
            return [];
        }

        if ($user->role === 'admin') {
            return $this->allModuleKeys();
        }

        $permissions = [
            ...$this->permissionsForRole((string) $user->role),
            ...$this->extraPermissionsForUser($user),
        ];

        // PIC / Pemohon yang berada di UPT TU otomatis berhak melakukan penomoran SPD (TU).
        if (app(UptScopeService::class)->isTuUser($user)) {
            $permissions[] = 'surat_tugas.penomoran';
        }

        return array_values(array_unique($permissions));
    }

    /**
     * Mengembalikan daftar module_key tambahan yang diberikan khusus ke akun tertentu.
     *
     * @return array<int, string>
     */
    public function extraPermissionsForUser(User $user): array
    {
        try {
            return Cache::rememberForever($this->userCacheKey($user->getKey()), function () use ($user): array {
                if (! Schema::hasTable('user_permissions')) {
                    return [];
                }

                return UserPermission::query()
                    ->where('user_id', $user->getKey())
                    ->whereIn('module_key', $this->allModuleKeys())
                    ->pluck('module_key')
                    ->values()
                    ->all();
            });
        } catch (Throwable) {
            return [];
        }
    }

    /**
     * Peta seluruh hak akses tambahan per akun (user_id => array of module_keys).
     *
     * @return array<int, array<int, string>>
     */
    public function allUserExtraPermissions(): array
    {
        if (! Schema::hasTable('user_permissions')) {
            return [];
        }

        return UserPermission::query()
            ->whereIn('module_key', $this->allModuleKeys())
            ->get(['user_id', 'module_key'])
            ->groupBy('user_id')
            ->map(fn ($rows) => $rows->pluck('module_key')->values()->all())
            ->all();
    }

    /**
     * Simpan hak akses tambahan khusus untuk satu akun (menggantikan seluruh hak tambahan sebelumnya).
     *
     * @param  array<int, string>  $moduleKeys
     */
    public function updateUserPermissions(User $user, array $moduleKeys): void
    {
        $keys = array_values(array_unique(array_intersect($moduleKeys, $this->allModuleKeys())));

        DB::transaction(function () use ($user, $keys): void {
            UserPermission::query()
                ->where('user_id', $user->getKey())
                ->whereNotIn('module_key', $keys)
                ->delete();

            foreach ($keys as $moduleKey) {
                UserPermission::query()->firstOrCreate([
                    'user_id' => $user->getKey(),
                    'module_key' => $moduleKey,
                ]);
            }
        });

        Cache::forget($this->userCacheKey($user->getKey()));
    }

    private function userCacheKey(int|string $userId): string
    {
        return self::USER_CACHE_PREFIX.$userId;
    }

    /**
     * Mengembalikan daftar module_key yang aktif untuk suatu role.
     *
     * @return array<int, string>
     */
    public function permissionsForRole(string $role): array
    {
        if ($role === 'admin') {
            return $this->allModuleKeys();
        }

        $matrix = $this->resolvedMatrix();

        return $matrix[$role] ?? (self::DEFAULT_ROLE_MODULES[$role] ?? []);
    }

    public function hasPermission(?User $user, string $moduleKey): bool
    {
        if (! $user) {
            return false;
        }

        if ($user->role === 'admin') {
            return true;
        }

        return in_array($moduleKey, $this->permissionsForUser($user), true);
    }

    /**
     * @param  array<int, string>  $moduleKeys
     */
    public function hasAnyPermission(?User $user, array $moduleKeys): bool
    {
        if (! $user) {
            return false;
        }

        if ($user->role === 'admin') {
            return true;
        }

        $active = $this->permissionsForUser($user);
        foreach ($moduleKeys as $key) {
            if (in_array($key, $active, true)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Matriks lengkap semua role yang dapat dikelola (role => array of enabled module_keys).
     *
     * @return array<string, array<int, string>>
     */
    public function resolvedMatrix(): array
    {
        try {
            return Cache::rememberForever(self::CACHE_KEY, function (): array {
                return $this->buildMatrixFromDatabase();
            });
        } catch (Throwable) {
            return self::DEFAULT_ROLE_MODULES;
        }
    }

    /**
     * Simpan pengaturan modul untuk suatu role.
     *
     * @param  array<int, string>  $enabledModuleKeys
     */
    public function updateRolePermissions(string $role, array $enabledModuleKeys): void
    {
        if (! array_key_exists($role, self::MANAGEABLE_ROLES)) {
            return;
        }

        $validKeys = $this->allModuleKeys();
        $enabledSet = array_flip(array_intersect($enabledModuleKeys, $validKeys));

        DB::transaction(function () use ($role, $validKeys, $enabledSet): void {
            foreach ($validKeys as $moduleKey) {
                RolePermission::query()->updateOrCreate(
                    [
                        'role' => $role,
                        'module_key' => $moduleKey,
                    ],
                    [
                        'is_enabled' => isset($enabledSet[$moduleKey]),
                    ]
                );
            }
        });

        $this->clearCache();
    }

    /**
     * Kembalikan hak akses suatu role (atau semua role) ke pengaturan default.
     */
    public function resetToDefault(?string $role = null): void
    {
        if ($role !== null && array_key_exists($role, self::MANAGEABLE_ROLES)) {
            RolePermission::query()->where('role', $role)->delete();
        } else {
            RolePermission::query()->delete();
        }

        $this->clearCache();
    }

    public function clearCache(): void
    {
        Cache::forget(self::CACHE_KEY);
    }

    /**
     * @return array<string, array<int, string>>
     */
    private function buildMatrixFromDatabase(): array
    {
        $matrix = self::DEFAULT_ROLE_MODULES;

        if (! Schema::hasTable('role_permissions')) {
            return $matrix;
        }

        $rows = RolePermission::query()->get(['role', 'module_key', 'is_enabled']);
        if ($rows->isEmpty()) {
            return $matrix;
        }

        $validKeys = array_flip($this->allModuleKeys());

        foreach (array_keys(self::MANAGEABLE_ROLES) as $role) {
            $defaults = array_flip(self::DEFAULT_ROLE_MODULES[$role] ?? []);
            $roleRows = $rows->where('role', $role);

            foreach ($roleRows as $row) {
                if (! isset($validKeys[$row->module_key])) {
                    continue;
                }

                if ($row->is_enabled) {
                    $defaults[$row->module_key] = true;
                } else {
                    unset($defaults[$row->module_key]);
                }
            }

            $matrix[$role] = array_values(array_keys($defaults));
        }

        return $matrix;
    }
}
