<?php

namespace App\Services;

use App\Models\Pegawai;
use App\Models\UptBidang;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;

/**
 * Sentralisasi penentuan cakupan UPT/Bidang untuk pengguna (PIC UPT / Pemohon, Sesparlu, dll.).
 * Admin Master selalu bebas lintas UPT.
 */
class UptScopeService
{
    public const NO_UPT_SENTINEL = '__TANPA_UPT__';

    /**
     * Peran PIC pengusul yang daftar surat & rekap dokumennya dikunci ke UPT masing-masing.
     *
     * @var array<int, string>
     */
    public const UPT_SCOPED_ROLES = ['pemohon', 'sespalu'];

    /**
     * Apakah pemilihan pegawai pada form pengajuan Surat Tugas dibatasi ke UPT milik user.
     * Semua non-admin dibatasi sesuai UPT-nya; hanya Admin yang dapat memilih pegawai lintas UPT.
     */
    public function isProposalRestricted(?User $user): bool
    {
        return $user !== null && $user->role !== 'admin';
    }

    /**
     * Apakah Daftar Jaldis & Rekap Dokumen Jaldis dikunci ke UPT milik user.
     */
    public function isDocumentListRestricted(?User $user): bool
    {
        return $user !== null && in_array($user->role, self::UPT_SCOPED_ROLES, true);
    }

    /**
     * Tentukan UPT/Bidang (id & nama) dari akun pengguna berdasarkan data pegawainya.
     *
     * @return array{id: ?int, nama: ?string}
     */
    public function resolveUserUpt(?User $user): array
    {
        if (! $user || $user->role === 'admin') {
            return ['id' => null, 'nama' => null];
        }

        // Prioritas 1: Akun fungsional PIC UPT (pemohon) menyimpan upt_bidang langsung pada tabel users tanpa identitas pegawai.
        $directUpt = trim((string) ($user->upt_bidang ?? ''));
        if ($directUpt !== '' && $directUpt !== '-') {
            $directId = UptBidang::query()->where('nama', $directUpt)->value('id');

            return [
                'id' => $directId ? (int) $directId : null,
                'nama' => $directUpt,
            ];
        }

        $user->loadMissing('pegawai.upt');
        $uptId = $user->pegawai?->upt_bidang_id;
        $uptNama = $user->pegawai?->upt?->nama ?: $user->pegawai?->upt_bidang;

        if (! $uptId && (! $uptNama || trim((string) $uptNama) === '' || trim((string) $uptNama) === '-') && $user->name) {
            $pegawai = Pegawai::with('upt')->where('nama', $user->name)->first();
            $uptId = $pegawai?->upt_bidang_id;
            $uptNama = $pegawai?->upt?->nama ?: $pegawai?->upt_bidang;
        }

        $cleanedNama = trim((string) $uptNama);
        if ($cleanedNama === '' || $cleanedNama === '-') {
            $cleanedNama = null;
        }

        // Fallback legacy khusus akun sespalu / tu yang belum ditautkan ke master pegawai.
        if (! $uptId && $cleanedNama === null) {
            if ($user->role === 'sespalu') {
                $cleanedNama = 'UPT Sesparlu';
            } elseif ($user->role === 'tu') {
                $cleanedNama = 'TU';
            }
        }

        if ($cleanedNama !== null && ! $uptId) {
            $uptId = UptBidang::query()->where('nama', $cleanedNama)->value('id');
        } elseif ($uptId && $cleanedNama === null) {
            $cleanedNama = UptBidang::query()->whereKey($uptId)->value('nama');
        }

        return [
            'id' => $uptId ? (int) $uptId : null,
            'nama' => $cleanedNama,
        ];
    }

    /**
     * Mengembalikan nama UPT terkunci untuk filter string (atau sentinel bila user belum punya UPT).
     */
    public function resolveLockedUnitName(?User $user): ?string
    {
        if (! $user || $user->role === 'admin') {
            return null;
        }

        $upt = $this->resolveUserUpt($user);

        return $upt['nama'] ?? self::NO_UPT_SENTINEL;
    }

    /**
     * Filter query master Pegawai agar non-admin hanya melihat pegawai dari UPT yang sama.
     *
     * @param  Builder<Pegawai>  $query
     * @return Builder<Pegawai>
     */
    public function filterPegawaiForProposal(Builder $query, ?User $user): Builder
    {
        if (! $this->isProposalRestricted($user)) {
            return $query;
        }

        $upt = $this->resolveUserUpt($user);
        if ($upt['id'] === null && $upt['nama'] === null) {
            return $query->whereRaw('1 = 0');
        }

        return $query->where(function (Builder $q) use ($upt): void {
            if ($upt['id'] !== null) {
                $q->where('upt_bidang_id', $upt['id']);
            }
            if ($upt['nama'] !== null) {
                $q->orWhere('upt_bidang', $upt['nama']);
            }
        });
    }

    /**
     * Kembalikan daftar nama pegawai dari $pegawaiIds yang TIDAK termasuk UPT milik $user.
     *
     * @param  array<int, int|string>  $pegawaiIds
     * @return array<int, string>
     */
    public function disallowedPegawaiNames(array $pegawaiIds, ?User $user): array
    {
        if (! $this->isProposalRestricted($user) || empty($pegawaiIds)) {
            return [];
        }

        $ids = array_values(array_unique(array_filter(array_map('intval', $pegawaiIds))));
        if (empty($ids)) {
            return [];
        }

        $allowedIds = $this->filterPegawaiForProposal(Pegawai::query()->whereIn('id', $ids), $user)
            ->pluck('id')
            ->map(fn ($id) => (int) $id)
            ->all();

        $disallowedIds = array_values(array_diff($ids, $allowedIds));
        if (empty($disallowedIds)) {
            return [];
        }

        return Pegawai::query()
            ->whereIn('id', $disallowedIds)
            ->pluck('nama')
            ->all();
    }

    /**
     * Apakah pengguna merupakan petugas TU (role `tu` atau PIC/Pemohon yang berada di UPT TU / Tata Usaha).
     */
    public function isTuUser(?User $user): bool
    {
        if (! $user) {
            return false;
        }

        if ($user->role === 'tu') {
            return true;
        }

        if ($user->role !== 'pemohon') {
            return false;
        }

        $upt = $this->resolveUserUpt($user);
        $nama = strtolower(trim((string) ($upt['nama'] ?? '')));
        if ($nama === '') {
            return false;
        }

        return in_array($nama, ['tu', 'upt tu', 'tata usaha', 'upt tata usaha', 'subbagian tata usaha', 'subbagian tu'], true)
            || str_contains($nama, 'tata usaha');
    }

    /**
     * Filter query SuratTugas agar PIC UPT (pemohon/sespalu) melihat usulan miliknya sendiri
     * atau usulan lain yang berasal dari UPT yang sama.
     * Khusus PIC TU, ikut menampilkan seluruh surat yang menunggu penomoran SPD atau sudah terbit agar dapat diproses.
     */
    public function filterSuratTugasForUser(Builder $query, ?User $user): Builder
    {
        if (! $this->isDocumentListRestricted($user)) {
            return $query;
        }

        $upt = $this->resolveUserUpt($user);
        $isTuPic = $this->isTuUser($user);

        return $query->where(function (Builder $q) use ($user, $upt, $isTuPic): void {
            $q->where('user_id', $user->id);

            if ($isTuPic) {
                $q->orWhereIn('status', ['MENUNGGU_PENOMORAN_TU', 'SELESAI_TERBIT']);
            }

            if ($upt['id'] !== null || $upt['nama'] !== null) {
                $q->orWhereHas('user.pegawai', function (Builder $pq) use ($upt): void {
                    if ($upt['id'] !== null) {
                        $pq->where('upt_bidang_id', $upt['id']);
                    }
                    if ($upt['nama'] !== null) {
                        $pq->orWhere('upt_bidang', $upt['nama']);
                    }
                });

                if ($upt['nama'] !== null) {
                    $q->orWhereHas('pegawaiList', function (Builder $pl) use ($upt): void {
                        $pl->where('unit_kerja', $upt['nama']);
                    });
                }
            }
        });
    }
}
