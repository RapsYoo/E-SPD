<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureSingleDeviceSession;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class SingleDeviceSessionTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_records_active_session_id_and_logout_clears_it(): void
    {
        $user = User::factory()->create();

        $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ])->assertRedirect('/dashboard');

        $user->refresh();
        $this->assertNotEmpty($user->active_session_id);
        $this->assertSame(session()->getId(), $user->active_session_id);

        // Logout dari sesi aktif yang sama membersihkan active_session_id
        $this->actingAs($user)
            ->withCookie(config('session.cookie'), $user->active_session_id)
            ->post('/logout')
            ->assertRedirect('/');

        $this->assertNull($user->fresh()->active_session_id);
    }

    public function test_previous_device_is_logged_out_when_another_device_logs_in(): void
    {
        $user = User::factory()->create();

        // Perangkat A login
        $this->post('/login', [
            'email' => $user->email,
            'password' => 'password',
        ])->assertRedirect('/dashboard');

        $this->assertAuthenticatedAs($user);

        // Simulasikan Perangkat B login -> active_session_id di DB berubah ke session ID perangkat baru
        $user->forceFill(['active_session_id' => 'device-b-session-id'])->save();

        // Request berikutnya dari Perangkat A langsung dikeluarkan dan diarahkan ke /login
        $this->get('/dashboard')
            ->assertRedirect(route('login'))
            ->assertSessionHas('status', 'Sesi Anda berakhir karena akun ini baru saja masuk di perangkat lain.');

        $this->assertGuest();
    }

    public function test_session_is_logged_out_after_24_hours_of_inactivity(): void
    {
        $user = User::factory()->create();

        $this->actingAs($user)
            ->withSession([
                'last_activity_at' => now()->timestamp - EnsureSingleDeviceSession::IDLE_TIMEOUT_SECONDS - 1,
            ])
            ->get('/dashboard')
            ->assertRedirect(route('login'))
            ->assertSessionHas('status', 'Sesi Anda telah berakhir karena tidak ada aktivitas selama 24 jam. Silakan masuk kembali.');

        $this->assertGuest();
    }

    public function test_active_session_within_24_hours_remains_authenticated(): void
    {
        $user = User::factory()->create();

        // Masih dalam batas 24 jam (misalnya baru idle 23 jam)
        $this->actingAs($user)
            ->withSession([
                'last_activity_at' => now()->timestamp - (23 * 3600),
            ])
            ->get('/dashboard')
            ->assertOk();

        $this->assertAuthenticatedAs($user);
    }
}
