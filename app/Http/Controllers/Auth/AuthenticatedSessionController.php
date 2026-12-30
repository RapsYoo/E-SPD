<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Schema;
use Inertia\Inertia;
use Inertia\Response;

class AuthenticatedSessionController extends Controller
{
    /**
     * Display the login view.
     */
    public function create(): Response
    {
        return Inertia::render('Auth/Login', [
            'canResetPassword' => Route::has('password.request'),
            'status' => session('status'),
        ]);
    }

    /**
     * Handle an incoming authentication request.
     * Mencatat session ID aktif terbaru agar sesi di perangkat sebelumnya otomatis keluar.
     */
    public function store(LoginRequest $request): RedirectResponse
    {
        $request->authenticate();

        $request->session()->regenerate();

        $user = $request->user();
        $currentSessionId = $request->session()->getId();

        if ($user) {
            if (Schema::hasColumn('users', 'active_session_id')) {
                $sessionColumns = [
                    'active_session_id' => $currentSessionId,
                    'remember_token' => null,
                ];
                if (Schema::hasColumn('users', 'active_session_last_activity')) {
                    $sessionColumns['active_session_last_activity'] = now()->timestamp;
                }
                $user->forceFill($sessionColumns)->saveQuietly();
            }

            if (config('session.driver') === 'database') {
                $sessionTable = (string) config('session.table', 'sessions');
                if (Schema::hasTable($sessionTable)) {
                    DB::table($sessionTable)
                        ->where('user_id', $user->getKey())
                        ->where('id', '!=', $currentSessionId)
                        ->delete();
                }
            }
        }

        $request->session()->put('last_activity_at', now()->timestamp);

        return redirect()->to(route('dashboard', absolute: false));
    }

    /**
     * Destroy an authenticated session.
     */
    public function destroy(Request $request): RedirectResponse
    {
        $user = $request->user();
        $currentSessionId = $request->session()->getId();

        if ($user && Schema::hasColumn('users', 'active_session_id') && $user->active_session_id === $currentSessionId) {
            $clearColumns = ['active_session_id' => null];
            if (Schema::hasColumn('users', 'active_session_last_activity')) {
                $clearColumns['active_session_last_activity'] = null;
            }
            $user->forceFill($clearColumns)->saveQuietly();
        }

        Auth::guard('web')->logout();

        $request->session()->invalidate();

        $request->session()->regenerateToken();

        return redirect('/');
    }
}
