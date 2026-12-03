<?php

namespace Tests\Feature;

use App\Models\Pegawai;
use App\Models\SuratTugas;
use App\Models\SuratTugasPegawai;
use App\Models\UptBidang;
use App\Models\User;
use App\Services\Admin\RbacService;
use App\Services\UptScopeService;
use App\Support\SuratTugasStatus;
use Database\Seeders\PicUptSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PicUptFunctionalAccountTest extends TestCase
{
    use RefreshDatabase;

    private function createAdmin(): User
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        return $admin;
    }

    public function test_admin_dapat_membuat_akun_pic_per_upt_tanpa_pegawai_dan_dibatasi_maksimal_satu_per_upt(): void
    {
        $admin = $this->createAdmin();
        UptBidang::query()->firstOrCreate(['nama' => 'TU'], ['kode' => 'TU', 'is_active' => true]);

        $this->actingAs($admin)
            ->post('/admin/users', [
                'role' => 'pemohon',
                'upt_bidang' => 'TU',
                'email' => 'pic.tu.baru@pusdiklat.kemlu.go.id',
                'password' => 'password123',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $pic = User::where('email', 'pic.tu.baru@pusdiklat.kemlu.go.id')->firstOrFail();
        $this->assertSame('PIC TU', $pic->name);
        $this->assertNull($pic->pegawai_id);
        $this->assertSame('TU', $pic->upt_bidang);
        $this->assertSame('TU', app(UptScopeService::class)->resolveUserUpt($pic)['nama']);
        $this->assertTrue(app(RbacService::class)->hasPermission($pic, 'surat_tugas.penomoran'));

        // Percobaan membuat PIC kedua untuk UPT yang sama harus ditolak
        $this->actingAs($admin)
            ->post('/admin/users', [
                'role' => 'pemohon',
                'upt_bidang' => 'TU',
                'email' => 'pic.tu.kedua@pusdiklat.kemlu.go.id',
                'password' => 'password123',
            ])
            ->assertSessionHasErrors('upt_bidang');
    }

    public function test_role_non_pemohon_tetap_wajib_terhubung_ke_pegawai(): void
    {
        $admin = $this->createAdmin();
        $pegawai = Pegawai::create([
            'nama' => 'Budi Santoso',
            'nip' => '199001012015031001',
            'pangkat' => 'Penata',
            'golongan' => 'III/c',
            'jabatan' => 'Analis',
            'upt_bidang' => 'UPT Sesparlu',
            'is_active' => true,
        ]);

        // Tanpa pegawai_id -> ditolak
        $this->actingAs($admin)
            ->post('/admin/users', [
                'role' => 'kapus',
                'email' => 'kapus.test@pusdiklat.kemlu.go.id',
                'password' => 'password123',
            ])
            ->assertSessionHasErrors('pegawai_id');

        // Dengan pegawai_id -> berhasil & nama mengikuti pegawai
        $this->actingAs($admin)
            ->post('/admin/users', [
                'role' => 'kapus',
                'pegawai_id' => $pegawai->id,
                'email' => 'kapus.test@pusdiklat.kemlu.go.id',
                'password' => 'password123',
            ])
            ->assertRedirect()
            ->assertSessionHasNoErrors();

        $kapus = User::where('email', 'kapus.test@pusdiklat.kemlu.go.id')->firstOrFail();
        $this->assertSame('Budi Santoso', $kapus->name);
        $this->assertSame($pegawai->id, $kapus->pegawai_id);
        $this->assertNull($kapus->upt_bidang);
    }

    public function test_pic_upt_seeder_membuat_tepat_satu_pic_per_upt_aktif_tanpa_pegawai(): void
    {
        UptBidang::query()->firstOrCreate(['nama' => 'TU'], ['kode' => 'TU', 'is_active' => true]);
        UptBidang::query()->firstOrCreate(['nama' => 'UPT Sesdilu'], ['kode' => 'SESDILU', 'is_active' => true]);

        $this->seed(PicUptSeeder::class);
        $this->seed(PicUptSeeder::class); // idempotent

        $activeUptCount = UptBidang::where('is_active', true)->count();
        $pics = User::where('role', 'pemohon')->whereNotNull('upt_bidang')->get();

        $this->assertCount($activeUptCount, $pics);
        foreach ($pics as $pic) {
            $this->assertNull($pic->pegawai_id);
            $this->assertSame('PIC '.$pic->upt_bidang, $pic->name);
        }
    }

    public function test_dashboard_pic_langsung_menampilkan_seluruh_surat_upt_tanpa_usulan_saya(): void
    {
        $admin = $this->createAdmin();
        UptBidang::query()->firstOrCreate(['nama' => 'TU'], ['kode' => 'TU', 'is_active' => true]);
        UptBidang::query()->firstOrCreate(['nama' => 'UPT Sesdilu'], ['kode' => 'SESDILU', 'is_active' => true]);

        $picTu = User::factory()->create(['pegawai_id' => null, 'upt_bidang' => 'TU', 'name' => 'PIC TU']);
        $picTu->forceFill(['role' => 'pemohon'])->save();

        $pegTu = Pegawai::create([
            'nama' => 'Pegawai TU',
            'nip' => '199101012015031001',
            'pangkat' => 'Penata',
            'golongan' => 'III/c',
            'jabatan' => 'Staf TU',
            'upt_bidang' => 'TU',
            'is_active' => true,
        ]);

        $pegSesdilu = Pegawai::create([
            'nama' => 'Pegawai Sesdilu',
            'nip' => '199201012015031002',
            'pangkat' => 'Penata',
            'golongan' => 'III/c',
            'jabatan' => 'Staf Sesdilu',
            'upt_bidang' => 'UPT Sesdilu',
            'is_active' => true,
        ]);

        // Surat TU dibuat oleh admin (bukan oleh PIC TU sendiri) -> harus tetap muncul di Dashboard PIC TU
        $stTu = SuratTugas::create([
            'user_id' => $admin->id,
            'status' => SuratTugasStatus::SELESAI_TERBIT,
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'sumber_nota' => 'Pihak Internal',
            'nomor_nota' => 'NOTA/TU/01',
            'tanggal_nota' => '2026-12-01',
            'pengirim_nota' => 'TU',
            'perihal_nota' => 'Kegiatan TU',
            'tujuan_kegiatan' => 'Koordinasi',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bandung',
            'tanggal_berangkat' => '2026-12-10',
            'tanggal_kembali' => '2026-12-11',
            'durasi_hari' => 2,
        ]);
        SuratTugasPegawai::create([
            'surat_tugas_id' => $stTu->id,
            'pegawai_id' => $pegTu->id,
            'nama' => $pegTu->nama,
            'nip' => $pegTu->nip,
            'pangkat' => $pegTu->pangkat,
            'golongan' => $pegTu->golongan,
            'jabatan' => $pegTu->jabatan,
            'unit_kerja' => 'TU',
            'urutan' => 1,
        ]);

        // Surat Sesdilu -> tidak boleh masuk ke statistik Dashboard PIC TU
        $stSesdilu = SuratTugas::create([
            'user_id' => $admin->id,
            'status' => SuratTugasStatus::SELESAI_TERBIT,
            'kategori_perjalanan' => 'LUAR_NEGERI',
            'sumber_nota' => 'Pihak Internal',
            'nomor_nota' => 'NOTA/SESDILU/01',
            'tanggal_nota' => '2026-12-01',
            'pengirim_nota' => 'Sesdilu',
            'perihal_nota' => 'Kegiatan Sesdilu',
            'tujuan_kegiatan' => 'Koordinasi',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Singapura',
            'tanggal_berangkat' => '2026-12-10',
            'tanggal_kembali' => '2026-12-11',
            'durasi_hari' => 2,
        ]);
        SuratTugasPegawai::create([
            'surat_tugas_id' => $stSesdilu->id,
            'pegawai_id' => $pegSesdilu->id,
            'nama' => $pegSesdilu->nama,
            'nip' => $pegSesdilu->nip,
            'pangkat' => $pegSesdilu->pangkat,
            'golongan' => $pegSesdilu->golongan,
            'jabatan' => $pegSesdilu->jabatan,
            'unit_kerja' => 'UPT Sesdilu',
            'urutan' => 1,
        ]);

        $this->actingAs($picTu)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('isUptScoped', true)
                ->where('uptScopeName', 'TU')
                ->where('scopeStats', null)
                ->where('totalSurat', 1)
            );

        // Admin tanpa filter -> melihat seluruh UPT (2 surat)
        $this->actingAs($admin)
            ->get('/dashboard')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('isUptScoped', false)
                ->where('selectedUpt', null)
                ->where('totalSurat', 2)
            );

        // Admin dengan filter ?upt=TU -> hanya menghitung surat milik TU (1 surat)
        $this->actingAs($admin)
            ->get('/dashboard?upt=TU')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('isUptScoped', false)
                ->where('selectedUpt', 'TU')
                ->where('totalSurat', 1)
            );

        // Role non-admin (mis. kapus di UPT Sesdilu) TANPA izin RBAC dashboard.filter_upt -> terkunci ke UPT sendiri
        $kapus = User::factory()->create(['pegawai_id' => $pegSesdilu->id]);
        $kapus->forceFill(['role' => 'kapus'])->save();

        $this->actingAs($kapus)
            ->get('/dashboard?upt=TU')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('isUptScoped', true)
                ->where('uptScopeName', 'UPT Sesdilu')
                ->where('uptOptions', [])
                ->where('totalSurat', 1)
            );

        // Setelah diberi izin RBAC dashboard.filter_upt -> dapat memilih filter lintas UPT
        app(RbacService::class)->updateUserPermissions($kapus, ['dashboard.filter_upt']);

        $this->actingAs($kapus)
            ->get('/dashboard?upt=TU')
            ->assertOk()
            ->assertInertia(fn ($page) => $page
                ->where('isUptScoped', false)
                ->where('selectedUpt', 'TU')
                ->where('totalSurat', 1)
            );
    }
}
