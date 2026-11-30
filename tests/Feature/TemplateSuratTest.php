<?php

namespace Tests\Feature;

use App\Models\SuratTugas;
use App\Models\TemplateSurat;
use App\Models\User;
use App\Services\TemplateSuratService;
use App\Support\SuratTugasStatus;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class TemplateSuratTest extends TestCase
{
    use RefreshDatabase;

    private function makeUser(string $role): User
    {
        $user = User::factory()->create();
        $user->forceFill(['role' => $role])->save();

        return $user->fresh();
    }

    public function test_admin_can_view_template_editor_and_non_admin_is_rejected(): void
    {
        $admin = $this->makeUser('admin');
        $pemohon = $this->makeUser('pemohon');

        $this->actingAs($admin)
            ->get(route('admin.template-surat.index'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Admin/TemplateSurat/Index')
                ->has('types', 7)
                ->where('selectedType', TemplateSuratService::JENIS_SURAT_TUGAS)
            );

        $this->actingAs($pemohon)
            ->get(route('admin.template-surat.index'))
            ->assertRedirect(route('dashboard'));
    }

    public function test_admin_can_save_version_activate_rollback_reset_and_delete(): void
    {
        $admin = $this->makeUser('admin');

        // Simpan v1 dan langsung aktifkan
        $this->actingAs($admin)
            ->post(route('admin.template-surat.store'), [
                'jenis' => TemplateSuratService::JENIS_SURAT_TUGAS,
                'nama' => 'Surat Tugas Format 2026',
                'orientasi' => 'portrait',
                'konten_html' => '<p>Kop Baru {{nomor_st}}</p><p>{{tabel_pegawai}}</p>',
                'catatan' => 'Pembaruan redaksi 2026',
                'activate' => true,
            ])
            ->assertRedirect(route('admin.template-surat.index', ['jenis' => TemplateSuratService::JENIS_SURAT_TUGAS]));

        $v1 = TemplateSurat::query()->where('jenis', TemplateSuratService::JENIS_SURAT_TUGAS)->where('versi', 1)->firstOrFail();
        $this->assertTrue($v1->is_active);
        $this->assertSame('Surat Tugas Format 2026', $v1->nama);

        // Simpan v2 dan langsung aktifkan -> v1 nonaktif, v2 aktif
        $this->actingAs($admin)
            ->post(route('admin.template-surat.store'), [
                'jenis' => TemplateSuratService::JENIS_SURAT_TUGAS,
                'nama' => 'Surat Tugas Revisi 2',
                'orientasi' => 'portrait',
                'konten_html' => '<p>Kop Revisi 2 {{nomor_st}}</p>',
                'activate' => true,
            ])
            ->assertRedirect();

        $v1->refresh();
        $v2 = TemplateSurat::query()->where('jenis', TemplateSuratService::JENIS_SURAT_TUGAS)->where('versi', 2)->firstOrFail();
        $this->assertFalse($v1->is_active);
        $this->assertTrue($v2->is_active);

        // Rollback ke v1
        $this->actingAs($admin)
            ->post(route('admin.template-surat.activate', $v1))
            ->assertRedirect();

        $v1->refresh();
        $v2->refresh();
        $this->assertTrue($v1->is_active);
        $this->assertFalse($v2->is_active);

        // Reset ke bawaan sistem -> semua nonaktif
        $this->actingAs($admin)
            ->post(route('admin.template-surat.reset', TemplateSuratService::JENIS_SURAT_TUGAS))
            ->assertRedirect();

        $v1->refresh();
        $this->assertFalse($v1->is_active);
        $activeMap = app(TemplateSuratService::class)->activeTemplatesMap([TemplateSuratService::JENIS_SURAT_TUGAS]);
        $this->assertNull($activeMap[TemplateSuratService::JENIS_SURAT_TUGAS]);

        // Hapus v2
        $this->actingAs($admin)
            ->delete(route('admin.template-surat.destroy', $v2))
            ->assertRedirect();

        $this->assertDatabaseMissing('template_surats', ['id' => $v2->id]);
    }

    public function test_admin_can_upload_kop_logo_image_and_serve_asset(): void
    {
        Storage::fake('public');
        $admin = $this->makeUser('admin');

        $response = $this->actingAs($admin)
            ->postJson(route('admin.template-surat.upload-image'), [
                'image' => UploadedFile::fake()->image('logo-baru.png', 200, 200),
            ])
            ->assertOk()
            ->assertJsonStructure(['url', 'filename']);

        $filename = $response->json('filename');
        Storage::disk('public')->assertExists('template-assets/'.$filename);

        $this->actingAs($admin)
            ->get(route('template-surat.asset', ['filename' => $filename]))
            ->assertOk();
    }

    public function test_active_templates_are_passed_to_print_pages(): void
    {
        $admin = $this->makeUser('admin');
        $service = app(TemplateSuratService::class);

        $service->saveNewVersion(
            jenis: TemplateSuratService::JENIS_SURAT_TUGAS,
            nama: 'ST Kustom',
            kontenHtml: '<p>ST Kustom {{nomor_st}}</p>',
            catatan: null,
            activate: true,
            creator: $admin,
        );

        $service->saveNewVersion(
            jenis: TemplateSuratService::JENIS_RPD,
            nama: 'RPD Kustom',
            kontenHtml: '<p>RPD Kustom {{nomor_spd}}</p>',
            catatan: null,
            activate: true,
            creator: $admin,
        );

        $suratTugas = SuratTugas::query()->create([
            'user_id' => $admin->id,
            'sumber_asal' => 'INTERNAL',
            'pengirim_nota' => 'Sekretariat',
            'nomor_nota' => 'ND-001/2026',
            'tanggal_nota' => '2026-04-01',
            'perihal_nota' => 'Uji Coba Template',
            'kategori_perjalanan' => 'DALAM_NEGERI',
            'tempat_berangkat' => 'Jakarta',
            'tempat_tujuan' => 'Bandung',
            'tanggal_berangkat' => '2026-04-10',
            'tanggal_kembali' => '2026-04-12',
            'durasi_hari' => 3,
            'nomor_st' => 'ST/001/2026',
            'nomor_spd' => 'SPD/001/2026',
            'tanggal_surat' => '2026-04-05',
            'status' => SuratTugasStatus::SELESAI_TERBIT,
        ]);

        $this->actingAs($admin)
            ->get(route('surat-tugas.show', $suratTugas))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('SuratTugas/Show')
                ->where('activeTemplates.surat_tugas.nama', 'ST Kustom')
                ->where('activeTemplates.rpd.nama', 'RPD Kustom')
                ->where('activeTemplates.spd', null)
            );

        $this->actingAs($admin)
            ->get(route('surat-tugas.cetak', $suratTugas))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('SuratTugas/Print')
                ->where('activeTemplates.surat_tugas.nama', 'ST Kustom')
                ->where('activeTemplates.rpd.nama', 'RPD Kustom')
                ->where('activeTemplates.spd', null)
            );

        $this->actingAs($admin)
            ->get(route('surat-tugas.cetak-rpd', $suratTugas))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('Bendahara/Pembiayaan/CetakRpd')
                ->where('activeTemplate.nama', 'RPD Kustom')
            );
    }
}
