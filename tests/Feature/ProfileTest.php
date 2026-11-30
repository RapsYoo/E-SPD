<?php

namespace Tests\Feature;

use App\Models\Pegawai;
use App\Models\PegawaiUpdateRequest;
use App\Models\UptBidang;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    private function makeUser(string $role, ?Pegawai $pegawai = null): User
    {
        $user = User::factory()->create([
            'name' => $pegawai?->nama ?? fake()->name(),
            'pegawai_id' => $pegawai?->id,
        ]);
        $user->forceFill(['role' => $role])->save();

        return $user->fresh();
    }

    public function test_profile_page_is_displayed(): void
    {
        $user = $this->makeUser('pemohon');

        $response = $this
            ->actingAs($user)
            ->get('/profile');

        $response->assertOk();
    }

    public function test_admin_profile_information_is_updated_immediately(): void
    {
        $admin = $this->makeUser('admin');

        $response = $this
            ->actingAs($admin)
            ->patch('/profile', [
                'name' => 'Admin Updated',
                'email' => 'admin.updated@example.com',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/profile');

        $admin->refresh();

        $this->assertSame('Admin Updated', $admin->name);
        $this->assertSame('admin.updated@example.com', $admin->email);
        $this->assertNull($admin->email_verified_at);
    }

    public function test_non_admin_profile_and_upt_update_requires_admin_approval(): void
    {
        $uptApel = UptBidang::query()->firstOrCreate(['nama' => 'APEL'], ['kode' => 'APEL', 'is_active' => true]);
        $uptSesdilu = UptBidang::query()->firstOrCreate(['nama' => 'UPT Sesdilu'], ['kode' => 'SESDILU', 'is_active' => true]);

        $pegawai = Pegawai::query()->create([
            'nama' => 'PIC Apel',
            'nip' => '198107022009011002',
            'upt_bidang_id' => $uptApel->id,
            'upt_bidang' => $uptApel->nama,
            'is_active' => true,
        ]);

        $pic = $this->makeUser('pemohon', $pegawai);
        $admin = $this->makeUser('admin');

        // PIC mencoba mengubah UPT-nya sendiri dari APEL ke UPT Sesdilu
        $this->actingAs($pic)
            ->patch('/profile', [
                'name' => 'PIC Apel',
                'email' => $pic->email,
                'upt_bidang_id' => $uptSesdilu->id,
            ])
            ->assertSessionHasNoErrors()
            ->assertRedirect('/profile');

        // Data asli BELUM berubah (tidak bisa spionase UPT lain)
        $pegawai->refresh();
        $this->assertSame($uptApel->id, $pegawai->upt_bidang_id);
        $this->assertSame('APEL', $pegawai->upt_bidang);

        $updateReq = PegawaiUpdateRequest::query()->where('user_id', $pic->id)->firstOrFail();
        $this->assertSame(PegawaiUpdateRequest::STATUS_PENDING, $updateReq->status);

        // Jika Admin menolak -> data tetap APEL
        $this->actingAs($admin)
            ->post(route('admin.pegawai.update-requests.reject', $updateReq), [
                'review_note' => 'Perubahan UPT tidak sesuai SK.',
            ])
            ->assertRedirect();

        $updateReq->refresh();
        $pegawai->refresh();
        $this->assertSame(PegawaiUpdateRequest::STATUS_REJECTED, $updateReq->status);
        $this->assertSame($uptApel->id, $pegawai->upt_bidang_id);

        // Pengajuan ulang & Admin menyetujui -> baru diterapkan
        $this->actingAs($pic)
            ->patch('/profile', [
                'name' => 'PIC Apel Baru',
                'email' => $pic->email,
                'upt_bidang_id' => $uptSesdilu->id,
            ])
            ->assertRedirect('/profile');

        $secondReq = PegawaiUpdateRequest::query()
            ->where('user_id', $pic->id)
            ->where('status', PegawaiUpdateRequest::STATUS_PENDING)
            ->firstOrFail();

        $this->actingAs($admin)
            ->post(route('admin.pegawai.update-requests.approve', $secondReq))
            ->assertRedirect();

        $pegawai->refresh();
        $pic->refresh();
        $this->assertSame('PIC Apel Baru', $pegawai->nama);
        $this->assertSame('PIC Apel Baru', $pic->name);
        $this->assertSame($uptSesdilu->id, $pegawai->upt_bidang_id);
        $this->assertSame('UPT Sesdilu', $pegawai->upt_bidang);
    }

    public function test_email_verification_status_is_unchanged_when_the_email_address_is_unchanged(): void
    {
        $admin = $this->makeUser('admin');

        $response = $this
            ->actingAs($admin)
            ->patch('/profile', [
                'name' => 'Admin Same Email',
                'email' => $admin->email,
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/profile');

        $this->assertNotNull($admin->refresh()->email_verified_at);
    }

    public function test_user_can_delete_their_account(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->delete('/profile', [
                'password' => 'password',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/');

        $this->assertGuest();
        $this->assertNull($user->fresh());
    }

    public function test_correct_password_must_be_provided_to_delete_account(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->from('/profile')
            ->delete('/profile', [
                'password' => 'wrong-password',
            ]);

        $response
            ->assertSessionHasErrors('password')
            ->assertRedirect('/profile');

        $this->assertNotNull($user->fresh());
    }
}
