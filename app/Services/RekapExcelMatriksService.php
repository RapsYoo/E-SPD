<?php

namespace App\Services;

use App\Models\Pegawai;
use App\Models\SuratTugas;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Builder;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Menghasilkan file Excel (.xls SpreadsheetML multi-sheet) dengan 3 lembar kerja
 * mengikuti format baku Rekap Jaldis Pusdiklat:
 * 1. Rekap Multi-Tahun (Nama Pegawai, UPT/Bidang, 4 Tahun Terakhir, Total)
 * 2. Matriks TA [Tahun] (Pegawai × JANUARI..DESEMBER per Jaldis ke- & Total Bulanan)
 * 3. Keterangan TA [Tahun] (Tanggal, Bulan, Tahun, Jaldis ke, Lokasi, Surat Tugas, Penyelenggara, Nama Kegiatan)
 */
class RekapExcelMatriksService
{
    /** @var array<int, string> */
    private const BULAN_UPPER = [
        1 => 'JANUARI',
        2 => 'FEBRUARI',
        3 => 'MARET',
        4 => 'APRIL',
        5 => 'MEI',
        6 => 'JUNI',
        7 => 'JULI',
        8 => 'AGUSTUS',
        9 => 'SEPTEMBER',
        10 => 'OKTOBER',
        11 => 'NOVEMBER',
        12 => 'DESEMBER',
    ];

    /** @var array<int, string> */
    private const BULAN_TITLE = [
        1 => 'Januari',
        2 => 'Februari',
        3 => 'Maret',
        4 => 'April',
        5 => 'Mei',
        6 => 'Juni',
        7 => 'Juli',
        8 => 'Agustus',
        9 => 'September',
        10 => 'Oktober',
        11 => 'November',
        12 => 'Desember',
    ];

    /** @var array<int, string> */
    private const BULAN_SHORT = [
        1 => 'Jan',
        2 => 'Feb',
        3 => 'Mar',
        4 => 'Apr',
        5 => 'Mei',
        6 => 'Jun',
        7 => 'Jul',
        8 => 'Agu',
        9 => 'Sep',
        10 => 'Okt',
        11 => 'Nov',
        12 => 'Des',
    ];

    /**
     * Unduh workbook Excel multi-sheet sesuai filter aktif (Dalam Negeri, Luar Negeri, atau Gabungan).
     *
     * @param  array<string, mixed>  $filters
     */
    public function export(array $filters): StreamedResponse
    {
        $kategoriSlug = match ($filters['kategori'] ?? null) {
            'DALAM_NEGERI' => 'dalam-negeri',
            'LUAR_NEGERI' => 'luar-negeri',
            default => 'dalam-dan-luar-negeri',
        };

        $data = $this->prepareWorkbookData($filters);
        $tahun = $data['targetYear'];
        $filename = "rekap-jaldis-{$kategoriSlug}-TA-{$tahun}-".now()->format('Ymd-His').'.xls';

        return response()->streamDownload(function () use ($data) {
            echo $this->renderSpreadsheetMl($data);
        }, $filename, [
            'Content-Type' => 'application/vnd.ms-excel; charset=UTF-8',
        ]);
    }

    /**
     * Susun data 3 sheet dari database berdasarkan filter.
     *
     * @param  array<string, mixed>  $filters
     * @return array<string, mixed>
     */
    public function prepareWorkbookData(array $filters): array
    {
        $kategoriLabel = match ($filters['kategori'] ?? null) {
            'DALAM_NEGERI' => 'DALAM NEGERI',
            'LUAR_NEGERI' => 'LUAR NEGERI',
            default => 'DALAM & LUAR NEGERI',
        };

        $targetYear = $this->resolveTargetYear($filters);
        $years = [$targetYear, $targetYear - 1, $targetYear - 2, $targetYear - 3];

        // 1. Ambil daftar pegawai (dibatasi unit & search jika ada)
        $pegawaiQuery = Pegawai::query()
            ->where('is_active', true)
            ->orderBy('upt_bidang')
            ->orderBy('nama');

        if (! empty($filters['unit'])) {
            $unit = trim((string) $filters['unit']);
            $pegawaiQuery->where(function (Builder $q) use ($unit) {
                $q->where('upt_bidang', $unit)
                    ->orWhere('unit_kerja', $unit);
            });
        }

        if (! empty($filters['search'])) {
            $term = '%'.trim((string) $filters['search']).'%';
            $pegawaiQuery->where(function (Builder $q) use ($term) {
                $q->where('nama', 'like', $term)
                    ->orWhere('nip', 'like', $term)
                    ->orWhere('upt_bidang', 'like', $term);
            });
        }

        /** @var array<string, array{key: string, nama: string, upt: string, years: array<int, int>, monthly: array<int, array<int, int>>, monthly_totals: array<int, int>, target_total: int}> $pegawaiMap */
        $pegawaiMap = [];

        foreach ($pegawaiQuery->get() as $peg) {
            $key = 'id_'.$peg->id;
            $pegawaiMap[$key] = $this->emptyPegawaiRow($key, $peg->nama, $peg->upt_bidang ?: ($peg->unit_kerja ?: '-'), $years);
        }

        // 2. Ambil seluruh Surat Tugas untuk rentang 4 tahun (untuk Sheet 1 Multi-Tahun)
        $minYear = min($years);
        $maxYear = max($years);

        $suratQuery = SuratTugas::query()
            ->with(['pegawaiList'])
            ->whereNotNull('tanggal_berangkat')
            ->whereBetween('tanggal_berangkat', ["{$minYear}-01-01", "{$maxYear}-12-31"])
            ->orderBy('tanggal_berangkat')
            ->orderBy('id');

        if (! empty($filters['status'])) {
            $suratQuery->where('status', $filters['status']);
        }
        if (! empty($filters['kategori'])) {
            $suratQuery->where('kategori_perjalanan', $filters['kategori']);
        }
        if (! empty($filters['unit'])) {
            $unit = trim((string) $filters['unit']);
            $matchingPegawaiIds = Pegawai::query()
                ->where('upt_bidang', $unit)
                ->orWhere('unit_kerja', $unit)
                ->pluck('id')
                ->all();

            $suratQuery->whereHas('pegawaiList', function (Builder $q) use ($unit, $matchingPegawaiIds) {
                $q->where('unit_kerja', $unit);
                if (! empty($matchingPegawaiIds)) {
                    $q->orWhereIn('pegawai_id', $matchingPegawaiIds);
                }
            });
        }

        $allSurat = $suratQuery->get();

        // Filter tanggal khusus untuk Sheet 2 & 3 (Matriks & Keterangan TA target)
        $dariDate = ! empty($filters['dari']) ? Carbon::parse((string) $filters['dari'])->startOfDay() : null;
        $sampaiDate = ! empty($filters['sampai']) ? Carbon::parse((string) $filters['sampai'])->endOfDay() : null;

        /** @var array<int, array<int, array<string, mixed>>> $monthsTrips */
        $monthsTrips = [];
        for ($m = 1; $m <= 12; $m++) {
            $monthsTrips[$m] = [];
        }

        foreach ($allSurat as $surat) {
            $berangkat = $surat->tanggal_berangkat;
            if (! $berangkat) {
                continue;
            }
            $tripYear = (int) $berangkat->year;
            $tripMonth = (int) $berangkat->month;
            $durasi = max(1, (int) ($surat->durasi_hari ?: 1));

            // Apakah surat ini masuk ke Matriks & Keterangan TA target?
            $inTargetMatrix = $tripYear === $targetYear;
            if ($inTargetMatrix && $dariDate && $berangkat->lt($dariDate)) {
                $inTargetMatrix = false;
            }
            if ($inTargetMatrix && $sampaiDate && $berangkat->gt($sampaiDate)) {
                $inTargetMatrix = false;
            }

            $tripIndex = null;
            if ($inTargetMatrix) {
                $tripIndex = count($monthsTrips[$tripMonth]) + 1;
                $lokasi = collect([
                    $surat->tempat_tujuan,
                    $surat->kategori_perjalanan === 'LUAR_NEGERI' ? $surat->negara_tujuan : null,
                ])->filter()->implode(', ');

                $monthsTrips[$tripMonth][$tripIndex] = [
                    'surat_id' => $surat->id,
                    'jaldis_ke' => $tripIndex,
                    'tanggal_label' => $this->formatShortDateRange($surat->tanggal_berangkat, $surat->tanggal_kembali),
                    'bulan_label' => self::BULAN_TITLE[$tripMonth],
                    'tahun' => $tripYear,
                    'lokasi' => $lokasi ?: '-',
                    'nomor_st' => $surat->nomor_st ?: '-',
                    'penyelenggara' => $surat->pengirim_nota ?: '-',
                    'nama_kegiatan' => $surat->perihal_nota ?: '-',
                    'kategori' => $surat->kategori_perjalanan === 'LUAR_NEGERI' ? 'Luar Negeri' : 'Dalam Negeri',
                    'participant_count' => 0,
                ];
            }

            foreach ($surat->pegawaiList as $sp) {
                $key = $sp->pegawai_id
                    ? 'id_'.$sp->pegawai_id
                    : 'snap_'.md5(strtolower(trim((string) $sp->nama)).'|'.trim((string) $sp->nip));

                if (! isset($pegawaiMap[$key])) {
                    // Bila sedang ada filter unit/search, jangan tambahkan pegawai di luar filter
                    if (! empty($filters['unit']) || ! empty($filters['search'])) {
                        continue;
                    }
                    $upt = $sp->unit_kerja ?: '-';
                    $pegawaiMap[$key] = $this->emptyPegawaiRow($key, $sp->nama ?: '-', $upt, $years);
                }

                if (array_key_exists($tripYear, $pegawaiMap[$key]['years'])) {
                    $pegawaiMap[$key]['years'][$tripYear] += $durasi;
                }

                if ($inTargetMatrix && $tripIndex !== null) {
                    $pegawaiMap[$key]['monthly'][$tripMonth][$tripIndex] =
                        ($pegawaiMap[$key]['monthly'][$tripMonth][$tripIndex] ?? 0) + $durasi;
                    $pegawaiMap[$key]['monthly_totals'][$tripMonth] += $durasi;
                    $pegawaiMap[$key]['target_total'] += $durasi;
                    $monthsTrips[$tripMonth][$tripIndex]['participant_count'] += 1;
                }
            }
        }

        $pegawaiRows = array_values($pegawaiMap);
        usort($pegawaiRows, function (array $a, array $b): int {
            $cmp = strcasecmp($a['upt'], $b['upt']);

            return $cmp !== 0 ? $cmp : strcasecmp($a['nama'], $b['nama']);
        });

        return [
            'kategoriLabel' => $kategoriLabel,
            'targetYear' => $targetYear,
            'years' => $years,
            'pegawaiRows' => $pegawaiRows,
            'monthsTrips' => $monthsTrips,
            'unitFilter' => $filters['unit'] ?? null,
        ];
    }

    /**
     * @param  array<int, int>  $years
     * @return array{key: string, nama: string, upt: string, years: array<int, int>, monthly: array<int, array<int, int>>, monthly_totals: array<int, int>, target_total: int}
     */
    private function emptyPegawaiRow(string $key, string $nama, string $upt, array $years): array
    {
        $yearTotals = [];
        foreach ($years as $y) {
            $yearTotals[$y] = 0;
        }
        $monthly = [];
        $monthlyTotals = [];
        for ($m = 1; $m <= 12; $m++) {
            $monthly[$m] = [];
            $monthlyTotals[$m] = 0;
        }

        return [
            'key' => $key,
            'nama' => $nama,
            'upt' => $upt,
            'years' => $yearTotals,
            'monthly' => $monthly,
            'monthly_totals' => $monthlyTotals,
            'target_total' => 0,
        ];
    }

    /**
     * Tentukan tahun utama untuk sheet Matriks & Keterangan.
     *
     * @param  array<string, mixed>  $filters
     */
    private function resolveTargetYear(array $filters): int
    {
        if (! empty($filters['dari'])) {
            return (int) Carbon::parse((string) $filters['dari'])->year;
        }
        if (! empty($filters['sampai'])) {
            return (int) Carbon::parse((string) $filters['sampai'])->year;
        }

        $latest = SuratTugas::query()
            ->whereNotNull('tanggal_berangkat')
            ->when(! empty($filters['kategori']), fn (Builder $q) => $q->where('kategori_perjalanan', $filters['kategori']))
            ->max('tanggal_berangkat');

        if ($latest) {
            return (int) Carbon::parse((string) $latest)->year;
        }

        return (int) now()->year;
    }

    private function formatShortDateRange(?Carbon $start, ?Carbon $end): string
    {
        if (! $start) {
            return '-';
        }
        if (! $end || $start->isSameDay($end)) {
            return (string) $start->day;
        }
        if ($start->month === $end->month && $start->year === $end->year) {
            return $start->day.'-'.$end->day;
        }

        return $start->day.' '.self::BULAN_SHORT[(int) $start->month].' - '.$end->day.' '.self::BULAN_SHORT[(int) $end->month];
    }

    /**
     * Render workbook SpreadsheetML 2003 XML (3 Worksheets).
     *
     * @param  array<string, mixed>  $data
     */
    private function renderSpreadsheetMl(array $data): string
    {
        $xml = [];
        $xml[] = '<?xml version="1.0" encoding="UTF-8"?>';
        $xml[] = '<?mso-application progid="Excel.Sheet"?>';
        $xml[] = '<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"'
            .' xmlns:o="urn:schemas-microsoft-com:office:office"'
            .' xmlns:x="urn:schemas-microsoft-com:office:excel"'
            .' xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet">';

        $xml[] = $this->renderStyles();
        $xml[] = $this->renderMultiYearSheet($data);
        $xml[] = $this->renderMatrixSheet($data);
        $xml[] = $this->renderKeteranganSheet($data);
        $xml[] = '</Workbook>';

        return implode("\n", $xml);
    }

    private function renderStyles(): string
    {
        $thinBorders = '<Borders>'
            .'<Border ss:Position="Bottom" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#334155"/>'
            .'<Border ss:Position="Left" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#334155"/>'
            .'<Border ss:Position="Right" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#334155"/>'
            .'<Border ss:Position="Top" ss:LineStyle="Continuous" ss:Weight="1" ss:Color="#334155"/>'
            .'</Borders>';

        return '<Styles>'
            .'<Style ss:ID="Default" ss:Name="Normal">'
            .'<Alignment ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Color="#0F172A"/>'
            .'</Style>'
            .'<Style ss:ID="sTitle">'
            .'<Alignment ss:Horizontal="Left" ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="13" ss:Bold="1" ss:Color="#0F2C59"/>'
            .'</Style>'
            .'<Style ss:ID="sSubTitle">'
            .'<Alignment ss:Horizontal="Left" ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Italic="1" ss:Color="#475569"/>'
            .'</Style>'
            .'<Style ss:ID="sHeader">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#FFFFFF"/>'
            .'<Interior ss:Color="#0F2C59" ss:Pattern="Solid"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sMonthHeader">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0F2C59"/>'
            .'<Interior ss:Color="#CCEBF7" ss:Pattern="Solid"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sSubHeader">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>'
            .'<Font ss:FontName="Calibri" ss:Size="9" ss:Bold="1" ss:Color="#1E293B"/>'
            .'<Interior ss:Color="#E2E8F0" ss:Pattern="Solid"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sTotalColHeader">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center" ss:WrapText="1"/>'
            .'<Font ss:FontName="Calibri" ss:Size="9" ss:Bold="1" ss:Color="#78350F"/>'
            .'<Interior ss:Color="#FEF3C7" ss:Pattern="Solid"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sCell">'
            .'<Alignment ss:Horizontal="Left" ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Color="#0F172A"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sCellWrap">'
            .'<Alignment ss:Horizontal="Left" ss:Vertical="Top" ss:WrapText="1"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Color="#0F172A"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sCellCenter">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Color="#0F172A"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sCellTotal">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0F2C59"/>'
            .'<Interior ss:Color="#FFFBEB" ss:Pattern="Solid"/>'
            .$thinBorders
            .'</Style>'
            .'<Style ss:ID="sFooter">'
            .'<Alignment ss:Horizontal="Center" ss:Vertical="Center"/>'
            .'<Font ss:FontName="Calibri" ss:Size="10" ss:Bold="1" ss:Color="#0F172A"/>'
            .'<Interior ss:Color="#E2E8F0" ss:Pattern="Solid"/>'
            .$thinBorders
            .'</Style>'
            .'</Styles>';
    }

    /**
     * Sheet 1: Rekap Multi-Tahun (Nama Pegawai | UPT/ Bidang / Bagian | 2026 | 2025 | 2024 | 2023 | Total).
     *
     * @param  array<string, mixed>  $data
     */
    private function renderMultiYearSheet(array $data): string
    {
        /** @var array<int, int> $years */
        $years = $data['years'];
        $pegawaiRows = $data['pegawaiRows'];
        $kategoriLabel = $data['kategoriLabel'];
        $unitSuffix = ! empty($data['unitFilter']) ? ' — '.$data['unitFilter'] : '';

        $out = [];
        $out[] = '<Worksheet ss:Name="Rekap Multi-Tahun"><Table>';
        $out[] = '<Column ss:Width="36"/>';
        $out[] = '<Column ss:Width="200"/>';
        $out[] = '<Column ss:Width="130"/>';
        foreach ($years as $_) {
            $out[] = '<Column ss:Width="65"/>';
        }
        $out[] = '<Column ss:Width="75"/>';

        $mergeTitle = 3 + count($years);
        $out[] = '<Row ss:Height="24"><Cell ss:MergeAcross="'.$mergeTitle.'" ss:StyleID="sTitle">'
            .$this->dataStr("REKAP TOTAL HARI JALDIS {$kategoriLabel} PEGAWAI PUSDIKLAT{$unitSuffix}")
            .'</Cell></Row>';
        $out[] = '<Row ss:Height="18"><Cell ss:MergeAcross="'.$mergeTitle.'" ss:StyleID="sSubTitle">'
            .$this->dataStr('Periode Tahun Anggaran '.implode(', ', $years).' — Diunduh '.now()->format('d/m/Y H:i'))
            .'</Cell></Row>';
        $out[] = '<Row/>';

        // Header
        $headerCells = [
            '<Cell ss:StyleID="sHeader">'.$this->dataStr('No.').'</Cell>',
            '<Cell ss:StyleID="sHeader">'.$this->dataStr('Nama Pegawai').'</Cell>',
            '<Cell ss:StyleID="sHeader">'.$this->dataStr('UPT/ Bidang / Bagian').'</Cell>',
        ];
        foreach ($years as $y) {
            $headerCells[] = '<Cell ss:StyleID="sHeader">'.$this->dataStr((string) $y).'</Cell>';
        }
        $headerCells[] = '<Cell ss:StyleID="sTotalColHeader">'.$this->dataStr('Total').'</Cell>';
        $out[] = '<Row ss:Height="24">'.implode('', $headerCells).'</Row>';

        $colSums = array_fill_keys($years, 0);
        $grandTotal = 0;

        foreach ($pegawaiRows as $idx => $row) {
            $rowTotal = 0;
            $cells = [
                '<Cell ss:StyleID="sCellCenter">'.$this->dataNum($idx + 1).'</Cell>',
                '<Cell ss:StyleID="sCell">'.$this->dataStr($row['nama']).'</Cell>',
                '<Cell ss:StyleID="sCellCenter">'.$this->dataStr($row['upt']).'</Cell>',
            ];
            foreach ($years as $y) {
                $val = (int) ($row['years'][$y] ?? 0);
                $rowTotal += $val;
                $colSums[$y] += $val;
                $cells[] = '<Cell ss:StyleID="sCellCenter">'.$this->dataNum($val).'</Cell>';
            }
            $grandTotal += $rowTotal;
            $cells[] = '<Cell ss:StyleID="sCellTotal">'.$this->dataNum($rowTotal).'</Cell>';
            $out[] = '<Row>'.implode('', $cells).'</Row>';
        }

        // Footer Total
        $footerCells = [
            '<Cell ss:MergeAcross="2" ss:StyleID="sFooter">'.$this->dataStr('TOTAL KESELURUHAN (HARI)').'</Cell>',
        ];
        foreach ($years as $y) {
            $footerCells[] = '<Cell ss:StyleID="sFooter">'.$this->dataNum($colSums[$y]).'</Cell>';
        }
        $footerCells[] = '<Cell ss:StyleID="sFooter">'.$this->dataNum($grandTotal).'</Cell>';
        $out[] = '<Row ss:Height="22">'.implode('', $footerCells).'</Row>';

        $out[] = '</Table></Worksheet>';

        return implode("\n", $out);
    }

    /**
     * Sheet 2: Matriks TA [Tahun] (NO. | PEGAWAI | Total Hari Jaldis Pegawai | UPT/Bidang | JANUARI..DESEMBER per Jaldis ke- & Total Bulanan).
     *
     * @param  array<string, mixed>  $data
     */
    private function renderMatrixSheet(array $data): string
    {
        $tahun = (int) $data['targetYear'];
        $kategoriLabel = $data['kategoriLabel'];
        $pegawaiRows = $data['pegawaiRows'];
        $monthsTrips = $data['monthsTrips'];
        $unitSuffix = ! empty($data['unitFilter']) ? ' — '.$data['unitFilter'] : '';

        // Hitung jumlah kolom per bulan (minimal 1 kolom kosong jika bulan belum ada jaldis)
        $monthColCounts = [];
        $totalDataCols = 4; // NO., PEGAWAI, Total Hari, UPT
        for ($m = 1; $m <= 12; $m++) {
            $cnt = max(1, count($monthsTrips[$m]));
            $monthColCounts[$m] = $cnt;
            $totalDataCols += $cnt + 1; // trip cols + 1 kolom Total Jaldis [Bulan]
        }

        $out = [];
        $out[] = '<Worksheet ss:Name="'.$this->xmlEscape("Matriks TA {$tahun}").'"><Table>';
        $out[] = '<Column ss:Width="34"/>';
        $out[] = '<Column ss:Width="185"/>';
        $out[] = '<Column ss:Width="72"/>';
        $out[] = '<Column ss:Width="115"/>';
        for ($m = 1; $m <= 12; $m++) {
            for ($c = 1; $c <= $monthColCounts[$m]; $c++) {
                $out[] = '<Column ss:Width="28"/>';
            }
            $out[] = '<Column ss:Width="58"/>';
        }

        // Judul
        $out[] = '<Row ss:Height="24"><Cell ss:MergeAcross="'.($totalDataCols - 1).'" ss:StyleID="sTitle">'
            .$this->dataStr("DAFTAR JALDIS {$kategoriLabel} PEGAWAI PUSDIKLAT TA {$tahun}{$unitSuffix}")
            .'</Cell></Row>';
        $out[] = '<Row/>';

        // Header Row 1: NO., PEGAWAI, Total Hari, UPT, lalu per Bulan + Total Jaldis [Bulan]
        $r1 = [
            '<Cell ss:MergeDown="3" ss:StyleID="sHeader">'.$this->dataStr('NO.').'</Cell>',
            '<Cell ss:MergeDown="3" ss:StyleID="sHeader">'.$this->dataStr('PEGAWAI').'</Cell>',
            '<Cell ss:MergeDown="3" ss:StyleID="sTotalColHeader">'.$this->dataStr('Total Hari Jaldis Pegawai').'</Cell>',
            '<Cell ss:MergeDown="3" ss:StyleID="sHeader">'.$this->dataStr('UPT/ Bidang / Bagian').'</Cell>',
        ];
        for ($m = 1; $m <= 12; $m++) {
            $mergeAcross = $monthColCounts[$m] - 1;
            $mergeAttr = $mergeAcross > 0 ? ' ss:MergeAcross="'.$mergeAcross.'"' : '';
            $r1[] = '<Cell'.$mergeAttr.' ss:StyleID="sMonthHeader">'.$this->dataStr(self::BULAN_UPPER[$m]).'</Cell>';
            $r1[] = '<Cell ss:MergeDown="3" ss:StyleID="sTotalColHeader">'.$this->dataStr('Total Jaldis '.self::BULAN_TITLE[$m]).'</Cell>';
        }
        $out[] = '<Row ss:Height="22">'.implode('', $r1).'</Row>';

        // Header Row 2: Tahun per bulan (gunakan ss:Index agar tidak bertabrakan dengan sel MergeDown)
        $r2 = [];
        $colPos = 5;
        for ($m = 1; $m <= 12; $m++) {
            $mergeAcross = $monthColCounts[$m] - 1;
            $mergeAttr = $mergeAcross > 0 ? ' ss:MergeAcross="'.$mergeAcross.'"' : '';
            $r2[] = '<Cell ss:Index="'.$colPos.'"'.$mergeAttr.' ss:StyleID="sSubHeader">'.$this->dataNum($tahun).'</Cell>';
            $colPos += $monthColCounts[$m] + 1;
        }
        $out[] = '<Row ss:Height="18">'.implode('', $r2).'</Row>';

        // Header Row 3: "Jumlah Hari Jaldis" per bulan
        $r3 = [];
        $colPos = 5;
        for ($m = 1; $m <= 12; $m++) {
            $mergeAcross = $monthColCounts[$m] - 1;
            $mergeAttr = $mergeAcross > 0 ? ' ss:MergeAcross="'.$mergeAcross.'"' : '';
            $r3[] = '<Cell ss:Index="'.$colPos.'"'.$mergeAttr.' ss:StyleID="sSubHeader">'.$this->dataStr('Jumlah Hari Jaldis').'</Cell>';
            $colPos += $monthColCounts[$m] + 1;
        }
        $out[] = '<Row ss:Height="18">'.implode('', $r3).'</Row>';

        // Header Row 4: Nomor urut Jaldis ke- (1, 2, 3, ...) per bulan
        $r4 = [];
        $colPos = 5;
        for ($m = 1; $m <= 12; $m++) {
            $tripCount = count($monthsTrips[$m]);
            if ($tripCount === 0) {
                $r4[] = '<Cell ss:Index="'.$colPos.'" ss:StyleID="sSubHeader">'.$this->dataStr('-').'</Cell>';
                $colPos += 2;
            } else {
                for ($k = 1; $k <= $tripCount; $k++) {
                    $idxAttr = $k === 1 ? ' ss:Index="'.$colPos.'"' : '';
                    $r4[] = '<Cell'.$idxAttr.' ss:StyleID="sSubHeader">'.$this->dataNum($k).'</Cell>';
                }
                $colPos += $tripCount + 1;
            }
        }
        $out[] = '<Row ss:Height="18">'.implode('', $r4).'</Row>';

        // Baris Data Pegawai
        $grandHari = 0;
        $monthlyGrandTotals = array_fill(1, 12, 0);

        foreach ($pegawaiRows as $idx => $row) {
            $grandHari += (int) $row['target_total'];
            $cells = [
                '<Cell ss:StyleID="sCellCenter">'.$this->dataNum($idx + 1).'</Cell>',
                '<Cell ss:StyleID="sCell">'.$this->dataStr($row['nama']).'</Cell>',
                '<Cell ss:StyleID="sCellTotal">'.$this->dataNum((int) $row['target_total']).'</Cell>',
                '<Cell ss:StyleID="sCellCenter">'.$this->dataStr($row['upt']).'</Cell>',
            ];

            for ($m = 1; $m <= 12; $m++) {
                $tripCount = count($monthsTrips[$m]);
                if ($tripCount === 0) {
                    $cells[] = '<Cell ss:StyleID="sCellCenter"/>';
                } else {
                    for ($k = 1; $k <= $tripCount; $k++) {
                        $val = (int) ($row['monthly'][$m][$k] ?? 0);
                        $cells[] = $val > 0
                            ? '<Cell ss:StyleID="sCellCenter">'.$this->dataNum($val).'</Cell>'
                            : '<Cell ss:StyleID="sCellCenter"/>';
                    }
                }
                $mTotal = (int) ($row['monthly_totals'][$m] ?? 0);
                $monthlyGrandTotals[$m] += $mTotal;
                $cells[] = '<Cell ss:StyleID="sCellTotal">'.$this->dataNum($mTotal).'</Cell>';
            }

            $out[] = '<Row>'.implode('', $cells).'</Row>';
        }

        // Baris Ringkasan Bawah: Jumlah Pegawai per Jaldis ke- & Total Hari per Bulan
        $footerCells = [
            '<Cell ss:MergeAcross="1" ss:StyleID="sFooter">'.$this->dataStr('JUMLAH PESERTA / TOTAL HARI').'</Cell>',
            '<Cell ss:StyleID="sFooter">'.$this->dataNum($grandHari).'</Cell>',
            '<Cell ss:StyleID="sFooter">'.$this->dataStr('-').'</Cell>',
        ];
        for ($m = 1; $m <= 12; $m++) {
            $tripCount = count($monthsTrips[$m]);
            if ($tripCount === 0) {
                $footerCells[] = '<Cell ss:StyleID="sFooter">'.$this->dataNum(0).'</Cell>';
            } else {
                for ($k = 1; $k <= $tripCount; $k++) {
                    $footerCells[] = '<Cell ss:StyleID="sFooter">'.$this->dataNum((int) $monthsTrips[$m][$k]['participant_count']).'</Cell>';
                }
            }
            $footerCells[] = '<Cell ss:StyleID="sFooter">'.$this->dataNum($monthlyGrandTotals[$m]).'</Cell>';
        }
        $out[] = '<Row ss:Height="22">'.implode('', $footerCells).'</Row>';

        $out[] = '</Table></Worksheet>';

        return implode("\n", $out);
    }

    /**
     * Sheet 3: Keterangan TA [Tahun] (Tanggal | Bulan | Tahun | Jaldis ke | Lokasi | Surat Tugas | Penyelenggara | Nama Kegiatan | Kategori).
     *
     * @param  array<string, mixed>  $data
     */
    private function renderKeteranganSheet(array $data): string
    {
        $tahun = (int) $data['targetYear'];
        $kategoriLabel = $data['kategoriLabel'];
        $monthsTrips = $data['monthsTrips'];
        $unitSuffix = ! empty($data['unitFilter']) ? ' — '.$data['unitFilter'] : '';

        $out = [];
        $out[] = '<Worksheet ss:Name="'.$this->xmlEscape("Keterangan TA {$tahun}").'"><Table>';
        $out[] = '<Column ss:Width="72"/>';
        $out[] = '<Column ss:Width="78"/>';
        $out[] = '<Column ss:Width="48"/>';
        $out[] = '<Column ss:Width="58"/>';
        $out[] = '<Column ss:Width="130"/>';
        $out[] = '<Column ss:Width="145"/>';
        $out[] = '<Column ss:Width="140"/>';
        $out[] = '<Column ss:Width="340"/>';
        $out[] = '<Column ss:Width="88"/>';

        $out[] = '<Row ss:Height="24"><Cell ss:MergeAcross="8" ss:StyleID="sTitle">'
            .$this->dataStr("RINCIAN KEGIATAN JALDIS {$kategoriLabel} TA {$tahun}{$unitSuffix}")
            .'</Cell></Row>';
        $out[] = '<Row/>';

        $headers = ['Tanggal', 'Bulan', 'Tahun', 'Jaldis ke', 'Lokasi', 'Surat Tugas', 'Penyelenggara', 'Nama Kegiatan', 'Kategori'];
        $out[] = '<Row ss:Height="24">'
            .implode('', array_map(fn (string $h) => '<Cell ss:StyleID="sHeader">'.$this->dataStr($h).'</Cell>', $headers))
            .'</Row>';

        $hasAnyTrip = false;
        for ($m = 1; $m <= 12; $m++) {
            if (empty($monthsTrips[$m])) {
                continue;
            }
            if ($hasAnyTrip) {
                $out[] = '<Row/>';
            }
            $hasAnyTrip = true;

            foreach ($monthsTrips[$m] as $trip) {
                $out[] = '<Row>'
                    .'<Cell ss:StyleID="sCellCenter">'.$this->dataStr($trip['tanggal_label']).'</Cell>'
                    .'<Cell ss:StyleID="sCellCenter">'.$this->dataStr($trip['bulan_label']).'</Cell>'
                    .'<Cell ss:StyleID="sCellCenter">'.$this->dataNum((int) $trip['tahun']).'</Cell>'
                    .'<Cell ss:StyleID="sCellCenter">'.$this->dataNum((int) $trip['jaldis_ke']).'</Cell>'
                    .'<Cell ss:StyleID="sCellWrap">'.$this->dataStr($trip['lokasi']).'</Cell>'
                    .'<Cell ss:StyleID="sCell">'.$this->dataStr($trip['nomor_st']).'</Cell>'
                    .'<Cell ss:StyleID="sCellWrap">'.$this->dataStr($trip['penyelenggara']).'</Cell>'
                    .'<Cell ss:StyleID="sCellWrap">'.$this->dataStr($trip['nama_kegiatan']).'</Cell>'
                    .'<Cell ss:StyleID="sCellCenter">'.$this->dataStr($trip['kategori']).'</Cell>'
                    .'</Row>';
            }
        }

        if (! $hasAnyTrip) {
            $out[] = '<Row><Cell ss:MergeAcross="8" ss:StyleID="sCellCenter">'
                .$this->dataStr("Belum ada data perjalanan dinas untuk TA {$tahun}.")
                .'</Cell></Row>';
        }

        $out[] = '</Table></Worksheet>';

        return implode("\n", $out);
    }

    private function dataStr(mixed $value): string
    {
        $text = (string) ($value ?? '');
        if ($text !== '' && in_array($text[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $text = "'".$text;
        }

        return '<Data ss:Type="String">'.$this->xmlEscape($text).'</Data>';
    }

    private function dataNum(int|float $value): string
    {
        return '<Data ss:Type="Number">'.$value.'</Data>';
    }

    private function xmlEscape(string $value): string
    {
        return htmlspecialchars($value, ENT_XML1 | ENT_QUOTES, 'UTF-8');
    }
}
