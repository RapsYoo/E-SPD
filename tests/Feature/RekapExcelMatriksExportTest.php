<?php

namespace Tests\Feature;

use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\SuratTugasPegawai;
use App\Models\User;
use App\Support\SuratTugasStatus as S;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class RekapExcelMatriksExportTest extends TestCase
{
    use RefreshDatabase;

    private function seedSampleTrips(): array
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        $peg1 = Pegawai::create([
            'nama' => 'Shanti Damayanti',
            'nip' => '197804142002122002',
            'pangkat' => 'Pembina Tk. I',
            'golongan' => 'IV/b',
            'jabatan' => 'Diplomat Ahli Madya',
            'upt_bidang' => 'TU',
            'is_active' => true,
        ]);

        $peg2 = Pegawai::create([
            'nama' => 'Khasan Ashari',
            'nip' => '197506172000031001',
            'pangkat' => 'Pembina Utama Muda',
            'golongan' => 'IV/c',
            'jabatan' => 'Kepala Pusat',
            'upt_bidang' => 'Kapusdiklat',
            'is_active' => true,
        ]);

        // Trip 1: Dalam Negeri 2026 (Januari, 3 hari)
        $stDn = SuratTugas::create([
            'user_id' => $admin->id,
            'status' => S::SELESAI_TERBIT,
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'sumber_nota' => 'Pihak Internal',
            'nomor_nota' => 'NOTA/DN/2026/01',
            'tanggal_nota' => '2026-01-10',
            'pengirim_nota' => 'BPO',
            'perihal_nota' => 'Rakor Perencanaan 2026',
            'tujuan_kegiatan' => 'Koordinasi',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bandung',
            'tanggal_berangkat' => '2026-01-14',
            'tanggal_kembali' => '2026-01-16',
            'durasi_hari' => 3,
            'nomor_st' => 'ST/KP/001/01/2026/79',
            'nomor_spd' => 'SPD/001/2026',
        ]);

        SuratTugasPegawai::create([
            'surat_tugas_id' => $stDn->id,
            'pegawai_id' => $peg1->id,
            'nama' => $peg1->nama,
            'nip' => $peg1->nip,
            'pangkat' => $peg1->pangkat,
            'golongan' => $peg1->golongan,
            'jabatan' => $peg1->jabatan,
            'unit_kerja' => 'TU',
            'urutan' => 1,
        ]);

        // Trip 2: Luar Negeri 2026 (Maret, 5 hari)
        $stLn = SuratTugas::create([
            'user_id' => $admin->id,
            'status' => S::SELESAI_TERBIT,
            'kategori_perjalanan' => 'LUAR_NEGERI',
            'sumber_nota' => 'Pihak Eksternal',
            'nomor_nota' => 'NOTA/LN/2026/02',
            'tanggal_nota' => '2026-03-01',
            'pengirim_nota' => 'Clingendael',
            'perihal_nota' => 'Benchmarking Diklat Diplomatik',
            'tujuan_kegiatan' => 'Benchmarking',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Den Haag',
            'negara_tujuan' => 'Belanda',
            'tanggal_berangkat' => '2026-03-05',
            'tanggal_kembali' => '2026-03-09',
            'durasi_hari' => 5,
            'nomor_st' => 'ST/KP/002/03/2026/79',
            'nomor_spd' => 'SPD/002/2026',
        ]);

        SuratTugasPegawai::create([
            'surat_tugas_id' => $stLn->id,
            'pegawai_id' => $peg2->id,
            'nama' => $peg2->nama,
            'nip' => $peg2->nip,
            'pangkat' => $peg2->pangkat,
            'golongan' => $peg2->golongan,
            'jabatan' => $peg2->jabatan,
            'unit_kerja' => 'Kapusdiklat',
            'urutan' => 1,
        ]);

        return [$admin, $stDn, $stLn];
    }

    public function test_export_excel_matriks_menghasilkan_xml_valid_3_sheet_untuk_gabungan_dalam_dan_luar_negeri(): void
    {
        [$admin] = $this->seedSampleTrips();

        $response = $this->actingAs($admin)->get('/rekapitulasi/export?format=xls');
        $response->assertOk();

        $content = $response->streamedContent();
        $xml = simplexml_load_string($content);
        $this->assertNotFalse($xml, 'Output SpreadsheetML harus XML yang valid.');

        $this->assertStringContainsString('ss:Name="Rekap Multi-Tahun"', $content);
        $this->assertStringContainsString('ss:Name="Matriks TA 2026"', $content);
        $this->assertStringContainsString('ss:Name="Keterangan TA 2026"', $content);
        $this->assertStringContainsString('DAFTAR JALDIS DALAM &amp; LUAR NEGERI PEGAWAI PUSDIKLAT TA 2026', $content);
        $this->assertStringContainsString('ST/KP/001/01/2026/79', $content);
        $this->assertStringContainsString('ST/KP/002/03/2026/79', $content);
        $this->assertStringContainsString('Shanti Damayanti', $content);
        $this->assertStringContainsString('Khasan Ashari', $content);
    }

    public function test_export_excel_matriks_filter_dalam_negeri_dan_luar_negeri_terpisah_akurat(): void
    {
        [$admin] = $this->seedSampleTrips();

        // Filter Dalam Negeri
        $resDn = $this->actingAs($admin)->get('/rekapitulasi-pegawai/export?format=xls&kategori=DALAM_NEGERI');
        $resDn->assertOk();
        $xmlDn = $resDn->streamedContent();
        $this->assertNotFalse(simplexml_load_string($xmlDn));
        $this->assertStringContainsString('DAFTAR JALDIS DALAM NEGERI PEGAWAI PUSDIKLAT TA 2026', $xmlDn);
        $this->assertStringContainsString('ST/KP/001/01/2026/79', $xmlDn);
        $this->assertStringNotContainsString('ST/KP/002/03/2026/79', $xmlDn);

        // Filter Luar Negeri
        $resLn = $this->actingAs($admin)->get('/rekapitulasi-pegawai/export?format=xls&kategori=LUAR_NEGERI');
        $resLn->assertOk();
        $xmlLn = $resLn->streamedContent();
        $this->assertNotFalse(simplexml_load_string($xmlLn));
        $this->assertStringContainsString('DAFTAR JALDIS LUAR NEGERI PEGAWAI PUSDIKLAT TA 2026', $xmlLn);
        $this->assertStringContainsString('ST/KP/002/03/2026/79', $xmlLn);
        $this->assertStringNotContainsString('ST/KP/001/01/2026/79', $xmlLn);
    }

    public function test_non_admin_can_export_excel_matriks_for_their_locked_unit(): void
    {
        $this->seedSampleTrips();
        $user = User::factory()->create();
        $user->forceFill([
            'role' => 'pemohon',
            'upt_bidang' => 'TU',
        ])->save();

        foreach ([
            '/rekapitulasi/export?format=xls&unit=Kapusdiklat',
            '/rekapitulasi-pegawai/export?format=xls&unit=Kapusdiklat',
        ] as $url) {
            $response = $this->actingAs($user)->get($url);
            $response->assertOk();

            $content = $response->streamedContent();
            $this->assertNotFalse(simplexml_load_string($content));
            $this->assertStringContainsString('ST/KP/001/01/2026/79', $content);
            $this->assertStringNotContainsString('ST/KP/002/03/2026/79', $content);
        }
    }
}
