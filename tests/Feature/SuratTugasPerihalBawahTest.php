<?php

namespace Tests\Feature;

use App\Models\JenisAngkutan;
use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\TingkatBiaya;
use App\Models\UptBidang;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SuratTugasPerihalBawahTest extends TestCase
{
    use RefreshDatabase;

    private function createUserWithRole(string $role): User
    {
        $user = User::factory()->create();
        $user->forceFill(['role' => $role])->save();

        return $user->fresh();
    }

    public function test_draft_and_submission_persist_distinct_perihal_bawah(): void
    {
        $pemohon = $this->createUserWithRole('pemohon');
        $ppk = $this->createUserWithRole('ppk');
        $upt = UptBidang::query()->firstOrCreate(['kode' => 'TU'], ['nama' => 'Subbagian Tata Usaha', 'is_active' => true]);
        $pegawai = Pegawai::query()->create([
            'nama' => 'Budi Santoso',
            'nip' => '199001012015011099',
            'upt_bidang_id' => $upt->id,
            'upt_bidang' => $upt->nama,
            'jabatan' => 'Analis',
            'pangkat' => 'Penata',
            'golongan' => 'III/c',
            'is_active' => true,
        ]);

        TingkatBiaya::query()->firstOrCreate(['kode' => 'C'], ['nama' => 'Tingkat C', 'is_active' => true]);
        JenisAngkutan::query()->firstOrCreate(['kode' => 'DARAT'], ['nama' => 'Perjalanan Darat', 'is_active' => true]);

        // 1. Simpan draft dengan perihal atas dan bawah berbeda
        $this->actingAs($pemohon)
            ->post(route('surat-tugas.draft.store'), [
                'draft_step' => 1,
                'kategori_perjalanan' => 'DALAM_NEGERI',
                'sumber_asal' => 'INTERNAL',
                'nomor_nota' => 'ND-201/2026',
                'pengirim_nota' => 'Bagian TU',
                'tanggal_nota' => '2026-04-01',
                'perihal_nota' => 'mempersiapkan penyelenggaraan uji kompetensi JFD',
                'perihal_bawah' => 'Rapat Persiapan Uji Kompetensi di Ruang Rapat Pusdatin',
            ])
            ->assertSessionHasNoErrors();

        $draft = SuratTugas::query()->firstOrFail();
        $this->assertSame('mempersiapkan penyelenggaraan uji kompetensi JFD', $draft->perihal_nota);
        $this->assertSame('Rapat Persiapan Uji Kompetensi di Ruang Rapat Pusdatin', $draft->perihal_bawah);

        // 2. Submit penuh mempertahankan perihal_bawah yang berbeda
        $this->actingAs($pemohon)
            ->post(route('surat-tugas.store'), [
                'draft_id' => $draft->id,
                'draft_step' => 2,
                'kategori_perjalanan' => 'DALAM_NEGERI',
                'sumber_asal' => 'INTERNAL',
                'nomor_nota' => 'ND-201/2026',
                'pengirim_nota' => 'Bagian TU',
                'tanggal_nota' => '2026-04-01',
                'perihal_nota' => 'mempersiapkan penyelenggaraan uji kompetensi JFD',
                'perihal_bawah' => 'Rapat Persiapan Uji Kompetensi di Ruang Rapat Pusdatin',
                'ppk_id' => $ppk->id,
                'tingkat_biaya_kode' => 'C',
                'jenis_angkutan_nama' => 'Perjalanan Darat',
                'tempat_berangkat' => 'Jakarta',
                'tempat_tujuan' => 'Bandung',
                'tanggal_berangkat' => '2026-04-10',
                'tanggal_kembali' => '2026-04-10',
                'durasi_hari' => 1,
                'pegawai_ids' => [$pegawai->id],
            ])
            ->assertSessionHasNoErrors();

        $draft->refresh();
        $this->assertSame('Rapat Persiapan Uji Kompetensi di Ruang Rapat Pusdatin', $draft->perihal_bawah);
        $this->assertFalse($draft->tampilkan_pengikut_spd);

        // 3. Submit dengan perihal_bawah kosong (opsi samakan aktif) dan tampilkan_pengikut_spd = true
        $this->actingAs($pemohon)
            ->post(route('surat-tugas.store'), [
                'draft_step' => 2,
                'kategori_perjalanan' => 'DALAM_NEGERI',
                'sumber_asal' => 'INTERNAL',
                'nomor_nota' => 'ND-202/2026',
                'pengirim_nota' => 'Bagian TU',
                'tanggal_nota' => '2026-04-02',
                'perihal_nota' => 'Rapat Koordinasi Tahunan',
                'perihal_bawah' => '',
                'tampilkan_pengikut_spd' => true,
                'ppk_id' => $ppk->id,
                'tingkat_biaya_kode' => 'C',
                'jenis_angkutan_nama' => 'Perjalanan Darat',
                'tempat_berangkat' => 'Jakarta',
                'tempat_tujuan' => 'Bogor',
                'tanggal_berangkat' => '2026-04-15',
                'tanggal_kembali' => '2026-04-15',
                'durasi_hari' => 1,
                'pegawai_ids' => [$pegawai->id],
            ])
            ->assertSessionHasNoErrors();

        $sameSurat = SuratTugas::query()->where('nomor_nota', 'ND-202/2026')->firstOrFail();
        $this->assertNull($sameSurat->perihal_bawah);
        $this->assertTrue($sameSurat->tampilkan_pengikut_spd);
    }
}
