<?php

namespace App\Services;

use App\Models\TemplateSurat;
use App\Models\User;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Throwable;

class TemplateSuratService
{
    public const CACHE_KEY = 'template_surat.active_map.v1';

    public const JENIS_SURAT_TUGAS = 'surat_tugas';

    public const JENIS_SPD = 'spd';

    public const JENIS_LAMPIRAN_SPD = 'lampiran_spd';

    public const JENIS_VISUM = 'visum';

    public const JENIS_RPD = 'rpd';

    public const JENIS_NOMINATIF = 'nominatif';

    public const JENIS_PENGELUARAN_RIIL = 'pengeluaran_riil';

    /**
     * Katalog seluruh jenis surat yang dapat diatur templatenya oleh Admin.
     *
     * @var array<string, array{
     *     key: string,
     *     label: string,
     *     short_label: string,
     *     orientasi: string,
     *     description: string,
     *     placeholders: array<int, array{token: string, label: string, group: string, is_block?: bool}>
     * }>
     */
    public const TYPES = [
        self::JENIS_SURAT_TUGAS => [
            'key' => self::JENIS_SURAT_TUGAS,
            'label' => '1. Surat Tugas (ST)',
            'short_label' => 'Surat Tugas',
            'orientasi' => 'portrait',
            'description' => 'Dokumen penugasan resmi yang ditandatangani Kepala Pusat Pendidikan dan Pelatihan.',
            'placeholders' => [
                ['token' => '{{nomor_st}}', 'label' => 'Nomor Surat Tugas', 'group' => 'Dokumen'],
                ['token' => '{{tanggal_surat}}', 'label' => 'Tanggal Surat', 'group' => 'Dokumen'],
                ['token' => '{{tahun_anggaran}}', 'label' => 'Tahun Anggaran', 'group' => 'Dokumen'],
                ['token' => '{{perihal}}', 'label' => 'Perihal / Maksud Tugas', 'group' => 'Nota / Undangan'],
                ['token' => '{{jenis_sumber}}', 'label' => 'Jenis Sumber (Nota Dinas / Undangan)', 'group' => 'Nota / Undangan'],
                ['token' => '{{pengirim_nota}}', 'label' => 'Pengirim Nota / Undangan', 'group' => 'Nota / Undangan'],
                ['token' => '{{nomor_nota}}', 'label' => 'Nomor Nota / Undangan', 'group' => 'Nota / Undangan'],
                ['token' => '{{tanggal_nota}}', 'label' => 'Tanggal Nota / Undangan', 'group' => 'Nota / Undangan'],
                ['token' => '{{tujuan}}', 'label' => 'Tempat / Kota Tujuan', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_berangkat}}', 'label' => 'Tanggal Berangkat', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_kembali}}', 'label' => 'Tanggal Kembali', 'group' => 'Perjalanan'],
                ['token' => '{{rentang_tanggal}}', 'label' => 'Rentang Tanggal (Berangkat s.d. Kembali)', 'group' => 'Perjalanan'],
                ['token' => '{{durasi_hari}}', 'label' => 'Durasi (Hari)', 'group' => 'Perjalanan'],
                ['token' => '{{kapus_nama}}', 'label' => 'Nama Kepala Pusat', 'group' => 'Pejabat'],
                ['token' => '{{kapus_nip}}', 'label' => 'NIP Kepala Pusat', 'group' => 'Pejabat'],
                ['token' => '{{tabel_pegawai}}', 'label' => 'Tabel Daftar Pegawai (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
        self::JENIS_SPD => [
            'key' => self::JENIS_SPD,
            'label' => '2. SPD Lembar 1',
            'short_label' => 'SPD Lembar 1',
            'orientasi' => 'portrait',
            'description' => 'Surat Perjalanan Dinas Lembar 1 (format PMK 113/PMK.05/2012) yang ditandatangani PPK.',
            'placeholders' => [
                ['token' => '{{nomor_spd}}', 'label' => 'Nomor SPD', 'group' => 'Dokumen'],
                ['token' => '{{nomor_st}}', 'label' => 'Nomor Surat Tugas', 'group' => 'Dokumen'],
                ['token' => '{{tanggal_surat}}', 'label' => 'Tanggal Surat', 'group' => 'Dokumen'],
                ['token' => '{{tahun_anggaran}}', 'label' => 'Tahun Anggaran', 'group' => 'Dokumen'],
                ['token' => '{{ppk_nama}}', 'label' => 'Nama PPK', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nip}}', 'label' => 'NIP PPK', 'group' => 'Pejabat'],
                ['token' => '{{pegawai_utama_nama}}', 'label' => 'Nama Pegawai Utama (atau dkk)', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_utama_nip}}', 'label' => 'NIP Pegawai Utama (atau Terlampir)', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_utama_pangkat_golongan}}', 'label' => 'Pangkat/Golongan (atau Terlampir)', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_utama_jabatan}}', 'label' => 'Jabatan/Instansi (atau Terlampir)', 'group' => 'Pelaksana'],
                ['token' => '{{tingkat_biaya}}', 'label' => 'Tingkat Biaya (atau Terlampir)', 'group' => 'Perjalanan'],
                ['token' => '{{perihal}}', 'label' => 'Maksud Perjalanan Dinas', 'group' => 'Perjalanan'],
                ['token' => '{{jenis_angkutan}}', 'label' => 'Alat Angkutan', 'group' => 'Perjalanan'],
                ['token' => '{{tempat_berangkat}}', 'label' => 'Tempat Berangkat', 'group' => 'Perjalanan'],
                ['token' => '{{tujuan_lengkap}}', 'label' => 'Tempat Tujuan (+ Izin Setneg bila ada)', 'group' => 'Perjalanan'],
                ['token' => '{{durasi_hari_terbilang}}', 'label' => 'Lamanya Perjalanan (Angka & Terbilang)', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_berangkat}}', 'label' => 'Tanggal Berangkat', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_kembali}}', 'label' => 'Tanggal Kembali', 'group' => 'Perjalanan'],
                ['token' => '{{daftar_pengikut}}', 'label' => 'Daftar Nama Pengikut (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
                ['token' => '{{tabel_spd}}', 'label' => 'Tabel Isian SPD 1-10 Lengkap (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
        self::JENIS_LAMPIRAN_SPD => [
            'key' => self::JENIS_LAMPIRAN_SPD,
            'label' => '3. Lampiran Matriks SPD',
            'short_label' => 'Lampiran SPD',
            'orientasi' => 'landscape',
            'description' => 'Lampiran IV PER-22/PB/2011 berformat A4 Landscape berisi matriks daftar peserta SPD.',
            'placeholders' => [
                ['token' => '{{nomor_spd}}', 'label' => 'Nomor SPD', 'group' => 'Dokumen'],
                ['token' => '{{nomor_st}}', 'label' => 'Nomor Surat Tugas', 'group' => 'Dokumen'],
                ['token' => '{{tanggal_surat}}', 'label' => 'Tanggal Surat', 'group' => 'Dokumen'],
                ['token' => '{{perihal}}', 'label' => 'Nama Kegiatan / Perihal', 'group' => 'Perjalanan'],
                ['token' => '{{rentang_tanggal}}', 'label' => 'Tanggal Penyelenggaraan', 'group' => 'Perjalanan'],
                ['token' => '{{tujuan}}', 'label' => 'Kota Tempat Penyelenggaraan', 'group' => 'Perjalanan'],
                ['token' => '{{ppk_nama}}', 'label' => 'Nama PPK', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nip}}', 'label' => 'NIP PPK', 'group' => 'Pejabat'],
                ['token' => '{{tabel_lampiran_spd}}', 'label' => 'Tabel Matriks Peserta SPD (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
        self::JENIS_VISUM => [
            'key' => self::JENIS_VISUM,
            'label' => '4. Lembar Visum Rampungan',
            'short_label' => 'Visum Rampungan',
            'orientasi' => 'portrait',
            'description' => 'Lembar pengesahan tiba/berangkat (halaman -2- SPD) yang dicetak 1 lembar per pegawai.',
            'placeholders' => [
                ['token' => '{{pegawai_nama}}', 'label' => 'Nama Pegawai (Per Lembar)', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_nip}}', 'label' => 'NIP Pegawai (Per Lembar)', 'group' => 'Pelaksana'],
                ['token' => '{{tempat_berangkat}}', 'label' => 'Kota Asal Berangkat', 'group' => 'Perjalanan'],
                ['token' => '{{tujuan}}', 'label' => 'Kota Tujuan', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_berangkat}}', 'label' => 'Tanggal Berangkat', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_kembali}}', 'label' => 'Tanggal Kembali', 'group' => 'Perjalanan'],
                ['token' => '{{ppk_nama}}', 'label' => 'Nama PPK', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nip}}', 'label' => 'NIP PPK', 'group' => 'Pejabat'],
                ['token' => '{{tabel_visum}}', 'label' => 'Tabel Visum I-VIII Lengkap (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
        self::JENIS_RPD => [
            'key' => self::JENIS_RPD,
            'label' => '5. RPD (Rincian Biaya)',
            'short_label' => 'RPD',
            'orientasi' => 'portrait',
            'description' => 'Rincian Biaya Perjalanan Dinas (Lampiran II PMK 113) dicetak per pegawai, berlaku di cetak gabungan & menu Bendahara.',
            'placeholders' => [
                ['token' => '{{nomor_spd}}', 'label' => 'Nomor SPD', 'group' => 'Dokumen'],
                ['token' => '{{tanggal_rpd}}', 'label' => 'Tanggal RPD / Surat', 'group' => 'Dokumen'],
                ['token' => '{{peserta_nama}}', 'label' => 'Nama Pegawai Penerima', 'group' => 'Pelaksana'],
                ['token' => '{{peserta_nip}}', 'label' => 'NIP Pegawai Penerima', 'group' => 'Pelaksana'],
                ['token' => '{{rpd_total}}', 'label' => 'Jumlah Total Biaya (Rp)', 'group' => 'Keuangan'],
                ['token' => '{{rpd_terbilang}}', 'label' => 'Terbilang Total Biaya', 'group' => 'Keuangan'],
                ['token' => '{{rpd_telah_dibayar}}', 'label' => 'Jumlah Telah Dibayar (Rp)', 'group' => 'Keuangan'],
                ['token' => '{{rpd_sisa}}', 'label' => 'Sisa Kurang/Lebih (Rp)', 'group' => 'Keuangan'],
                ['token' => '{{bendahara_nama}}', 'label' => 'Nama Bendahara Pengeluaran', 'group' => 'Pejabat'],
                ['token' => '{{bendahara_nip}}', 'label' => 'NIP Bendahara Pengeluaran', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nama}}', 'label' => 'Nama PPK', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nip}}', 'label' => 'NIP PPK', 'group' => 'Pejabat'],
                ['token' => '{{tabel_rincian_biaya}}', 'label' => 'Tabel Rincian Biaya + Terbilang (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
        self::JENIS_NOMINATIF => [
            'key' => self::JENIS_NOMINATIF,
            'label' => '6. Daftar Nominatif',
            'short_label' => 'Daftar Nominatif',
            'orientasi' => 'landscape',
            'description' => 'Daftar Nominatif Biaya Perjalanan Dinas berformat A4 Landscape, berlaku di cetak gabungan & menu Bendahara.',
            'placeholders' => [
                ['token' => '{{perihal}}', 'label' => 'Perihal / Nama Kegiatan', 'group' => 'Perjalanan'],
                ['token' => '{{tujuan}}', 'label' => 'Tempat Tujuan', 'group' => 'Perjalanan'],
                ['token' => '{{rentang_tanggal_ringkas}}', 'label' => 'Rentang Tanggal Kegiatan', 'group' => 'Perjalanan'],
                ['token' => '{{bulan_tahun_dokumen}}', 'label' => 'Bulan & Tahun Dokumen', 'group' => 'Dokumen'],
                ['token' => '{{grand_total}}', 'label' => 'Grand Total Biaya (Rp)', 'group' => 'Keuangan'],
                ['token' => '{{ppk_nama}}', 'label' => 'Nama PPK', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nip}}', 'label' => 'NIP PPK', 'group' => 'Pejabat'],
                ['token' => '{{bendahara_nama}}', 'label' => 'Nama Bendahara Pengeluaran', 'group' => 'Pejabat'],
                ['token' => '{{bendahara_nip}}', 'label' => 'NIP Bendahara Pengeluaran', 'group' => 'Pejabat'],
                ['token' => '{{tabel_nominatif}}', 'label' => 'Tabel Daftar Nominatif Lengkap (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
        self::JENIS_PENGELUARAN_RIIL => [
            'key' => self::JENIS_PENGELUARAN_RIIL,
            'label' => '7. Daftar Pengeluaran Riil (DPR)',
            'short_label' => 'Pengeluaran Riil',
            'orientasi' => 'portrait',
            'description' => 'Lembar Daftar Pengeluaran Riil (DPR) yang dicetak oleh Pegawai dan PPK.',
            'placeholders' => [
                ['token' => '{{pegawai_nama}}', 'label' => 'Nama Pegawai', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_nip}}', 'label' => 'NIP Pegawai', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_pangkat}}', 'label' => 'Pangkat Pegawai', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_golongan}}', 'label' => 'Golongan Pegawai', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_jabatan}}', 'label' => 'Jabatan Pegawai', 'group' => 'Pelaksana'],
                ['token' => '{{pegawai_unit_kerja}}', 'label' => 'Unit Kerja Pegawai', 'group' => 'Pelaksana'],
                ['token' => '{{nomor_st}}', 'label' => 'Nomor Surat Tugas', 'group' => 'Dokumen'],
                ['token' => '{{nomor_spd}}', 'label' => 'Nomor SPD', 'group' => 'Dokumen'],
                ['token' => '{{perihal}}', 'label' => 'Maksud Perjalanan', 'group' => 'Perjalanan'],
                ['token' => '{{tujuan}}', 'label' => 'Tujuan Perjalanan', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_berangkat}}', 'label' => 'Tanggal Berangkat', 'group' => 'Perjalanan'],
                ['token' => '{{tanggal_kembali}}', 'label' => 'Tanggal Kembali', 'group' => 'Perjalanan'],
                ['token' => '{{ppk_nama}}', 'label' => 'Nama PPK', 'group' => 'Pejabat'],
                ['token' => '{{ppk_nip}}', 'label' => 'NIP PPK', 'group' => 'Pejabat'],
                ['token' => '{{tabel_pengeluaran_riil}}', 'label' => 'Tabel Isian Pengeluaran Riil (Otomatis)', 'group' => 'Blok Dinamis', 'is_block' => true],
            ],
        ],
    ];

    /**
     * @return array<int, string>
     */
    public function allTypes(): array
    {
        return array_keys(self::TYPES);
    }

    public function isValidType(string $jenis): bool
    {
        return array_key_exists($jenis, self::TYPES);
    }

    /**
     * Mengembalikan peta template aktif untuk semua jenis surat (atau subset tertentu).
     * Nilai null berarti jenis surat tersebut masih menggunakan tampilan bawaan sistem.
     *
     * @param  array<int, string>|null  $types
     * @return array<string, array{id: int, jenis: string, nama: string, versi: int, orientasi: string, konten_html: string}|null>
     */
    public function activeTemplatesMap(?array $types = null): array
    {
        $all = $this->cachedActiveMap();

        if ($types === null) {
            return $all;
        }

        $filtered = [];
        foreach ($types as $type) {
            $filtered[$type] = $all[$type] ?? null;
        }

        return $filtered;
    }

    /**
     * Simpan versi baru template untuk jenis surat tertentu.
     */
    public function saveNewVersion(
        string $jenis,
        string $nama,
        string $kontenHtml,
        ?string $catatan,
        bool $activate,
        ?User $creator = null,
        ?string $orientasi = null
    ): TemplateSurat {
        $defaultOrientation = self::TYPES[$jenis]['orientasi'] ?? 'portrait';
        $resolvedOrientation = in_array($orientasi, ['portrait', 'landscape'], true)
            ? $orientasi
            : $defaultOrientation;

        $template = DB::transaction(function () use (
            $jenis,
            $nama,
            $kontenHtml,
            $catatan,
            $activate,
            $creator,
            $resolvedOrientation
        ): TemplateSurat {
            $nextVersion = ((int) TemplateSurat::query()
                ->where('jenis', $jenis)
                ->lockForUpdate()
                ->max('versi')) + 1;

            if ($activate) {
                TemplateSurat::query()
                    ->where('jenis', $jenis)
                    ->where('is_active', true)
                    ->update(['is_active' => false]);
            }

            return TemplateSurat::query()->create([
                'jenis' => $jenis,
                'nama' => $nama,
                'versi' => $nextVersion,
                'orientasi' => $resolvedOrientation,
                'konten_html' => $kontenHtml,
                'catatan' => $catatan,
                'is_active' => $activate,
                'created_by' => $creator?->getKey(),
            ]);
        });

        $this->clearCache();

        return $template;
    }

    /**
     * Aktifkan satu versi template (otomatis menonaktifkan versi lain pada jenis yang sama).
     */
    public function activate(TemplateSurat $template): void
    {
        DB::transaction(function () use ($template): void {
            TemplateSurat::query()
                ->where('jenis', $template->jenis)
                ->where('id', '!=', $template->id)
                ->update(['is_active' => false]);

            $template->forceFill(['is_active' => true])->save();
        });

        $this->clearCache();
    }

    /**
     * Nonaktifkan semua template kustom pada suatu jenis surat agar kembali ke bawaan sistem.
     */
    public function resetToSystemDefault(string $jenis): void
    {
        TemplateSurat::query()
            ->where('jenis', $jenis)
            ->where('is_active', true)
            ->update(['is_active' => false]);

        $this->clearCache();
    }

    /**
     * Hapus versi template tertentu.
     */
    public function deleteVersion(TemplateSurat $template): void
    {
        $template->delete();
        $this->clearCache();
    }

    public function clearCache(): void
    {
        Cache::forget(self::CACHE_KEY);
    }

    /**
     * Mengembalikan HTML bawaan untuk diedit pada editor TipTap.
     */
    public function defaultHtml(string $jenis): string
    {
        return match ($jenis) {
            self::JENIS_SURAT_TUGAS => $this->defaultSuratTugasHtml(),
            self::JENIS_SPD => $this->defaultSpdHtml(),
            self::JENIS_LAMPIRAN_SPD => $this->defaultLampiranSpdHtml(),
            self::JENIS_VISUM => $this->defaultVisumHtml(),
            self::JENIS_RPD => $this->defaultRpdHtml(),
            self::JENIS_NOMINATIF => $this->defaultNominatifHtml(),
            self::JENIS_PENGELUARAN_RIIL => $this->defaultPengeluaranRiilHtml(),
            default => '',
        };
    }

    /**
     * @return array<string, array{id: int, jenis: string, nama: string, versi: int, orientasi: string, konten_html: string}|null>
     */
    private function cachedActiveMap(): array
    {
        try {
            return Cache::rememberForever(self::CACHE_KEY, function (): array {
                $map = array_fill_keys($this->allTypes(), null);

                if (! Schema::hasTable('template_surats')) {
                    return $map;
                }

                $rows = TemplateSurat::query()
                    ->where('is_active', true)
                    ->orderByDesc('versi')
                    ->get(['id', 'jenis', 'nama', 'versi', 'orientasi', 'konten_html']);

                foreach ($rows as $row) {
                    if (array_key_exists($row->jenis, $map) && $map[$row->jenis] === null) {
                        $map[$row->jenis] = [
                            'id' => $row->id,
                            'jenis' => $row->jenis,
                            'nama' => $row->nama,
                            'versi' => $row->versi,
                            'orientasi' => $row->orientasi,
                            'konten_html' => $row->konten_html,
                        ];
                    }
                }

                return $map;
            });
        } catch (Throwable) {
            return array_fill_keys($this->allTypes(), null);
        }
    }

    private function defaultSuratTugasHtml(): string
    {
        return <<<'HTML'
<p style="text-align: center; margin-bottom: 2px;"><img src="/images/kemlu-logo-surat.png" alt="Lambang Kementerian Luar Negeri" /></p>
<p style="text-align: center; line-height: 1.25; margin-bottom: 0px;"><span style="color: #1e3a8a; font-size: 14px;"><strong>KEMENTERIAN LUAR NEGERI</strong></span></p>
<p style="text-align: center; line-height: 1.25; margin-bottom: 12px;"><span style="color: #b91c1c; font-size: 13px;"><strong>REPUBLIK INDONESIA</strong></span></p>
<p style="text-align: center; line-height: 1.25; margin-bottom: 2px;"><span style="font-size: 15px;"><strong><u>SURAT TUGAS</u></strong></span></p>
<p style="text-align: center; margin-bottom: 12px;"><strong>Nomor: {{nomor_st}}</strong></p>
<p style="text-align: justify;">Dalam rangka <strong>{{perihal}}</strong>, sesuai {{jenis_sumber}} dari <strong>{{pengirim_nota}}</strong> Nomor <strong>{{nomor_nota}}</strong> tanggal {{tanggal_nota}}, dengan ini kami menugaskan:</p>
<p>{{tabel_pegawai}}</p>
<p style="text-align: justify;">untuk menghadiri <strong>{{perihal}}</strong> di <strong>{{tujuan}}</strong> pada tanggal <strong>{{rentang_tanggal}}</strong>.</p>
<p style="text-align: justify;">Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran {{tahun_anggaran}}.</p>
<p style="text-align: justify;">Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.</p>
<p style="text-align: justify;">Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.</p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 55%;"></td>
<td style="width: 45%;">
<p>Dikeluarkan di Jakarta<br>Pada tanggal {{tanggal_surat}}<br><strong>Kepala Pusat Pendidikan dan Pelatihan</strong></p>
<p><br><br><br></p>
<p><strong><u>{{kapus_nama}}</u></strong><br>NIP. {{kapus_nip}}</p>
</td>
</tr>
</tbody>
</table>
<p>Tembusan:</p>
<ol>
<li>Administrator AMS/PMS</li>
<li>Yang bersangkutan</li>
<li>Arsip</li>
</ol>
HTML;
    }

    private function defaultSpdHtml(): string
    {
        return <<<'HTML'
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 28%;"></td>
<td style="width: 40%; text-align: center;">
<p style="text-align: center; margin-bottom: 2px;"><img src="/images/kemlu-logo-surat.png" alt="Lambang Kementerian Luar Negeri" /></p>
<p style="text-align: center; line-height: 1.2; margin-bottom: 0px;"><span style="color: #1e3a8a; font-size: 13px;"><strong>KEMENTERIAN LUAR NEGERI</strong></span></p>
<p style="text-align: center; line-height: 1.2; margin-bottom: 0px;"><span style="color: #b91c1c; font-size: 12px;"><strong>REPUBLIK INDONESIA</strong></span></p>
</td>
<td style="width: 32%; vertical-align: top;">
<p style="line-height: 1.25;"><span style="font-size: 9px;">LAMPIRAN I<br>PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA<br>NOMOR 113/PMK.05/2012<br>TENTANG<br>PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP</span></p>
</td>
</tr>
</tbody>
</table>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 55%; vertical-align: top;">
<p style="line-height: 1.3;"><span style="font-size: 11px;"><strong>KEMENTERIAN LUAR NEGERI</strong><br><strong>(PUSAT PENDIDIKAN DAN PELATIHAN)</strong></span></p>
</td>
<td style="width: 45%; vertical-align: top;">
<p style="line-height: 1.3;"><span style="font-size: 11px;">Lembar : 1<br>Kode : -<br>Nomor : {{nomor_spd}}</span></p>
</td>
</tr>
</tbody>
</table>
<p style="text-align: center; margin-bottom: 8px;"><span style="font-size: 14px;"><strong>SURAT PERJALANAN DINAS</strong></span></p>
<p>{{tabel_spd}}</p>
<p><span style="font-size: 10px;"><em>*)coret yang tidak perlu</em></span></p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 55%;"></td>
<td style="width: 45%;">
<p style="line-height: 1.35;"><span style="font-size: 11px;">Dikeluarkan di: Jakarta<br>Pada Tanggal: {{tanggal_surat}}<br><strong>PEJABAT PEMBUAT KOMITMEN</strong></span></p>
<p><br><br></p>
<p style="line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{ppk_nama}}</u></strong><br>NIP. {{ppk_nip}}</span></p>
</td>
</tr>
</tbody>
</table>
HTML;
    }

    private function defaultLampiranSpdHtml(): string
    {
        return <<<'HTML'
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 58%; vertical-align: top;"><p><span style="font-size: 13px;"><strong>Lampiran SPD</strong></span></p></td>
<td style="width: 42%; vertical-align: top;">
<p style="line-height: 1.25;"><span style="font-size: 9px;">LAMPIRAN IV<br>PERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2011 TENTANG KETENTUAN LEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP</span></p>
</td>
</tr>
</tbody>
</table>
<p style="line-height: 1.4;"><span style="font-size: 11px;">Nomor : {{nomor_spd}}<br>Tanggal : {{tanggal_surat}}<br>DAFTAR PESERTA KEGIATAN : {{perihal}}<br>TANGGAL PENYELENGGARAAN : {{rentang_tanggal}}<br>KOTA TEMPAT PENYELENGGARAAN : {{tujuan}}<br>SATUAN KERJA : Pusat Pendidikan dan Pelatihan<br>KEMENTERIAN NEGARA/LEMBAGA : Kementerian Luar Negeri</span></p>
<p>{{tabel_lampiran_spd}}</p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 65%;"></td>
<td style="width: 35%; text-align: center;">
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Jakarta, {{tanggal_surat}}<br>Mengetahui/Menyetujui:<br>Pejabat Pembuat Komitmen</span></p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{ppk_nama}}</u></strong><br>NIP. {{ppk_nip}}</span></p>
</td>
</tr>
</tbody>
</table>
HTML;
    }

    private function defaultVisumHtml(): string
    {
        return <<<'HTML'
<p style="text-align: center; margin-bottom: 2px;"><img src="/images/kemlu-logo-surat.png" alt="Lambang Kementerian Luar Negeri" /></p>
<p style="text-align: center; line-height: 1.2; margin-bottom: 0px;"><span style="color: #1e3a8a; font-size: 13px;"><strong>KEMENTERIAN LUAR NEGERI</strong></span></p>
<p style="text-align: center; line-height: 1.2; margin-bottom: 4px;"><span style="color: #b91c1c; font-size: 12px;"><strong>REPUBLIK INDONESIA</strong></span></p>
<p style="text-align: center; margin-bottom: 8px;"><strong>- 2 -</strong></p>
<p>{{tabel_visum}}</p>
HTML;
    }

    private function defaultRpdHtml(): string
    {
        return <<<'HTML'
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 55%;"></td>
<td style="width: 45%; vertical-align: top;">
<p style="line-height: 1.25;"><span style="font-size: 9px;"><strong>LAMPIRAN II</strong><br>PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA<br>NOMOR 113/PMK.05/2012<br>TENTANG<br>PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP</span></p>
</td>
</tr>
</tbody>
</table>
<p style="text-align: center; margin-bottom: 2px;"><img src="/images/kemlu-logo-surat.png" alt="Lambang Kementerian Luar Negeri" /></p>
<p style="text-align: center; line-height: 1.2; margin-bottom: 0px;"><span style="color: #0f2c59; font-size: 13px;"><strong>KEMENTERIAN LUAR NEGERI</strong></span></p>
<p style="text-align: center; line-height: 1.2; margin-bottom: 8px;"><span style="color: #8b1e24; font-size: 12px;"><strong>REPUBLIK INDONESIA</strong></span></p>
<p style="text-align: center; margin-bottom: 8px;"><span style="font-size: 14px;"><strong>RINCIAN BIAYA PERJALANAN DINAS</strong></span></p>
<p style="line-height: 1.35;"><span style="font-size: 11px;">Lampiran SPD Nomor : <strong>{{nomor_spd}}</strong><br>Tanggal : {{tanggal_rpd}}</span></p>
<p>{{tabel_rincian_biaya}}</p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 50%; vertical-align: top; text-align: center;">
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Telah dibayar sejumlah<br><strong>Rp {{rpd_telah_dibayar}}</strong></span></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Bendahara Pengeluaran</span></p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{bendahara_nama}}</u></strong><br>NIP. {{bendahara_nip}}</span></p>
</td>
<td style="width: 50%; vertical-align: top; text-align: center;">
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Jakarta, {{tanggal_rpd}}<br>Telah menerima jumlah uang sebesar<br><strong>Rp {{rpd_total}}</strong></span></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Yang Menerima</span></p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{peserta_nama}}</u></strong><br>NIP. {{peserta_nip}}</span></p>
</td>
</tr>
</tbody>
</table>
<hr />
<p style="text-align: center; margin-bottom: 6px;"><span style="font-size: 13px;"><strong>PERHITUNGAN SPD RAMPUNG</strong></span></p>
<p style="line-height: 1.4;"><span style="font-size: 11px;">Ditetapkan sejumlah : Rp. <strong>{{rpd_total}}</strong><br>Yang telah dibayar : Rp. <strong>{{rpd_telah_dibayar}}</strong><br>Sisa kurang/lebih : Rp. <strong>{{rpd_sisa}}</strong></span></p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 55%;"></td>
<td style="width: 45%; text-align: center;">
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Pejabat Pembuat Komitmen</span></p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{ppk_nama}}</u></strong><br>NIP. {{ppk_nip}}</span></p>
</td>
</tr>
</tbody>
</table>
HTML;
    }

    private function defaultNominatifHtml(): string
    {
        return <<<'HTML'
<p style="line-height: 1.3;"><span style="font-size: 11px;"><strong><u>Pusat Pendidikan dan Pelatihan</u></strong><br><strong><u>Kementerian Luar Negeri</u></strong></span></p>
<p style="text-align: center; margin-bottom: 2px;"><span style="font-size: 13px;"><strong>DAFTAR NOMINATIF BIAYA PERJALANAN DINAS</strong></span></p>
<p style="text-align: center; margin-bottom: 10px;"><span style="font-size: 11px;"><strong>Dalam rangka {{perihal}}, di {{tujuan}} pada tanggal {{rentang_tanggal_ringkas}}</strong></span></p>
<p>{{tabel_nominatif}}</p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 50%; text-align: center; vertical-align: top;">
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Mengetahui/Menyetujui,<br>Pejabat Pembuat Komitmen</span></p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{ppk_nama}}</u></strong><br>NIP. {{ppk_nip}}</span></p>
</td>
<td style="width: 50%; text-align: center; vertical-align: top;">
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;">Jakarta, {{bulan_tahun_dokumen}}<br>Yang membayarkan,<br>Bendahara Pengeluaran</span></p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><span style="font-size: 11px;"><strong><u>{{bendahara_nama}}</u></strong><br>NIP. {{bendahara_nip}}</span></p>
</td>
</tr>
</tbody>
</table>
HTML;
    }

    private function defaultPengeluaranRiilHtml(): string
    {
        return <<<'HTML'
<p style="text-align: center; margin-bottom: 2px;"><img src="/images/kemlu-logo-surat.png" alt="Lambang Kementerian Luar Negeri" /></p>
<p style="text-align: center; line-height: 1.25; margin-bottom: 0px;"><span style="font-size: 14px;"><strong>KEMENTERIAN LUAR NEGERI</strong></span></p>
<p style="text-align: center; line-height: 1.25; margin-bottom: 10px;"><span style="font-size: 13px;"><strong>REPUBLIK INDONESIA</strong></span></p>
<p style="text-align: center; margin-bottom: 12px;"><span style="font-size: 14px;"><strong><u>DAFTAR PENGELUARAN RIIL</u></strong></span></p>
<p style="line-height: 1.45;">Nama/NIP : {{pegawai_nama}} / {{pegawai_nip}}<br>Pangkat/Golongan : {{pegawai_pangkat}} / {{pegawai_golongan}}<br>Jabatan/Unit Kerja : {{pegawai_jabatan}} / {{pegawai_unit_kerja}}<br>Surat Tugas / SPD : {{nomor_st}} / {{nomor_spd}}<br>Maksud Perjalanan : {{perihal}}<br>Tujuan : {{tujuan}}<br>Tanggal Perjalanan : {{tanggal_berangkat}} s.d. {{tanggal_kembali}}</p>
<p>Berdasarkan Surat Perjalanan Dinas tersebut di atas, bersama ini kami menyampaikan pengeluaran riil selama melaksanakan perjalanan dinas:</p>
<p>{{tabel_pengeluaran_riil}}</p>
<p>Bukti pengeluaran terlampir dan dapat dipertanggungjawabkan sesuai ketentuan yang berlaku.</p>
<table class="tpl-layout-table">
<tbody>
<tr>
<td style="width: 50%; text-align: center; vertical-align: top;">
<p style="text-align: center; line-height: 1.35;">Mengetahui,<br>Pejabat Pembuat Komitmen</p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><strong><u>{{ppk_nama}}</u></strong><br>NIP. {{ppk_nip}}</p>
</td>
<td style="width: 50%; text-align: center; vertical-align: top;">
<p style="text-align: center; line-height: 1.35;">{{tujuan}}, {{tanggal_kembali}}<br>Pelaksana Perjalanan Dinas</p>
<p><br><br></p>
<p style="text-align: center; line-height: 1.35;"><strong><u>{{pegawai_nama}}</u></strong><br>NIP. {{pegawai_nip}}</p>
</td>
</tr>
</tbody>
</table>
HTML;
    }
}
