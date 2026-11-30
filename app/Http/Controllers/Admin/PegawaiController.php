<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\PegawaiRequest;
use App\Models\Pegawai;
use App\Models\PegawaiUpdateRequest;
use App\Models\UptBidang;
use App\Support\SearchQuery;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class PegawaiController extends Controller
{
    public function index(Request $request)
    {
        $query = Pegawai::query()->with('upt:id,kode,nama,keterangan');

        if ($request->filled('upt_id')) {
            $uptId = $request->input('upt_id');
            $upt = UptBidang::find($uptId);
            $query->where(function ($q) use ($uptId, $upt) {
                $q->where('upt_bidang_id', $uptId);
                if ($upt) {
                    $q->orWhere('upt_bidang', $upt->nama)
                        ->orWhere('upt_bidang', $upt->kode);
                }
            });
        }

        $pendingUpdates = [];
        if (Schema::hasTable('pegawai_update_requests')) {
            $pendingUpdates = PegawaiUpdateRequest::query()
                ->with(['user:id,name,email,role', 'pegawai:id,nama,nip,upt_bidang'])
                ->where('status', PegawaiUpdateRequest::STATUS_PENDING)
                ->latest('created_at')
                ->get()
                ->map(fn (PegawaiUpdateRequest $req) => [
                    'id' => $req->id,
                    'user_name' => $req->user?->name ?? '-',
                    'user_email' => $req->user?->email ?? '-',
                    'user_role' => $req->user?->role ?? '-',
                    'pegawai_nama' => $req->pegawai?->nama ?? '-',
                    'pegawai_nip' => $req->pegawai?->nip ?? '-',
                    'pegawai_upt' => $req->pegawai?->upt_bidang ?? '-',
                    'created_at' => $req->created_at?->toIso8601String(),
                    'changes' => $req->diffSummary(),
                ])
                ->values()
                ->all();
        }

        return Inertia::render('Admin/Pegawai/Index', [
            'pegawai' => SearchQuery::paginate(
                $query,
                $request->search,
                ['nama', 'nip', 'jabatan', 'upt_bidang', 'status_kepegawaian'],
                'nama'
            ),
            'uptBidangList' => UptBidang::where('is_active', true)
                ->orderBy('nama')
                ->get(['id', 'kode', 'nama', 'keterangan']),
            'filters' => $request->only(['search', 'upt_id']),
            'pendingUpdates' => $pendingUpdates,
        ]);
    }

    public function store(PegawaiRequest $request)
    {
        $data = $request->validated();
        unset($data['hapus_foto']);

        if ($request->hasFile('foto')) {
            $data['foto'] = $request->file('foto')->store('pegawai_foto', 'public');
        }

        Pegawai::create($data);

        return redirect()->back()->with('success', 'Data pegawai berhasil ditambahkan.');
    }

    public function update(PegawaiRequest $request, Pegawai $pegawai)
    {
        $data = $request->validated();
        $hapusFoto = $request->boolean('hapus_foto');
        unset($data['hapus_foto']);

        if ($request->hasFile('foto')) {
            if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
                Storage::disk('public')->delete($pegawai->foto);
            }
            $data['foto'] = $request->file('foto')->store('pegawai_foto', 'public');
        } elseif ($hapusFoto) {
            if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
                Storage::disk('public')->delete($pegawai->foto);
            }
            $data['foto'] = null;
        }

        $pegawai->update($data);

        // Sinkronkan nama akun login bila pegawai ini terhubung ke akun pengguna.
        // Arsip surat yang sudah siap cetak / terbit tetap aman karena menggunakan kolom snapshot.
        if ($pegawai->user && $pegawai->user->name !== $pegawai->nama) {
            $pegawai->user->update(['name' => $pegawai->nama]);
        }

        return redirect()->back()->with('success', 'Data pegawai berhasil diperbarui.');
    }

    public function destroy(Pegawai $pegawai)
    {
        if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
            Storage::disk('public')->delete($pegawai->foto);
        }

        $pegawai->delete();

        return redirect()->back()->with('success', 'Data pegawai berhasil dihapus.');
    }

    /**
     * Setujui pengajuan perubahan data pegawai dari user non-admin.
     */
    public function approveUpdateRequest(Request $request, PegawaiUpdateRequest $updateRequest): RedirectResponse
    {
        abort_unless($updateRequest->status === PegawaiUpdateRequest::STATUS_PENDING, 409, 'Pengajuan ini sudah diproses.');

        $validated = $request->validate([
            'review_note' => ['nullable', 'string', 'max:500'],
        ]);

        DB::transaction(function () use ($request, $updateRequest, $validated): void {
            $locked = PegawaiUpdateRequest::query()->lockForUpdate()->findOrFail($updateRequest->id);
            abort_unless($locked->status === PegawaiUpdateRequest::STATUS_PENDING, 409, 'Pengajuan ini sudah diproses.');

            $pegawai = $locked->pegawai;
            $user = $locked->user;
            $payload = is_array($locked->payload) ? $locked->payload : [];

            if ($pegawai) {
                if (! empty($payload['foto']) && is_string($payload['foto'])) {
                    if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
                        Storage::disk('public')->delete($pegawai->foto);
                    }
                    $pegawai->foto = $payload['foto'];
                } elseif (! empty($payload['hapus_foto'])) {
                    if ($pegawai->foto && Storage::disk('public')->exists($pegawai->foto)) {
                        Storage::disk('public')->delete($pegawai->foto);
                    }
                    $pegawai->foto = null;
                }

                if (array_key_exists('name', $payload)) {
                    $pegawai->nama = $payload['name'];
                }

                foreach ([
                    'nip', 'jabatan', 'pangkat', 'golongan', 'upt_bidang_id',
                    'jenis_kelamin', 'agama', 'status_kepegawaian', 'bank',
                    'no_rekening', 'nama_rekening', 'keterangan',
                ] as $field) {
                    if (array_key_exists($field, $payload)) {
                        $pegawai->{$field} = $payload[$field];
                    }
                }
                $pegawai->save();
            }

            if ($user) {
                if (array_key_exists('name', $payload)) {
                    $user->name = $payload['name'];
                }
                if (array_key_exists('email', $payload)) {
                    $user->email = $payload['email'];
                    if ($user->isDirty('email')) {
                        $user->email_verified_at = null;
                    }
                }
                $user->save();
            }

            $locked->forceFill([
                'status' => PegawaiUpdateRequest::STATUS_APPROVED,
                'reviewed_by' => $request->user()?->id,
                'reviewed_at' => now(),
                'review_note' => $validated['review_note'] ?? null,
            ])->save();
        });

        return redirect()->back()->with('success', 'Pengajuan perubahan data pegawai berhasil disetujui dan diterapkan.');
    }

    /**
     * Tolak pengajuan perubahan data pegawai dari user non-admin.
     */
    public function rejectUpdateRequest(Request $request, PegawaiUpdateRequest $updateRequest): RedirectResponse
    {
        abort_unless($updateRequest->status === PegawaiUpdateRequest::STATUS_PENDING, 409, 'Pengajuan ini sudah diproses.');

        $validated = $request->validate([
            'review_note' => ['nullable', 'string', 'max:500'],
        ]);

        $pendingPhoto = $updateRequest->payload['foto'] ?? null;
        if (is_string($pendingPhoto) && str_starts_with($pendingPhoto, 'pegawai_foto/pending/') && Storage::disk('public')->exists($pendingPhoto)) {
            Storage::disk('public')->delete($pendingPhoto);
        }

        $updateRequest->forceFill([
            'status' => PegawaiUpdateRequest::STATUS_REJECTED,
            'reviewed_by' => $request->user()?->id,
            'reviewed_at' => now(),
            'review_note' => $validated['review_note'] ?? 'Pengajuan perubahan data ditolak oleh Admin.',
        ])->save();

        return redirect()->back()->with('success', 'Pengajuan perubahan data pegawai telah ditolak.');
    }
}
