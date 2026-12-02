<?php

namespace Tests\Feature;

use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\UptBidang;
use App\Models\User;
use App\Services\Admin\RbacService;
use App\Support\SuratTugasStatus as S;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class DisposisiStAndTuSpdTest extends TestCase
{
    use RefreshDatabase;

    private function createSuratTugas(User $creator, string $status, array $overrides = []): SuratTugas
    {
        return SuratTugas::create(array_merge([
            'user_id' => $creator->id,
            'status' => $status,
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'sumber_nota' => 'Pihak Internal',
            'nomor_nota' => 'NOTA/'.uniqid(),
            'tanggal_nota' => '2026-12-01',
            'pengirim_nota' => 'Biro Umum',
            'perihal_nota' => 'Rapat Koordinasi',
            'tujuan_kegiatan' => 'Koordinasi',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bandung',
            'tanggal_berangkat' => '2026-12-10',
            'tanggal_kembali' => '2026-12-12',
            'durasi_hari' => 3,
            'tingkat_biaya' => 'C',
            'alat_angkutan' => 'Perjalanan Darat',
            'mata_anggaran' => '524111',
        ], $overrides));
    }

    private function createUserWithUpt(string $role, ?string $uptName = null): User
    {
        $pegawai = null;
        if ($uptName !== null) {
            UptBidang::query()->firstOrCreate(
                ['nama' => $uptName],
                ['kode' => strtoupper(substr(preg_replace('/[^A-Za-z0-9]/', '', $uptName), 0, 8)), 'is_active' => true]
            );

            $pegawai = Pegawai::create([
                'nama' => 'Pegawai '.$uptName.' '.uniqid(),
                'nip' => (string) random_int(100000000000000000, 999999999999999999),
                'pangkat' => 'Penata',
                'golongan' => 'III/c',
                'jabatan' => 'Staf '.$uptName,
                'upt_bidang' => $uptName,
                'is_active' => true,
            ]);
        }

        $user = User::factory()->create([
            'pegawai_id' => $pegawai?->id,
        ]);
        $user->forceFill(['role' => $role])->save();

        return $user->fresh('pegawai');
    }

    public function test_kapus_disposisi_ya_wajib_mengisi_nomor_st_dan_menyimpannya(): void
    {
        $pemohon = $this->createUserWithUpt('pemohon', 'UPT Sesdilu');
        $kapus = $this->createUserWithUpt('kapus');
        $surat = $this->createSuratTugas($pemohon, S::MENUNGGU_DISPOSISI_KAPUS);

        $this->actingAs($kapus)
            ->post("/surat-tugas/{$surat->id}/disposisi", [
                'kapus_decision' => 'YA',
                'catatan_kapus' => 'Disetujui',
            ])
            ->assertSessionHasErrors('nomor_st');

        $this->assertSame(S::MENUNGGU_DISPOSISI_KAPUS, $surat->fresh()->status);

        $this->actingAs($kapus)
            ->post("/surat-tugas/{$surat->id}/disposisi", [
                'kapus_decision' => 'YA',
                'nomor_st' => 'ST/KP/2026/001',
                'catatan_kapus' => 'Silakan lanjut SPD',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $surat->refresh();
        $this->assertSame(S::MENUNGGU_PENOMORAN_TU, $surat->status);
        $this->assertSame('ST/KP/2026/001', $surat->nomor_st);
        $this->assertNull($surat->nomor_spd);
    }

    public function test_kapus_disposisi_revisi_dan_stop_tidak_mewajibkan_nomor_st(): void
    {
        $pemohon = $this->createUserWithUpt('pemohon', 'UPT Sesdilu');
        $kapus = $this->createUserWithUpt('kapus');

        $suratRevisi = $this->createSuratTugas($pemohon, S::MENUNGGU_DISPOSISI_KAPUS);
        $this->actingAs($kapus)
            ->post("/surat-tugas/{$suratRevisi->id}/disposisi", [
                'kapus_decision' => 'REVISI',
                'catatan_kapus' => 'Perbaiki jadwal',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();
        $this->assertSame(S::DISPOSISI_KAPUS_REVISI, $suratRevisi->fresh()->status);

        $suratStop = $this->createSuratTugas($pemohon, S::MENUNGGU_DISPOSISI_KAPUS);
        $this->actingAs($kapus)
            ->post("/surat-tugas/{$suratStop->id}/disposisi", [
                'kapus_decision' => 'STOP',
                'catatan_kapus' => 'Ditunda',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();
        $this->assertSame(S::DISPOSISI_KAPUS_STOP, $suratStop->fresh()->status);
    }

    public function test_kapus_disposisi_menolak_nomor_st_duplikat(): void
    {
        $pemohon = $this->createUserWithUpt('pemohon', 'UPT Sesdilu');
        $kapus = $this->createUserWithUpt('kapus');

        $this->createSuratTugas($pemohon, S::SELESAI_TERBIT, [
            'nomor_st' => 'ST/KP/2026/DUP',
            'nomor_spd' => 'SPD/TU/2026/DUP',
        ]);

        $suratBaru = $this->createSuratTugas($pemohon, S::MENUNGGU_DISPOSISI_KAPUS);

        $this->actingAs($kapus)
            ->post("/surat-tugas/{$suratBaru->id}/disposisi", [
                'kapus_decision' => 'YA',
                'nomor_st' => 'ST/KP/2026/DUP',
            ])
            ->assertSessionHasErrors('nomor_st');

        $this->assertSame(S::MENUNGGU_DISPOSISI_KAPUS, $suratBaru->fresh()->status);
    }

    public function test_role_tu_mengisi_nomor_spd_tanpa_menimpa_nomor_st_dari_kapus(): void
    {
        $pemohon = $this->createUserWithUpt('pemohon', 'UPT Sesdilu');
        $tu = $this->createUserWithUpt('tu', 'TU');
        $surat = $this->createSuratTugas($pemohon, S::MENUNGGU_PENOMORAN_TU, [
            'nomor_st' => 'ST/KP/2026/101',
        ]);

        $this->actingAs($tu)
            ->post("/surat-tugas/{$surat->id}/penomoran", [
                'nomor_spd' => 'SPD/TU/2026/101',
                'tanggal_surat' => '2026-12-02',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $surat->refresh();
        $this->assertSame(S::SELESAI_TERBIT, $surat->status);
        $this->assertSame('ST/KP/2026/101', $surat->nomor_st);
        $this->assertSame('SPD/TU/2026/101', $surat->nomor_spd);
    }

    public function test_pemohon_pic_tu_berhak_penomoran_spd_dan_melihat_surat_menunggu_penomoran_upt_lain(): void
    {
        $pemohonSesdilu = $this->createUserWithUpt('pemohon', 'UPT Sesdilu');
        $picTu = $this->createUserWithUpt('pemohon', 'TU');

        $this->assertTrue(app(RbacService::class)->hasPermission($picTu, 'surat_tugas.penomoran'));

        $surat = $this->createSuratTugas($pemohonSesdilu, S::MENUNGGU_PENOMORAN_TU, [
            'nomor_st' => 'ST/KP/2026/202',
        ]);

        $this->actingAs($picTu)
            ->get('/surat-tugas')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('suratTugas.data.0.nomor_st', 'ST/KP/2026/202')
            );

        $this->actingAs($picTu)
            ->post("/surat-tugas/{$surat->id}/penomoran", [
                'nomor_spd' => 'SPD/TU/2026/202',
                'tanggal_surat' => '2026-12-02',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $surat->refresh();
        $this->assertSame(S::SELESAI_TERBIT, $surat->status);
        $this->assertSame('ST/KP/2026/202', $surat->nomor_st);
        $this->assertSame('SPD/TU/2026/202', $surat->nomor_spd);
    }

    public function test_pemohon_non_tu_tidak_dapat_melakukan_penomoran_spd(): void
    {
        $pemohonSesdilu = $this->createUserWithUpt('pemohon', 'UPT Sesdilu');

        $this->assertFalse(app(RbacService::class)->hasPermission($pemohonSesdilu, 'surat_tugas.penomoran'));

        $surat = $this->createSuratTugas($pemohonSesdilu, S::MENUNGGU_PENOMORAN_TU, [
            'nomor_st' => 'ST/KP/2026/303',
        ]);

        $this->actingAs($pemohonSesdilu)
            ->post("/surat-tugas/{$surat->id}/penomoran", [
                'nomor_spd' => 'SPD/TU/2026/303',
                'tanggal_surat' => '2026-12-02',
            ])
            ->assertSessionHas('error');

        $surat->refresh();
        $this->assertSame(S::MENUNGGU_PENOMORAN_TU, $surat->status);
        $this->assertNull($surat->nomor_spd);
    }
}
