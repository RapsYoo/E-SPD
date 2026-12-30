<?php

namespace App\Models;

use App\Http\Middleware\EnsureSingleDeviceSession;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Laravel\Sanctum\HasApiTokens;

#[Fillable(['name', 'email', 'password', 'pegawai_id', 'upt_bidang'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    /**
     * Data pegawai yang menjadi pemilik akun ini.
     */
    public function pegawai(): BelongsTo
    {
        return $this->belongsTo(Pegawai::class);
    }

    /**
     * Hak akses modul tambahan khusus akun ini (di luar hak akses role).
     */
    public function extraPermissions(): HasMany
    {
        return $this->hasMany(UserPermission::class);
    }

    /**
     * Check if the user is an admin.
     */
    public function isAdmin(): bool
    {
        return $this->role === 'admin';
    }

    /**
     * Check if the user is a PIC UPT / Pemohon account.
     */
    public function isPicAccount(): bool
    {
        return $this->role === 'pemohon';
    }

    /**
     * Determine whether this account currently has an active, non-expired session on another device.
     */
    public function hasActiveSessionOnOtherDevice(string $currentSessionId): bool
    {
        if (! Schema::hasColumn('users', 'active_session_id')) {
            return false;
        }

        if (empty($this->active_session_id) || $this->active_session_id === $currentSessionId) {
            return false;
        }

        $timeoutSeconds = min(
            EnsureSingleDeviceSession::IDLE_TIMEOUT_SECONDS,
            max(60, (int) config('session.lifetime', 1440) * 60)
        );
        $now = now()->timestamp;

        if (config('session.driver') === 'database') {
            $sessionTable = (string) config('session.table', 'sessions');
            if (Schema::hasTable($sessionTable)) {
                $sessionRow = DB::table($sessionTable)
                    ->where('id', $this->active_session_id)
                    ->first();

                if (! $sessionRow) {
                    return false;
                }

                if (($now - (int) $sessionRow->last_activity) > $timeoutSeconds) {
                    DB::table($sessionTable)->where('id', $this->active_session_id)->delete();

                    return false;
                }

                return true;
            }
        }

        if (Schema::hasColumn('users', 'active_session_last_activity') && $this->active_session_last_activity !== null) {
            return ($now - (int) $this->active_session_last_activity) <= $timeoutSeconds;
        }

        return true;
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }
}
