<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Schema;
use Symfony\Component\HttpFoundation\Response;

/**
 * Menjaga keamanan sesi:
 * 1. Satu akun hanya aktif di satu perangkat (login baru otomatis mengeluarkan perangkat lama).
 * 2. Otomatis logout jika tidak ada aktivitas selama 24 jam (86.400 detik).
 */
class EnsureSingleDeviceSession
{
    public const IDLE_TIMEOUT_SECONDS = 86400; // 24 jam

    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();
        if (! $user || $request->routeIs('logout')) {
            return $next($request);
        }

        $session = $request->session();
        $now = now()->timestamp;

        // 1. Cek batas tidak aktif 24 jam
        $lastActivity = $session->get('last_activity_at');
        if ($lastActivity !== null && ($now - (int) $lastActivity) > self::IDLE_TIMEOUT_SECONDS) {
            if ($user->active_session_id === $session->getId()) {
                $clearColumns = ['active_session_id' => null];
                if (Schema::hasColumn('users', 'active_session_last_activity')) {
                    $clearColumns['active_session_last_activity'] = null;
                }
                $user->forceFill($clearColumns)->saveQuietly();
            }

            return $this->forceLogout(
                $request,
                'Sesi Anda telah berakhir karena tidak ada aktivitas selama 24 jam. Silakan masuk kembali.'
            );
        }

        // 2. Cek apakah akun ini sudah login di perangkat lain
        if (! empty($user->active_session_id) && $user->active_session_id !== $session->getId()) {
            return $this->forceLogout(
                $request,
                'Sesi Anda berakhir karena akun ini baru saja masuk di perangkat lain.'
            );
        }

        // Perbarui stempel waktu aktivitas terakhir
        $session->put('last_activity_at', $now);
        if (
            Schema::hasColumn('users', 'active_session_last_activity')
            && $user->active_session_id === $session->getId()
            && ($user->active_session_last_activity === null || ($now - (int) $user->active_session_last_activity) >= 60)
        ) {
            $user->forceFill(['active_session_last_activity' => $now])->saveQuietly();
        }

        return $next($request);
    }

    private function forceLogout(Request $request, string $message): Response
    {
        Auth::guard('web')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        if ($request->expectsJson() && ! $request->header('X-Inertia')) {
            return response()->json(['message' => $message], 401);
        }

        return redirect()->route('login')->with('status', $message);
    }
}
