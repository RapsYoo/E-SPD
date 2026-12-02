<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TemplateSurat;
use App\Services\TemplateSuratService;
use App\Support\SafeFileResponse;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class TemplateSuratController extends Controller
{
    public function __construct(public TemplateSuratService $templates) {}

    public function index(Request $request): Response
    {
        $selectedType = (string) $request->query('jenis', TemplateSuratService::JENIS_SURAT_TUGAS);
        if (! $this->templates->isValidType($selectedType)) {
            $selectedType = TemplateSuratService::JENIS_SURAT_TUGAS;
        }

        $allTemplates = TemplateSurat::query()
            ->with('creator:id,name')
            ->orderBy('jenis')
            ->orderByDesc('versi')
            ->get()
            ->groupBy('jenis');

        $types = [];
        foreach (TemplateSuratService::TYPES as $key => $meta) {
            $versions = ($allTemplates[$key] ?? collect())->map(fn (TemplateSurat $tpl) => [
                'id' => $tpl->id,
                'jenis' => $tpl->jenis,
                'nama' => $tpl->nama,
                'versi' => $tpl->versi,
                'orientasi' => $tpl->orientasi,
                'konten_html' => $tpl->konten_html,
                'catatan' => $tpl->catatan,
                'is_active' => (bool) $tpl->is_active,
                'creator_name' => $tpl->creator?->name ?? 'Sistem',
                'created_at' => $tpl->created_at?->toIso8601String(),
                'updated_at' => $tpl->updated_at?->toIso8601String(),
            ])->values()->all();

            $activeVersion = collect($versions)->firstWhere('is_active', true);

            $types[] = [
                'key' => $meta['key'],
                'label' => $meta['label'],
                'short_label' => $meta['short_label'],
                'orientasi' => $meta['orientasi'],
                'description' => $meta['description'],
                'placeholders' => $meta['placeholders'],
                'default_html' => $this->templates->defaultHtml($key),
                'active_version' => $activeVersion,
                'versions' => $versions,
            ];
        }

        return Inertia::render('Admin/TemplateSurat/Index', [
            'types' => $types,
            'selectedType' => $selectedType,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'jenis' => ['required', 'string', Rule::in($this->templates->allTypes())],
            'nama' => ['required', 'string', 'max:150'],
            'orientasi' => ['nullable', 'string', Rule::in(['portrait', 'landscape'])],
            'konten_html' => ['required', 'string', 'max:500000'],
            'catatan' => ['nullable', 'string', 'max:1000'],
            'activate' => ['sometimes', 'boolean'],
        ], [
            'nama.required' => 'Nama versi template wajib diisi.',
            'konten_html.required' => 'Isi template surat tidak boleh kosong.',
        ]);

        $activate = $request->boolean('activate', true);
        $template = $this->templates->saveNewVersion(
            jenis: $validated['jenis'],
            nama: trim($validated['nama']),
            kontenHtml: $validated['konten_html'],
            catatan: isset($validated['catatan']) ? trim((string) $validated['catatan']) : null,
            activate: $activate,
            creator: $request->user(),
            orientasi: $validated['orientasi'] ?? null,
        );

        $statusLabel = $template->is_active ? 'dan langsung diaktifkan' : 'sebagai draft versi';

        return redirect()
            ->route('admin.template-surat.index', ['jenis' => $template->jenis])
            ->with('success', "Template v{$template->versi} ({$template->nama}) berhasil disimpan {$statusLabel}.");
    }

    public function activate(TemplateSurat $templateSurat): RedirectResponse
    {
        $this->templates->activate($templateSurat);

        return redirect()
            ->route('admin.template-surat.index', ['jenis' => $templateSurat->jenis])
            ->with('success', "Template v{$templateSurat->versi} ({$templateSurat->nama}) kini aktif sebagai acuan cetak.");
    }

    public function resetDefault(Request $request, string $jenis): RedirectResponse
    {
        abort_unless($this->templates->isValidType($jenis), 404);

        $this->templates->resetToSystemDefault($jenis);

        return redirect()
            ->route('admin.template-surat.index', ['jenis' => $jenis])
            ->with('success', 'Dokumen ini dikembalikan menggunakan template bawaan sistem.');
    }

    public function destroy(TemplateSurat $templateSurat): RedirectResponse
    {
        $jenis = $templateSurat->jenis;
        $label = "v{$templateSurat->versi} ({$templateSurat->nama})";

        $this->templates->deleteVersion($templateSurat);

        return redirect()
            ->route('admin.template-surat.index', ['jenis' => $jenis])
            ->with('success', "Versi template {$label} berhasil dihapus.");
    }

    public function uploadImage(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'image' => ['required', 'image', 'mimes:png,jpg,jpeg,webp', 'max:2048'],
        ], [
            'image.required' => 'Pilih file gambar terlebih dahulu.',
            'image.image' => 'Berkas harus berupa gambar (PNG, JPG, atau WEBP).',
            'image.max' => 'Ukuran gambar maksimal 2 MB.',
        ]);

        $file = $validated['image'];
        $extension = strtolower($file->getClientOriginalExtension() ?: 'png');
        $filename = 'kop-'.now()->format('YmdHis').'-'.Str::random(8).'.'.$extension;
        $file->storeAs('template-assets', $filename, 'public');

        return response()->json([
            'url' => route('template-surat.asset', ['filename' => $filename]),
            'filename' => $filename,
        ]);
    }

    public function asset(string $filename): StreamedResponse
    {
        $safeName = basename($filename);
        abort_unless($safeName === $filename && preg_match('/^[A-Za-z0-9._-]+$/', $safeName) === 1, 404);

        $path = 'template-assets/'.$safeName;

        return SafeFileResponse::stream(
            disk: 'public',
            relativePath: $path,
            downloadName: $safeName,
            asAttachment: false,
        );
    }
}
