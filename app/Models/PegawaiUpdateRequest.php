<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PegawaiUpdateRequest extends Model
{
    use HasFactory;

    public const STATUS_PENDING = 'PENDING';

    public const STATUS_APPROVED = 'APPROVED';

    public const STATUS_REJECTED = 'REJECTED';

    /**
     * Label manusiawi untuk tiap field yang dapat diajukan perubahannya.
     *
     * @var array<string, string>
     */
    public const FIELD_LABELS = [
        'name' => 'Nama Lengkap',
        'email' => 'Email Login',
        'nip' => 'NIP',
        'upt_bidang' => 'UPT / Bidang Kerja',
        'status_kepegawaian' => 'Status Kepegawaian',
        'jabatan' => 'Jabatan Utama',
        'pangkat' => 'Pangkat',
        'golongan' => 'Golongan',
        'jenis_kelamin' => 'Jenis Kelamin',
        'agama' => 'Agama',
        'bank' => 'Nama Bank',
        'no_rekening' => 'Nomor Rekening',
        'nama_rekening' => 'Nama Pemilik Rekening',
        'keterangan' => 'Catatan / Keterangan',
        'foto' => 'Foto Profil',
    ];

    protected $table = 'pegawai_update_requests';

    protected $fillable = [
        'user_id',
        'pegawai_id',
        'status',
        'payload',
        'old_data',
        'reviewed_by',
        'reviewed_at',
        'review_note',
    ];

    /**
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'payload' => 'array',
            'old_data' => 'array',
            'reviewed_at' => 'datetime',
        ];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function pegawai(): BelongsTo
    {
        return $this->belongsTo(Pegawai::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    /**
     * Daftar perubahan field (Lama -> Baru) untuk ditampilkan pada UI Admin dan User.
     *
     * @return array<int, array{field: string, label: string, old: string, new: string, is_sensitive: bool}>
     */
    public function diffSummary(): array
    {
        $payload = is_array($this->payload) ? $this->payload : [];
        $old = is_array($this->old_data) ? $this->old_data : [];
        $changes = [];

        foreach (self::FIELD_LABELS as $key => $label) {
            if ($key === 'foto') {
                if (! empty($payload['foto'])) {
                    $changes[] = [
                        'field' => 'foto',
                        'label' => $label,
                        'old' => ! empty($old['foto']) ? 'Foto sebelumnya' : 'Belum ada',
                        'new' => 'Foto baru diunggah',
                        'is_sensitive' => false,
                    ];
                } elseif (! empty($payload['hapus_foto']) && ! empty($old['foto'])) {
                    $changes[] = [
                        'field' => 'foto',
                        'label' => $label,
                        'old' => 'Ada foto',
                        'new' => 'Dihapus',
                        'is_sensitive' => false,
                    ];
                }

                continue;
            }

            if (! array_key_exists($key, $payload)) {
                continue;
            }

            $oldVal = trim((string) ($old[$key] ?? ''));
            $newVal = trim((string) ($payload[$key] ?? ''));

            if ($oldVal !== $newVal) {
                $changes[] = [
                    'field' => $key,
                    'label' => $label,
                    'old' => $oldVal !== '' ? $oldVal : '-',
                    'new' => $newVal !== '' ? $newVal : '-',
                    'is_sensitive' => in_array($key, ['upt_bidang', 'nip', 'email'], true),
                ];
            }
        }

        return $changes;
    }
}
