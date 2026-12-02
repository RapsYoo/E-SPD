<?php

namespace Tests\Feature;

use App\Models\SuratTugas;
use App\Models\User;
use App\Services\SuratTugas\SubmissionService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SuratTugasP1Test extends TestCase
{
    use RefreshDatabase;

    private function makeUser(string $role): User
    {
        $user = User::factory()->create();
        $user->forceFill(['role' => $role])->save();

        return $user->fresh();
    }

    private function makeSurat(User $owner, array $overrides = []): SuratTugas
    {
        return SuratTugas::create(array_merge([
            'user_id' => $owner->id,
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'sumber_asal' => 'EKSTERNAL',
            'nomor_nota' => 'NOTA/'.uniqid(),
            'pengirim_nota' => 'Sespalu',
            'tanggal_nota' => now()->toDateString(),
            'perihal_nota' => 'Testing P1',
            'status' => 'MENUNGGU_DISPOSISI_KAPUS',
        ], $overrides));
    }

    public function test_disposisi_mencatat_audit_log(): void
    {
        $pemohon = $this->makeUser('pemohon');
        $kapus = $this->makeUser('kapus');
        $surat = $this->makeSurat($pemohon);

        $this->actingAs($kapus)
            ->post(route('surat-tugas.disposisi', $surat->id), [
                'kapus_decision' => 'YA',
                'nomor_st' => 'ST/P1/2026/001',
                'catatan_kapus' => 'Setuju',
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('surat_tugas', [
            'id' => $surat->id,
            'status' => 'MENUNGGU_PENOMORAN_TU',
        ]);
        $this->assertDatabaseHas('surat_tugas_logs', [
            'surat_tugas_id' => $surat->id,
            'aksi' => 'DISPOSISI_YA',
            'dari_status' => 'MENUNGGU_DISPOSISI_KAPUS',
            'ke_status' => 'MENUNGGU_PENOMORAN_TU',
        ]);
    }

    public function test_nota_dan_draft_st_spd_dikirim_sebelum_menunggu_disposisi_kapus(): void
    {
        $sespalu = $this->makeUser('sespalu');
        $ppk = $this->makeUser('ppk');

        $submission = app(SubmissionService::class);
        $note = [
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'sumber_asal' => 'EKSTERNAL',
            'nomor_nota' => 'NOTA/'.uniqid(),
            'pengirim_nota' => 'Sespalu',
            'tanggal_nota' => now()->toDateString(),
            'perihal_nota' => 'Testing urutan disposisi',
        ];

        $surat = $submission->submitNote($note, null, null, $sespalu);

        $this->assertSame('DRAFT', $surat->status);
        $this->assertSame(2, $surat->draft_step);

        $surat = $submission->submitFull($note + [
            'ppk_id' => $ppk->id,
            'tingkat_biaya_kode' => 'C',
            'jenis_angkutan_nama' => 'Perjalanan Darat',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bandung',
            'negara_tujuan' => null,
            'no_setneg' => null,
            'tanggal_berangkat' => now()->toDateString(),
            'tanggal_kembali' => now()->addDay()->toDateString(),
            'durasi_hari' => 2,
            'pegawai_ids' => [],
        ], null, null, $sespalu, $surat);

        $this->assertSame('MENUNGGU_DISPOSISI_KAPUS', $surat->status);
        $this->assertDatabaseHas('surat_tugas_logs', [
            'surat_tugas_id' => $surat->id,
            'aksi' => 'KIRIM_KE_KAPUS',
            'ke_status' => 'MENUNGGU_DISPOSISI_KAPUS',
        ]);
    }

    public function test_penomoran_tu_mencatat_log_dan_terbit(): void
    {
        $pemohon = $this->makeUser('pemohon');
        $tu = $this->makeUser('tu');
        $surat = $this->makeSurat($pemohon, ['status' => 'MENUNGGU_PENOMORAN_TU']);

        $this->actingAs($tu)
            ->post(route('surat-tugas.penomoran', $surat->id), [
                'nomor_st' => 'ST/001/'.uniqid(),
                'nomor_spd' => 'SPD/001/'.uniqid(),
                'tanggal_surat' => now()->toDateString(),
            ])
            ->assertRedirect();

        $this->assertDatabaseHas('surat_tugas', [
            'id' => $surat->id,
            'status' => 'SELESAI_TERBIT',
        ]);
        $this->assertDatabaseHas('surat_tugas_logs', [
            'surat_tugas_id' => $surat->id,
            'aksi' => 'PENOMORAN',
            'ke_status' => 'SELESAI_TERBIT',
        ]);
    }

    public function test_ttd_ppk_mencatat_audit(): void
    {
        $pemohon = $this->makeUser('pemohon');
        $ppk = $this->makeUser('ppk');
        $surat = $this->makeSurat($pemohon, ['status' => 'SELESAI_TERBIT']);

        $this->actingAs($ppk)
            ->post(route('surat-tugas.sign-ppk', $surat->id), [
                'is_ppk_signed' => true,
            ])
            ->assertRedirect();

        $this->assertTrue($surat->fresh()->is_ppk_signed);
        $this->assertDatabaseHas('surat_tugas_logs', [
            'surat_tugas_id' => $surat->id,
            'aksi' => 'TTD_PPK',
        ]);
    }

    public function test_destroy_soft_delete_bukan_hapus_permanen(): void
    {
        $pemohon = $this->makeUser('pemohon');
        $admin = $this->makeUser('admin');
        $surat = $this->makeSurat($pemohon);

        $this->actingAs($admin)
            ->delete(route('surat-tugas.destroy', $surat->id))
            ->assertRedirect(route('surat-tugas.index'));

        // Masih ada di DB dengan deleted_at (soft-delete).
        $this->assertSoftDeleted('surat_tugas', ['id' => $surat->id]);
        $this->assertDatabaseHas('surat_tugas_logs', [
            'surat_tugas_id' => $surat->id,
            'aksi' => 'HAPUS',
        ]);
        // Index default tidak menampilkan yang terarsip.
        $this->assertNull(SuratTugas::find($surat->id));
        $this->assertNotNull(SuratTugas::withTrashed()->find($surat->id));
    }

    public function test_cetak_akses_luas_owner_dan_kapus(): void
    {
        $pemohon = $this->makeUser('pemohon');
        $kapus = $this->makeUser('kapus');
        $surat = $this->makeSurat($pemohon, ['status' => 'MENUNGGU_PENOMORAN_TU']);

        // Owner (pemohon) boleh cetak setelah disetujui Kapus.
        $this->actingAs($pemohon)
            ->get(route('surat-tugas.cetak', $surat->id))
            ->assertOk();

        // Kapus boleh cetak juga.
        $this->actingAs($kapus)
            ->get(route('surat-tugas.cetak', $surat->id))
            ->assertOk();

        $this->assertDatabaseHas('surat_tugas_logs', [
            'surat_tugas_id' => $surat->id,
            'aksi' => 'CETAK',
        ]);
        // Saat status SELESAI_TERBIT, semua user terkait (termasuk sespalu/pemohon lain yang bukan pembuat awal) dapat melihat & mencetak surat.
        $admin = $this->makeUser('admin');
        $sespalu = $this->makeUser('sespalu');
        $ppk = $this->makeUser('ppk');
        $tu = $this->makeUser('tu');
        $suratTerbit = $this->makeSurat($admin, ['status' => 'SELESAI_TERBIT']);

        foreach ([$admin, $sespalu, $pemohon, $kapus, $ppk, $tu] as $actor) {
            $this->actingAs($actor)
                ->get(route('surat-tugas.cetak', $suratTerbit->id))
                ->assertOk();
        }
    }

    public function test_cetak_ditolak_sebelum_disetujui_kapus(): void
    {
        $pemohon = $this->makeUser('pemohon');
        $surat = $this->makeSurat($pemohon, ['status' => 'MENUNGGU_DISPOSISI_KAPUS']);

        $this->actingAs($pemohon)
            ->get(route('surat-tugas.cetak', $surat->id))
            ->assertRedirect(route('surat-tugas.show', $surat->id));
    }
}
