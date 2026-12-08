<?php

namespace Tests\Feature;

use App\Models\JenisAngkutan;
use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\TingkatBiaya;
use App\Models\UptBidang;
use App\Models\User;
use App\Support\SuratTugasStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class UptPicScopingTest extends TestCase
{
    use RefreshDatabase;

    private function makeUpt(string $kode, string $nama): UptBidang
    {
        return UptBidang::query()->firstOrCreate(
            ['nama' => $nama],
            ['kode' => $kode, 'is_active' => true]
        );
    }

    private function makePegawai(string $nama, string $nip, UptBidang $upt): Pegawai
    {
        return Pegawai::query()->create([
            'nama' => $nama,
            'nip' => $nip,
            'upt_bidang_id' => $upt->id,
            'upt_bidang' => $upt->nama,
            'jabatan' => 'Analis Kebijakan',
            'pangkat' => 'Penata',
            'golongan' => 'III/c',
            'is_active' => true,
        ]);
    }

    private function makeUser(string $role, ?Pegawai $pegawai = null): User
    {
        $user = User::factory()->create([
            'name' => $pegawai?->nama ?? fake()->name(),
            'pegawai_id' => $pegawai?->id,
        ]);
        $user->forceFill(['role' => $role])->save();

        return $user->fresh();
    }

    public function test_pic_upt_sesparlu_and_admin_can_see_pegawai_from_all_upts_on_create(): void
    {
        $uptSesparlu = $this->makeUpt('SESPARLU', 'UPT Sesparlu');
        $uptSesdilu = $this->makeUpt('SESDILU', 'UPT Sesdilu');

        $pegSesparlu1 = $this->makePegawai('PIC Sesparlu', '199001012015011001', $uptSesparlu);
        $pegSesparlu2 = $this->makePegawai('Anggota Sesparlu', '199001012015011002', $uptSesparlu);
        $pegSesdilu1 = $this->makePegawai('PIC Sesdilu', '199001012015011003', $uptSesdilu);
        $pegSesdilu2 = $this->makePegawai('Anggota Sesdilu', '199001012015011004', $uptSesdilu);

        $picSesdilu = $this->makeUser('pemohon', $pegSesdilu1);
        $sesparluUser = $this->makeUser('sespalu', $pegSesparlu1);
        $admin = $this->makeUser('admin');

        $allIds = [$pegSesparlu1->id, $pegSesparlu2->id, $pegSesdilu1->id, $pegSesdilu2->id];

        // PIC Sesdilu dapat melihat seluruh pegawai lintas UPT
        $this->actingAs($picSesdilu)
            ->get(route('surat-tugas.create'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('SuratTugas/Create')
                ->where('isUptRestricted', false)
                ->where('lockedUpt', null)
                ->has('pegawaiList', 4)
                ->where('pegawaiList', fn ($list) => collect($list)->pluck('id')->sort()->values()->all() === $allIds)
            );

        // Sesparlu dapat melihat seluruh pegawai lintas UPT
        $this->actingAs($sesparluUser)
            ->get(route('surat-tugas.create'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('isUptRestricted', false)
                ->where('lockedUpt', null)
                ->has('pegawaiList', 4)
                ->where('pegawaiList', fn ($list) => collect($list)->pluck('id')->sort()->values()->all() === $allIds)
            );

        // Admin melihat seluruh pegawai lintas UPT
        $this->actingAs($admin)
            ->get(route('surat-tugas.create'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('isUptRestricted', false)
                ->where('lockedUpt', null)
                ->has('pegawaiList', 4)
            );
    }

    public function test_pic_upt_can_submit_and_draft_pegawai_from_another_upt(): void
    {
        $uptSesparlu = $this->makeUpt('SESPARLU', 'UPT Sesparlu');
        $uptSesdilu = $this->makeUpt('SESDILU', 'UPT Sesdilu');

        $pegSesparlu = $this->makePegawai('Pegawai Sesparlu', '199101012015011001', $uptSesparlu);
        $pegSesdilu = $this->makePegawai('PIC Sesdilu', '199101012015011002', $uptSesdilu);

        $picSesdilu = $this->makeUser('pemohon', $pegSesdilu);
        $ppk = $this->makeUser('ppk');

        TingkatBiaya::query()->create(['kode' => 'C', 'nama' => 'Tingkat C', 'is_active' => true]);
        JenisAngkutan::query()->create(['kode' => 'DARAT', 'nama' => 'Perjalanan Darat', 'is_active' => true]);

        // Simpan draft dengan pegawai UPT lain diperbolehkan
        $this->actingAs($picSesdilu)
            ->post(route('surat-tugas.draft.store'), [
                'draft_step' => 2,
                'pegawai_ids' => [$pegSesparlu->id],
            ])
            ->assertSessionDoesntHaveErrors('pegawai_ids');

        // Kirim usulan penuh dengan pegawai UPT lain diperbolehkan
        $this->actingAs($picSesdilu)
            ->post(route('surat-tugas.store'), [
                'draft_step' => 2,
                'kategori_perjalanan' => 'DALAM_NEGERI',
                'sumber_asal' => 'INTERNAL',
                'nomor_nota' => 'ND-100/2026',
                'pengirim_nota' => 'Sesdilu',
                'tanggal_nota' => '2026-04-01',
                'perihal_nota' => 'Rapat Koordinasi',
                'ppk_id' => $ppk->id,
                'tingkat_biaya_kode' => 'C',
                'jenis_angkutan_nama' => 'Perjalanan Darat',
                'tempat_berangkat' => 'Jakarta',
                'tempat_tujuan' => 'Bandung',
                'tanggal_berangkat' => '2026-04-10',
                'tanggal_kembali' => '2026-04-12',
                'durasi_hari' => 3,
                'pegawai_ids' => [$pegSesparlu->id],
            ])
            ->assertSessionDoesntHaveErrors('pegawai_ids');
    }

    public function test_pic_upt_rekapitulasi_and_daftar_jaldis_are_locked_to_own_upt(): void
    {
        $uptSesparlu = $this->makeUpt('SESPARLU', 'UPT Sesparlu');
        $uptSesdilu = $this->makeUpt('SESDILU', 'UPT Sesdilu');

        $pegSesparlu = $this->makePegawai('Pegawai Sesparlu', '199201012015011001', $uptSesparlu);
        $pegSesdilu = $this->makePegawai('PIC Sesdilu', '199201012015011002', $uptSesdilu);

        $picSesparlu = $this->makeUser('pemohon', $pegSesparlu);
        $picSesdilu = $this->makeUser('pemohon', $pegSesdilu);

        $stSesparlu = SuratTugas::query()->create([
            'user_id' => $picSesparlu->id,
            'sumber_asal' => 'INTERNAL',
            'pengirim_nota' => 'UPT Sesparlu',
            'nomor_nota' => 'ND-SP/2026',
            'tanggal_nota' => '2026-04-01',
            'perihal_nota' => 'Kegiatan Sesparlu',
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bogor',
            'tanggal_berangkat' => '2026-04-10',
            'tanggal_kembali' => '2026-04-11',
            'durasi_hari' => 2,
            'status' => SuratTugasStatus::SELESAI_TERBIT,
        ]);
        $stSesparlu->pegawaiList()->create([
            'pegawai_id' => $pegSesparlu->id,
            'nama' => $pegSesparlu->nama,
            'nip' => $pegSesparlu->nip,
            'unit_kerja' => 'UPT Sesparlu',
        ]);

        $stSesdilu = SuratTugas::query()->create([
            'user_id' => $picSesdilu->id,
            'sumber_asal' => 'INTERNAL',
            'pengirim_nota' => 'UPT Sesdilu',
            'nomor_nota' => 'ND-SD/2026',
            'tanggal_nota' => '2026-04-01',
            'perihal_nota' => 'Kegiatan Sesdilu',
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bandung',
            'tanggal_berangkat' => '2026-04-10',
            'tanggal_kembali' => '2026-04-11',
            'durasi_hari' => 2,
            'status' => SuratTugasStatus::SELESAI_TERBIT,
        ]);
        $stSesdilu->pegawaiList()->create([
            'pegawai_id' => $pegSesdilu->id,
            'nama' => $pegSesdilu->nama,
            'nip' => $pegSesdilu->nip,
            'unit_kerja' => 'UPT Sesdilu',
        ]);

        // Daftar Jaldis PIC Sesdilu hanya menampilkan surat UPT Sesdilu
        $this->actingAs($picSesdilu)
            ->get(route('surat-tugas.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->has('suratTugas.data', 1)
                ->where('suratTugas.data.0.id', $stSesdilu->id)
            );

        // Rekapitulasi PIC Sesdilu terkunci ke UPT Sesdilu (meski coba filter unit=UPT Sesparlu)
        $this->actingAs($picSesdilu)
            ->get(route('rekapitulasi.index', ['unit' => 'UPT Sesparlu']))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('canFilterUnit', false)
                ->where('lockedUnit', 'UPT Sesdilu')
                ->has('rows.data', 1)
                ->where('rows.data.0.id', $stSesdilu->id)
            );

        // Rekap Jaldis Pegawai PIC Sesdilu terkunci ke UPT Sesdilu
        $this->actingAs($picSesdilu)
            ->get(route('rekapitulasi-pegawai.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->where('canFilterUnit', false)
                ->where('lockedUnit', 'UPT Sesdilu')
                ->has('rows', 1)
                ->where('rows.0.nama', 'PIC Sesdilu')
            );
    }
}
