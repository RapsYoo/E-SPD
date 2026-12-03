<?php

namespace Database\Seeders;

use App\Models\UptBidang;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Membuat 1 akun fungsional PIC UPT (role: pemohon) untuk setiap UPT aktif
 * tanpa tautan nama/identitas pegawai (pegawai_id = null).
 */
class PicUptSeeder extends Seeder
{
    public function run(): void
    {
        $upts = UptBidang::query()
            ->where('is_active', true)
            ->orderBy('id')
            ->get();

        foreach ($upts as $upt) {
            $uptNama = trim((string) $upt->nama);
            if ($uptNama === '') {
                continue;
            }

            $slugBase = preg_replace('/^upt\s+/i', '', $uptNama) ?: $uptNama;
            $slug = Str::slug($slugBase, '.');
            if ($slug === '') {
                $slug = 'upt'.$upt->id;
            }

            $email = "pic.{$slug}@pusdiklat.kemlu.go.id";
            $accountName = 'PIC '.$uptNama;

            $existing = User::query()
                ->where('role', 'pemohon')
                ->where('upt_bidang', $uptNama)
                ->first();

            if (! $existing) {
                $existing = User::query()->where('email', $email)->first();
            }

            if ($existing) {
                $existing->fill([
                    'name' => $accountName,
                    'pegawai_id' => null,
                    'upt_bidang' => $uptNama,
                ]);
                $existing->forceFill(['role' => 'pemohon'])->save();

                continue;
            }

            $user = new User([
                'name' => $accountName,
                'email' => $email,
                'password' => 'password',
                'pegawai_id' => null,
                'upt_bidang' => $uptNama,
            ]);
            $user->forceFill([
                'role' => 'pemohon',
                'email_verified_at' => now(),
            ])->save();
        }
    }
}
