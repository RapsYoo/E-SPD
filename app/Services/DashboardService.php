<?php

namespace App\Services;

use App\Models\JenisAngkutan;
use App\Models\Pegawai;
use App\Models\PegawaiUpdateRequest;
use App\Models\SuratTugas;
use App\Models\SuratTugasLog;
use App\Models\SuratTugasPegawai;
use App\Models\TingkatBiaya;
use App\Models\UptBidang;
use App\Models\User;
use App\Services\Admin\RbacService;
use App\Support\SuratTugasStatus as S;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

/**
 * Data ringkasan untuk dashboard (semua aktor & admin).
 */
class DashboardService
{
    /** Statistik menyeluruh organisasi (atau terfilter per UPT / langsung UPT sendiri untuk PIC/Pemohon). */
    public function overview(User $user, ?string $selectedUpt = null): array
    {
        $today = now()->toDateString();
        $upcomingLimit = now()->addDays(7)->toDateString();
        $urgentLimit = now()->addDays(3)->toDateString();

        $uptScope = app(UptScopeService::class);
        $canFilterAllUpt = app(RbacService::class)->hasPermission($user, 'dashboard.filter_upt');
        $isUptScoped = ! $canFilterAllUpt;

        if ($isUptScoped) {
            $upt = $uptScope->resolveUserUpt($user);
            $uptTotal = $this->applySameUptScope(SuratTugas::query(), $user)->count();
            $uptStatusStats = $this->countBy('status', null, $user);
            $uptKategoriStats = $this->countBy('kategori_perjalanan', null, $user);

            return [
                'isUptScoped' => true,
                'uptScopeName' => $upt['nama'],
                'uptOptions' => [],
                'selectedUpt' => null,
                'totalSurat' => $uptTotal,
                'statusStats' => $uptStatusStats,
                'kategoriStats' => $uptKategoriStats,
                'scopeStats' => null,
                'recentSurat' => $this->applySameUptScope(SuratTugas::query(), $user)
                    ->with(['pegawaiList', 'user'])
                    ->orderBy('created_at', 'desc')
                    ->limit(5)
                    ->get(),
                'needsAction' => $this->needsAction($user),
                'pendingDprs' => $this->pendingDprs($user),
                'onDutyToday' => $this->onDutyToday($today),
                'upcomingTrips' => $this->upcomingTrips($today, $upcomingLimit),
                'urgentPending' => $this->urgentPending($user, $urgentLimit),
                'recentActivities' => $this->recentActivities(),
            ];
        }

        $uptOptions = UptBidang::query()
            ->where('is_active', true)
            ->orderBy('nama')
            ->pluck('nama')
            ->all();

        $activeUpt = ($selectedUpt && in_array($selectedUpt, $uptOptions, true))
            ? $selectedUpt
            : null;

        $baseQuery = SuratTugas::query();
        if ($activeUpt !== null) {
            $this->applyUptNameScope($baseQuery, $activeUpt);
        }

        $globalTotal = (clone $baseQuery)->count();
        $globalStatusStats = $this->countBy('status', null, null, $activeUpt);
        $globalKategoriStats = $this->countBy('kategori_perjalanan', null, null, $activeUpt);

        $personalTotal = SuratTugas::where('user_id', $user->id)->count();
        $personalStatusStats = $this->countBy('status', $user->id);
        $personalKategoriStats = $this->countBy('kategori_perjalanan', $user->id);

        return [
            'isUptScoped' => false,
            'uptScopeName' => null,
            'uptOptions' => $uptOptions,
            'selectedUpt' => $activeUpt,
            // Backward-compatible direct stats
            'totalSurat' => $globalTotal,
            'statusStats' => $globalStatusStats,
            'kategoriStats' => $globalKategoriStats,

            // Dual scope stats for Persona Toggle
            'scopeStats' => [
                'global' => [
                    'totalSurat' => $globalTotal,
                    'statusStats' => $globalStatusStats,
                    'kategoriStats' => $globalKategoriStats,
                ],
                'personal' => [
                    'totalSurat' => $personalTotal,
                    'statusStats' => $personalStatusStats,
                    'kategoriStats' => $personalKategoriStats,
                ],
            ],

            'recentSurat' => (clone $baseQuery)
                ->with(['pegawaiList', 'user'])
                ->orderBy('created_at', 'desc')
                ->limit(5)
                ->get(),
            'needsAction' => $this->needsAction($user),
            'pendingDprs' => $this->pendingDprs($user),
            'onDutyToday' => $this->onDutyToday($today),
            'upcomingTrips' => $this->upcomingTrips($today, $upcomingLimit),
            'urgentPending' => $this->urgentPending($user, $urgentLimit),
            'recentActivities' => $this->recentActivities(),
        ];
    }

    /**
     * Dashboard role pegawai: perjalanan dinas milik sendiri (surat terbit) dikelompokkan berdasarkan waktu.
     *
     * @return array{trips: Collection, summary: array<string, int>, hasPegawaiLink: bool}
     */
    public function pegawaiOverview(User $user): array
    {
        $today = now()->toDateString();

        $trips = SuratTugas::query()
            ->diikutiPegawai($user->pegawai_id)
            ->whereIn('status', S::PEGAWAI_VISIBLE)
            ->with('pegawaiList.tickets')
            ->orderByDesc('tanggal_berangkat')
            ->get()
            ->map(function (SuratTugas $surat) use ($today, $user) {
                $berangkat = $surat->tanggal_berangkat?->toDateString();
                $kembali = $surat->tanggal_kembali?->toDateString() ?? $berangkat;

                $phase = match (true) {
                    $berangkat === null => 'belum_dijadwalkan',
                    $berangkat > $today => 'akan_datang',
                    $kembali < $today => 'selesai',
                    default => 'berlangsung',
                };
                $peserta = $surat->pegawaiList->firstWhere('pegawai_id', $user->pegawai_id);

                return [
                    'id' => $surat->id,
                    'nomor_st' => $surat->nomor_st,
                    'nomor_spd' => $surat->nomor_spd,
                    'perihal_nota' => $surat->perihal_nota,
                    'kategori_perjalanan' => $surat->kategori_perjalanan,
                    'tempat_berangkat' => $surat->tempat_berangkat,
                    'tempat_tujuan' => $surat->tempat_tujuan,
                    'negara_tujuan' => $surat->negara_tujuan,
                    'tanggal_berangkat' => $berangkat,
                    'tanggal_kembali' => $surat->tanggal_kembali?->toDateString(),
                    'durasi_hari' => $surat->durasi_hari,
                    'phase' => $phase,
                    'is_completed' => $surat->tanggal_kembali?->lt(today()) === true,
                    'dpr_status' => $peserta?->dpr_status ?? SuratTugasPegawai::DPR_DRAFT,
                    'has_ppk' => $surat->ppk_id !== null,
                    'tickets' => ($peserta?->tickets ?? collect())->map(fn ($ticket) => [
                        'id' => $ticket->id,
                        'original_name' => $ticket->original_name,
                        'download_url' => route('pegawai.tiket.download', [$surat->id, $ticket->id]),
                    ])->values() ?? collect(),
                    'rekan' => $surat->pegawaiList
                        ->where('pegawai_id', '!=', $user->pegawai_id)
                        ->pluck('nama')
                        ->values(),
                ];
            });

        return [
            'trips' => $trips->values(),
            'summary' => [
                'total' => $trips->count(),
                'berlangsung' => $trips->where('phase', 'berlangsung')->count(),
                'akan_datang' => $trips->where('phase', 'akan_datang')->count(),
                'selesai' => $trips->where('phase', 'selesai')->count(),
            ],
            'hasPegawaiLink' => $user->pegawai_id !== null,
        ];
    }

    /** Statistik master data untuk dashboard admin. */
    public function adminStats(): array
    {
        return [
            'stats' => [
                'totalPegawai' => Pegawai::count(),
                'pegawaiAktif' => Pegawai::where('is_active', true)->count(),
                'totalPpk' => User::where('role', 'ppk')->count(),
                'totalUnitKerja' => UptBidang::where('is_active', true)->count(),
                'totalTingkatBiaya' => TingkatBiaya::where('is_active', true)->count(),
                'totalJenisAngkutan' => JenisAngkutan::where('is_active', true)->count(),
            ],
            'recentPegawai' => Pegawai::orderBy('updated_at', 'desc')->take(5)->get(),
        ];
    }

    private function countBy(string $column, ?int $userId = null, ?User $uptUser = null, ?string $uptName = null): array
    {
        $query = SuratTugas::query()
            ->select($column, DB::raw('count(*) as total'));

        if ($uptUser !== null) {
            $this->applySameUptScope($query, $uptUser);
        } elseif ($uptName !== null) {
            $this->applyUptNameScope($query, $uptName);
        } elseif ($userId !== null) {
            $query->where('user_id', $userId);
        }

        return $query->groupBy($column)
            ->get()
            ->pluck('total', $column)
            ->toArray();
    }

    /**
     * Batasi query Surat Tugas ke UPT/Bidang tertentu berdasarkan nama UPT (filter dropdown dashboard).
     *
     * @param  Builder<SuratTugas>  $query
     * @return Builder<SuratTugas>
     */
    private function applyUptNameScope(Builder $query, string $uptName): Builder
    {
        $uptId = UptBidang::query()->where('nama', $uptName)->value('id');

        $matchingPegawaiIds = Pegawai::query()
            ->where(function (Builder $q) use ($uptId, $uptName): void {
                if ($uptId !== null) {
                    $q->where('upt_bidang_id', $uptId);
                }
                $q->orWhere('upt_bidang', $uptName);
            })
            ->pluck('id')
            ->all();

        $matchingUserIds = User::query()
            ->where(function (Builder $q) use ($uptName, $matchingPegawaiIds): void {
                $q->where('upt_bidang', $uptName);
                if (! empty($matchingPegawaiIds)) {
                    $q->orWhereIn('pegawai_id', $matchingPegawaiIds);
                }
            })
            ->pluck('id')
            ->all();

        return $query->where(function (Builder $q) use ($uptName, $matchingPegawaiIds, $matchingUserIds): void {
            if (! empty($matchingUserIds)) {
                $q->whereIn('user_id', $matchingUserIds);
            }

            $q->orWhereHas('pegawaiList', function (Builder $pq) use ($uptName, $matchingPegawaiIds): void {
                if (! empty($matchingPegawaiIds)) {
                    $pq->whereIn('pegawai_id', $matchingPegawaiIds);
                }
                $pq->orWhere('unit_kerja', $uptName);
            });
        });
    }

    /**
     * Batasi query Surat Tugas ke seluruh dokumen yang berasal dari UPT yang sama dengan user PIC/Pemohon.
     *
     * @param  Builder<SuratTugas>  $query
     * @return Builder<SuratTugas>
     */
    private function applySameUptScope(Builder $query, User $user): Builder
    {
        $upt = app(UptScopeService::class)->resolveUserUpt($user);
        if ($upt['id'] === null && $upt['nama'] === null) {
            return $query->where('user_id', $user->id);
        }

        $matchingPegawaiIds = Pegawai::query()
            ->where(function (Builder $q) use ($upt): void {
                if ($upt['id'] !== null) {
                    $q->where('upt_bidang_id', $upt['id']);
                }
                if ($upt['nama'] !== null) {
                    $q->orWhere('upt_bidang', $upt['nama']);
                }
            })
            ->pluck('id')
            ->all();

        $matchingUserIds = User::query()
            ->where(function (Builder $q) use ($upt, $matchingPegawaiIds): void {
                if ($upt['nama'] !== null) {
                    $q->where('upt_bidang', $upt['nama']);
                }
                if (! empty($matchingPegawaiIds)) {
                    $q->orWhereIn('pegawai_id', $matchingPegawaiIds);
                }
            })
            ->pluck('id')
            ->all();

        return $query->where(function (Builder $q) use ($user, $upt, $matchingPegawaiIds, $matchingUserIds): void {
            $q->where('user_id', $user->id);

            if (! empty($matchingUserIds)) {
                $q->orWhereIn('user_id', $matchingUserIds);
            }

            if (! empty($matchingPegawaiIds) || $upt['nama'] !== null) {
                $q->orWhereHas('pegawaiList', function (Builder $pq) use ($upt, $matchingPegawaiIds): void {
                    if (! empty($matchingPegawaiIds)) {
                        $pq->whereIn('pegawai_id', $matchingPegawaiIds);
                    }
                    if ($upt['nama'] !== null) {
                        $pq->orWhere('unit_kerja', $upt['nama']);
                    }
                });
            }
        });
    }

    /** Surat yang memerlukan aksi pengguna saat ini, menurut perannya. */
    private function needsAction(User $user): Collection|array
    {
        return $this->needsActionQuery($user, true)?->orderBy('created_at', 'asc')->limit(10)->get() ?? [];
    }

    private function needsActionQuery(User $user, bool $withRelations = true): ?Builder
    {
        $query = match (true) {
            $user->role === 'kapus' => SuratTugas::where('status', S::MENUNGGU_DISPOSISI_KAPUS),
            $user->role === 'tu' => SuratTugas::where('status', S::MENUNGGU_PENOMORAN_TU),
            $user->role === 'ppk' => SuratTugas::where('status', S::SELESAI_TERBIT)->where('is_ppk_signed', false),
            in_array($user->role, ['pemohon', 'sespalu'], true) => $this->applySameUptScope(SuratTugas::query(), $user)
                ->whereIn('status', [S::DRAFT, S::DISPOSISI_KAPUS_YA, S::DISPOSISI_KAPUS_REVISI, S::DISPOSISI_KAPUS_STOP]),
            $user->role === 'admin' => SuratTugas::whereIn('status', [
                S::DRAFT,
                S::MENUNGGU_DISPOSISI_KAPUS,
                S::MENUNGGU_PENOMORAN_TU,
                S::DISPOSISI_KAPUS_YA,
                S::DISPOSISI_KAPUS_REVISI,
            ]),
            default => null,
        };

        if ($query !== null && $withRelations) {
            $relations = in_array($user->role, ['pemohon', 'sespalu'], true)
                ? ['pegawaiList']
                : ['user', 'pegawaiList'];
            $query->with($relations);
        }

        return $query;
    }

    /**
     * DPR yang menunggu persetujuan PPK untuk perjalanan yang ditugaskan kepadanya.
     *
     * @return array<int, array<string, mixed>>
     */
    private function pendingDprs(User $user): array
    {
        if ($user->role !== 'ppk') {
            return [];
        }

        return SuratTugasPegawai::query()
            ->where('dpr_status', SuratTugasPegawai::DPR_PENDING_APPROVAL)
            ->whereHas('suratTugas', fn (Builder $query) => $query
                ->where('ppk_id', $user->id)
                ->where('status', S::SELESAI_TERBIT)
                ->where('tanggal_kembali', '<', today()))
            ->with([
                'suratTugas:id,ppk_id,nomor_st,nomor_spd,perihal_nota,tempat_tujuan,tanggal_berangkat,tanggal_kembali',
                'tickets:id,surat_tugas_pegawai_id,original_name',
            ])
            ->orderBy('dpr_submitted_at')
            ->limit(20)
            ->get()
            ->map(fn (SuratTugasPegawai $peserta) => [
                'participant_id' => $peserta->id,
                'surat_tugas_id' => $peserta->suratTugas->id,
                'nama' => $peserta->nama,
                'nip' => $peserta->nip,
                'nomor_st' => $peserta->suratTugas->nomor_st,
                'nomor_spd' => $peserta->suratTugas->nomor_spd,
                'perihal_nota' => $peserta->suratTugas->perihal_nota,
                'tempat_tujuan' => $peserta->suratTugas->tempat_tujuan,
                'tanggal_berangkat' => $peserta->suratTugas->tanggal_berangkat?->toDateString(),
                'tanggal_kembali' => $peserta->suratTugas->tanggal_kembali?->toDateString(),
                'dpr_submitted_at' => $peserta->dpr_submitted_at?->toIso8601String(),
                'tickets' => $peserta->tickets->map(fn ($ticket) => [
                    'id' => $ticket->id,
                    'original_name' => $ticket->original_name,
                    'download_url' => route('ppk.dpr.ticket.download', [
                        $peserta->suratTugas->id,
                        $peserta->id,
                        $ticket->id,
                    ]),
                ])->values(),
            ])
            ->all();
    }

    /**
     * Lencana notifikasi in-app: jumlah pekerjaan yang menunggu pengguna + beberapa item terbaru.
     * Dihitung langsung dari status surat sehingga selalu sinkron (tanpa tabel notifikasi terpisah).
     *
     * @return array{count: int, items: array<int, array{id: int, title: ?string, message: string, url: string}>}
     */
    public function notifications(User $user): array
    {
        if ($user->role === S::PEGAWAI_ROLE) {
            return $this->pegawaiNotifications($user);
        }

        $query = $this->needsActionQuery($user, false);
        if ($query === null) {
            return ['count' => 0, 'items' => []];
        }

        $count = (clone $query)->count();
        $items = $query->orderBy('created_at', 'asc')->limit(5)->get(['id', 'status', 'perihal_nota'])->map(fn (SuratTugas $s) => [
            'id' => $s->id,
            'title' => $s->perihal_nota,
            'message' => $this->actionMessage($user, $s),
            'url' => '/surat-tugas/'.$s->id,
        ])->all();

        if ($user->role === 'admin' && Schema::hasTable('pegawai_update_requests')) {
            $pendingReqQuery = PegawaiUpdateRequest::query()
                ->with('user:id,name')
                ->where('status', PegawaiUpdateRequest::STATUS_PENDING);

            $pendingReqCount = (clone $pendingReqQuery)->count();
            if ($pendingReqCount > 0) {
                $pendingReqItems = $pendingReqQuery
                    ->latest('created_at')
                    ->limit(5)
                    ->get()
                    ->map(fn (PegawaiUpdateRequest $req) => [
                        'id' => 'pegawai-update-'.$req->id,
                        'title' => 'Pengajuan Ubah Profil: '.($req->user?->name ?? 'Pegawai'),
                        'message' => 'Menunggu persetujuan perubahan data pegawai di Master Pegawai.',
                        'url' => '/admin/pegawai',
                    ])
                    ->all();

                $count += $pendingReqCount;
                $items = array_slice([...$pendingReqItems, ...$items], 0, 6);
            }
        }

        if ($user->role === 'ppk') {
            $dprQuery = SuratTugasPegawai::query()
                ->where('dpr_status', SuratTugasPegawai::DPR_PENDING_APPROVAL)
                ->whereHas('suratTugas', fn (Builder $suratQuery) => $suratQuery
                    ->where('ppk_id', $user->id)
                    ->where('status', S::SELESAI_TERBIT)
                    ->where('tanggal_kembali', '<', today()));

            $dprCount = (clone $dprQuery)->count();
            $dprItems = $dprQuery
                ->with('suratTugas:id,perihal_nota')
                ->orderBy('dpr_submitted_at')
                ->limit(5)
                ->get()
                ->map(fn (SuratTugasPegawai $peserta) => [
                    'id' => 'dpr-'.$peserta->id,
                    'title' => $peserta->suratTugas->perihal_nota,
                    'message' => 'DPR '.$peserta->nama.' menunggu persetujuan Anda',
                    'url' => route('dashboard'),
                ])
                ->all();

            return [
                'count' => $count + $dprCount,
                'items' => array_slice(array_merge($dprItems, $items), 0, 5),
            ];
        }

        return ['count' => $count, 'items' => $items];
    }

    /** Pegawai diberi tahu perjalanan dinas yang akan/sedang berlangsung dalam 7 hari ke depan. */
    private function pegawaiNotifications(User $user): array
    {
        $today = now()->toDateString();
        $query = SuratTugas::query()
            ->diikutiPegawai($user->pegawai_id)
            ->whereIn('status', S::PEGAWAI_VISIBLE)
            ->whereNotNull('tanggal_berangkat')
            ->where('tanggal_berangkat', '<=', now()->addDays(7)->toDateString())
            ->where(fn (Builder $q) => $q->whereNull('tanggal_kembali')->orWhere('tanggal_kembali', '>=', $today));

        $count = (clone $query)->count();
        $items = $query->orderBy('tanggal_berangkat')->limit(5)->get()->map(function (SuratTugas $s) use ($today) {
            $berangkat = $s->tanggal_berangkat->toDateString();

            return [
                'id' => $s->id,
                'title' => $s->perihal_nota,
                'message' => $berangkat <= $today
                    ? 'Perjalanan dinas sedang berlangsung'
                    : 'Berangkat '.$s->tanggal_berangkat->translatedFormat('d M Y').' ('.(int) now()->startOfDay()->diffInDays($s->tanggal_berangkat->copy()->startOfDay()).' hari lagi)',
                'url' => '/surat-tugas/'.$s->id,
            ];
        })->all();

        return ['count' => $count, 'items' => $items];
    }

    private function actionMessage(User $user, SuratTugas $surat): string
    {
        return match (true) {
            $user->role === 'kapus' => 'Menunggu disposisi Anda',
            $user->role === 'tu' => 'Menunggu penomoran resmi',
            $user->role === 'ppk' => 'Menunggu tanda tangan digital Anda',
            $surat->status === S::DRAFT => 'Lanjutkan pengisian Nota, Surat Tugas & SPD',
            $surat->status === S::DISPOSISI_KAPUS_YA => 'Disetujui Kapus — lengkapi draft ST & SPD',
            $surat->status === S::DISPOSISI_KAPUS_REVISI => 'Kapus meminta revisi nota',
            $surat->status === S::DISPOSISI_KAPUS_STOP => 'Dihentikan Kapus — dapat diajukan ulang',
            default => S::LABELS[$surat->status] ?? $surat->status,
        };
    }

    /** Pegawai yang sedang aktif dinas di luar kantor hari ini. */
    private function onDutyToday(string $today): Collection
    {
        return SuratTugas::query()
            ->where('status', S::SELESAI_TERBIT)
            ->whereNotNull('tanggal_berangkat')
            ->whereNotNull('tanggal_kembali')
            ->where('tanggal_berangkat', '<=', $today)
            ->where('tanggal_kembali', '>=', $today)
            ->with(['pegawaiList', 'user'])
            ->orderBy('tanggal_kembali', 'asc')
            ->limit(10)
            ->get();
    }

    /** Jadwal dinas yang akan berangkat dalam 7 hari ke depan. */
    private function upcomingTrips(string $today, string $upcomingLimit): Collection
    {
        return SuratTugas::query()
            ->where('status', S::SELESAI_TERBIT)
            ->whereNotNull('tanggal_berangkat')
            ->where('tanggal_berangkat', '>', $today)
            ->where('tanggal_berangkat', '<=', $upcomingLimit)
            ->with(['pegawaiList', 'user'])
            ->orderBy('tanggal_berangkat', 'asc')
            ->limit(10)
            ->get();
    }

    /** Usulan dinas mendesak (berangkat <= 3 hari ke depan) yang belum tuntas diterbitkan. */
    private function urgentPending(User $user, string $urgentLimit): Collection
    {
        $query = SuratTugas::query()
            ->whereNotNull('tanggal_berangkat')
            ->where('tanggal_berangkat', '<=', $urgentLimit)
            ->whereNotIn('status', [S::SELESAI_TERBIT, S::DISPOSISI_KAPUS_STOP]);

        if (in_array($user->role, ['pemohon', 'sespalu'], true)) {
            $query->where('user_id', $user->id);
        } elseif ($user->role === 'kapus') {
            $query->where('status', S::MENUNGGU_DISPOSISI_KAPUS);
        } elseif ($user->role === 'tu') {
            $query->where('status', S::MENUNGGU_PENOMORAN_TU);
        } elseif ($user->role === 'ppk') {
            $query->where('status', S::SELESAI_TERBIT)->where('is_ppk_signed', false);
        }

        return $query->with(['pegawaiList', 'user'])
            ->orderBy('tanggal_berangkat', 'asc')
            ->limit(5)
            ->get();
    }

    /** Log riwayat aktivitas terbaru sistem. */
    private function recentActivities(): Collection
    {
        return SuratTugasLog::query()
            ->with(['user', 'suratTugas' => fn ($q) => $q->withTrashed()])
            ->orderByDesc('created_at')
            ->limit(8)
            ->get();
    }
}
