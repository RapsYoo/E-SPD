<?php

namespace App\Http\Controllers;

use App\Http\Requests\RekapitulasiRequest;
use App\Services\RekapitulasiService;
use App\Services\UptScopeService;
use App\Support\SuratTugasStatus;
use Inertia\Inertia;

/**
 * Rekapitulasi perjalanan dinas untuk kebutuhan administrasi/SPJ.
 * PIC UPT (pemohon / sespalu) dikunci hanya melihat dokumen dari UPT/Bidang miliknya sendiri.
 */
class RekapitulasiController extends Controller
{
    public function __construct(
        private RekapitulasiService $rekap,
        private UptScopeService $uptScope,
    ) {}

    public function index(RekapitulasiRequest $request)
    {
        $user = $request->user();
        $isRestricted = $this->uptScope->isDocumentListRestricted($user);
        $lockedUnit = $isRestricted ? $this->uptScope->resolveLockedUnitName($user) : null;

        $filters = $request->filters();
        if ($isRestricted) {
            $filters['unit'] = $lockedUnit;
        }

        return Inertia::render('Rekapitulasi/Index', [
            'rows' => $this->rekap->rows($filters),
            'summary' => $this->rekap->summary($filters),
            'filters' => $filters,
            'statusOptions' => SuratTugasStatus::LABELS,
            'unitOptions' => $isRestricted ? [] : $this->rekap->unitOptions(),
            'canFilterUnit' => ! $isRestricted,
            'lockedUnit' => $isRestricted && $lockedUnit !== UptScopeService::NO_UPT_SENTINEL ? $lockedUnit : null,
        ]);
    }

    public function export(RekapitulasiRequest $request)
    {
        $user = $request->user();
        $filters = $request->filters();
        if ($this->uptScope->isDocumentListRestricted($user)) {
            $filters['unit'] = $this->uptScope->resolveLockedUnitName($user);
        }

        return $this->rekap->export($filters, $request->input('format', 'csv'));
    }
}
