<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get('/login');

        $response->assertStatus(200);
    }

    public function test_users_can_authenticate_using_the_login_screen(): void
    {
        $user = User::factory()->create();

        $response = $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_admin_redirects_to_dashboard_after_login(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        $response = $this->post('/login', [
            'email' => $admin->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_users_can_not_authenticate_with_invalid_password(): void
    {
        $user = User::factory()->create();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'wrong-password',
        ]);

        $this->assertGuest();
    }

    public function test_users_can_logout(): void
    {
        $user = User::factory()->create();

        $response = $this->actingAs($user)->post('/logout');

        $this->assertGuest();
        $response->assertRedirect('/');
    }

    public function test_pic_account_cannot_login_when_active_session_exists_on_another_device(): void
    {
        $pic = User::factory()->create();
        $pic->forceFill([
            'role' => 'pemohon',
            'active_session_id' => 'device-1-active-session',
            'active_session_last_activity' => now()->timestamp,
        ])->save();

        $response = $this->post('/login', [
            'email' => $pic->email,
            'password' => 'password',
        ]);

        $this->assertGuest();
        $response->assertSessionHasErrors('email');
        $this->assertSame('device-1-active-session', $pic->fresh()->active_session_id);
    }

    public function test_pic_account_can_login_after_previous_session_expires(): void
    {
        $pic = User::factory()->create();
        $pic->forceFill([
            'role' => 'pemohon',
            'active_session_id' => 'device-1-expired-session',
            'active_session_last_activity' => now()->subHours(25)->timestamp,
        ])->save();

        $response = $this->post('/login', [
            'email' => $pic->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($pic);
        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertNotSame('device-1-expired-session', $pic->fresh()->active_session_id);
    }

    public function test_pic_account_can_login_after_previous_user_logs_out(): void
    {
        $pic = User::factory()->create();
        $pic->forceFill([
            'role' => 'pemohon',
            'active_session_id' => null,
            'active_session_last_activity' => null,
        ])->save();

        $response = $this->post('/login', [
            'email' => $pic->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($pic);
        $response->assertRedirect(route('dashboard', absolute: false));
    }

    public function test_non_pic_account_can_still_take_over_active_session(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill([
            'role' => 'admin',
            'active_session_id' => 'device-1-admin-session',
            'active_session_last_activity' => now()->timestamp,
        ])->save();

        $response = $this->post('/login', [
            'email' => $admin->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($admin);
        $response->assertRedirect(route('dashboard', absolute: false));
        $this->assertNotSame('device-1-admin-session', $admin->fresh()->active_session_id);
    }

    public function test_admin_can_reset_pic_active_session_so_another_user_can_login(): void
    {
        $admin = User::factory()->create();
        $admin->forceFill(['role' => 'admin'])->save();

        $pic = User::factory()->create();
        $pic->forceFill([
            'role' => 'pemohon',
            'active_session_id' => 'device-1-stuck-session',
            'active_session_last_activity' => now()->timestamp,
        ])->save();

        $resetResponse = $this->actingAs($admin)->post(route('admin.users.reset-session', $pic));
        $resetResponse->assertRedirect();
        $resetResponse->assertSessionHas('success');

        $this->assertNull($pic->fresh()->active_session_id);
        $this->assertNull($pic->fresh()->active_session_last_activity);

        // Logout admin, lalu user lain login sebagai PIC berhasil
        $this->post('/logout');

        $loginResponse = $this->post('/login', [
            'email' => $pic->email,
            'password' => 'password',
        ]);

        $this->assertAuthenticatedAs($pic);
        $loginResponse->assertRedirect(route('dashboard', absolute: false));
    }
}
