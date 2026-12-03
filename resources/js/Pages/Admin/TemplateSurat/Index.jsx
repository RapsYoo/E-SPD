import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Head, router, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import TemplateEditor from '@/Components/TemplateEditor';
import {
  buildSamplePreviewContext,
  renderTemplateHtml,
  TEMPLATE_DOCUMENT_STYLES,
} from '@/Utils/templateRenderer';
import {
  FileCode2,
  Eye,
  Pencil,
  Save,
  CheckCircle2,
  RotateCcw,
  Trash2,
  History,
  Sparkles,
  CopyPlus,
  Layers,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';

function formatDateTime(iso) {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function Index({ types = [], selectedType }) {
  const { props } = usePage();
  const flashSuccess = props?.flash?.success;
  const flashError = props?.flash?.error;

  const initialKey = selectedType || types[0]?.key || 'surat_tugas';
  const [activeKey, setActiveKey] = useState(initialKey);

  const currentType = useMemo(
    () => types.find((t) => t.key === activeKey) || types[0],
    [types, activeKey]
  );

  const nextVersionNumber = useMemo(() => {
    const versions = currentType?.versions || [];
    if (versions.length === 0) return 1;
    return Math.max(...versions.map((v) => Number(v.versi) || 0)) + 1;
  }, [currentType]);

  const [mode, setMode] = useState('edit'); // 'edit' | 'preview'
  const [nama, setNama] = useState(
    () => currentType?.active_version?.nama || `${currentType?.short_label || 'Template'} v${nextVersionNumber}`
  );
  const [orientasi, setOrientasi] = useState(
    () => currentType?.active_version?.orientasi || currentType?.orientasi || 'portrait'
  );
  const [catatan, setCatatan] = useState('');
  const [html, setHtml] = useState(
    () => currentType?.active_version?.konten_html || currentType?.default_html || ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFullscreenVars, setShowFullscreenVars] = useState(false);

  const editorRef = useRef(null);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isFullscreen]);

  const switchType = (typeKey) => {
    const target = types.find((t) => t.key === typeKey);
    if (!target) return;
    setActiveKey(typeKey);
    const nextVer = target.versions?.length
      ? Math.max(...target.versions.map((v) => Number(v.versi) || 0)) + 1
      : 1;
    setNama(`${target.short_label} v${nextVer}`);
    setOrientasi(target.active_version?.orientasi || target.orientasi || 'portrait');
    setCatatan('');
    setHtml(target.active_version?.konten_html || target.default_html || '');
    setMode('edit');
  };

  const groupedPlaceholders = useMemo(() => {
    const groups = {};
    (currentType?.placeholders || []).forEach((item) => {
      const g = item.group || 'Lainnya';
      if (!groups[g]) groups[g] = [];
      groups[g].push(item);
    });
    return groups;
  }, [currentType]);

  const previewHtml = useMemo(() => {
    if (mode !== 'preview' || !currentType) return '';
    const ctx = buildSamplePreviewContext(currentType.key);
    return renderTemplateHtml(html, ctx);
  }, [mode, html, currentType]);

  const handleSave = (activate) => {
    if (!currentType) return;
    setSubmitting(true);
    router.post(
      route('admin.template-surat.store'),
      {
        jenis: currentType.key,
        nama: nama.trim() || `${currentType.short_label} v${nextVersionNumber}`,
        orientasi,
        konten_html: html,
        catatan: catatan.trim() || null,
        activate,
      },
      {
        preserveScroll: true,
        onFinish: () => setSubmitting(false),
        onSuccess: () => {
          setCatatan('');
        },
      }
    );
  };

  const handleActivateVersion = (version) => {
    router.post(
      route('admin.template-surat.activate', version.id),
      {},
      { preserveScroll: true }
    );
  };

  const handleDeleteVersion = (version) => {
    if (!window.confirm(`Hapus template v${version.versi} (${version.nama})?`)) return;
    router.delete(route('admin.template-surat.destroy', version.id), {
      preserveScroll: true,
    });
  };

  const handleResetToSystemDefault = () => {
    if (!currentType) return;
    if (
      !window.confirm(
        `Kembalikan ${currentType.short_label} agar menggunakan tampilan bawaan sistem? Riwayat versi tetap tersimpan.`
      )
    ) {
      return;
    }
    router.post(route('admin.template-surat.reset', currentType.key), {}, { preserveScroll: true });
  };

  const handleLoadVersionToEditor = (version) => {
    setHtml(version.konten_html);
    setOrientasi(version.orientasi || currentType?.orientasi || 'portrait');
    setNama(`${currentType?.short_label} v${nextVersionNumber}`);
    setMode('edit');
  };

  const handleLoadDefaultToEditor = () => {
    if (!currentType) return;
    setHtml(currentType.default_html || '');
    setOrientasi(currentType.orientasi || 'portrait');
    setMode('edit');
  };

  const handleInsertPlaceholder = (token) => {
    if (mode !== 'edit') {
      setMode('edit');
    }
    editorRef.current?.insertText(token);
  };

  return (
    <AdminLayout>
      <Head title="Template Surat" />

      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F2C59] text-amber-400 shadow">
                <FileCode2 className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-900">Editor Template Surat</h1>
                <p className="text-xs text-slate-500">
                  Atur kop surat, redaksi, tanda tangan, dan tata letak seluruh dokumen cetak langsung dari browser.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsFullscreen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2C59]/30 bg-[#0F2C59]/5 px-4 py-2 text-xs font-bold text-[#0F2C59] shadow-sm transition hover:bg-[#0F2C59] hover:text-white"
              title="Buka editor layar penuh dengan ukuran kertas A4 asli 1:1"
            >
              <Maximize2 className="h-4 w-4" />
              <span>Layar Penuh 1:1</span>
            </button>

            <button
              type="button"
              onClick={() => setMode(mode === 'edit' ? 'preview' : 'edit')}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold shadow-sm transition ${
                mode === 'preview'
                  ? 'bg-[#0F2C59] text-white'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {mode === 'preview' ? (
                <>
                  <Pencil className="h-4 w-4" />
                  <span>Kembali ke Editor</span>
                </>
              ) : (
                <>
                  <Eye className="h-4 w-4 text-amber-600" />
                  <span>Pratinjau Hasil Cetak</span>
                </>
              )}
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSave(false)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              <span>Simpan Versi (Draft)</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => handleSave(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-bold text-slate-950 shadow hover:bg-amber-400 disabled:opacity-50"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{submitting ? 'Menyimpan...' : 'Simpan & Aktifkan'}</span>
            </button>
          </div>
        </div>

        {/* Flash Notification */}
        {flashSuccess && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800">
            {flashSuccess}
          </div>
        )}
        {flashError && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
            {flashError}
          </div>
        )}

        {/* 7 Jenis Surat Tabs */}
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Pilih Jenis Dokumen ({types.length} Dokumen)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {types.map((t) => {
              const isSelected = t.key === currentType?.key;
              const hasActiveCustom = Boolean(t.active_version);
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => switchType(t.key)}
                  className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    isSelected
                      ? 'bg-[#0F2C59] text-white shadow'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <span>{t.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      hasActiveCustom
                        ? isSelected
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-emerald-100 text-emerald-800'
                        : isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {hasActiveCustom ? `v${t.active_version.versi}` : 'Bawaan'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Metadata & Info Bar */}
        {currentType && (
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1">
                    Nama Versi Baru (v{nextVersionNumber})
                  </label>
                  <input
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder={`Contoh: ${currentType.short_label} Format 2026`}
                    className="w-full rounded-lg border-slate-300 text-xs focus:border-[#0F2C59] focus:ring-[#0F2C59]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1">
                    Orientasi Kertas A4
                  </label>
                  <select
                    value={orientasi}
                    onChange={(e) => setOrientasi(e.target.value)}
                    className="w-full rounded-lg border-slate-300 text-xs focus:border-[#0F2C59] focus:ring-[#0F2C59]"
                  >
                    <option value="portrait">Portrait (Tegak — 210mm)</option>
                    <option value="landscape">Landscape (Mendatar — 297mm)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wide text-slate-500 mb-1">
                    Catatan Perubahan (Opsional)
                  </label>
                  <input
                    type="text"
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    placeholder="Contoh: Perubahan redaksi DIPA & logo baru"
                    className="w-full rounded-lg border-slate-300 text-xs focus:border-[#0F2C59] focus:ring-[#0F2C59]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleLoadDefaultToEditor}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  title="Muat ulang format bawaan sistem ke dalam editor"
                >
                  <CopyPlus className="h-3.5 w-3.5" />
                  <span>Muat Format Bawaan</span>
                </button>
                {currentType.active_version && (
                  <button
                    type="button"
                    onClick={handleResetToSystemDefault}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                    title="Nonaktifkan template kustom dan kembali memakai cetak bawaan sistem"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Pakai Bawaan Sistem</span>
                  </button>
                )}
              </div>
            </div>
            <p className="mt-2.5 text-xs text-slate-500">{currentType.description}</p>
          </div>
        )}

        {/* Main Workspace: Editor / Preview + Right Sidebar (mendukung mode Layar Penuh 1:1) */}
        <div
          className={
            isFullscreen
              ? 'fixed inset-0 z-50 flex flex-col bg-slate-200'
              : 'grid grid-cols-1 gap-5 xl:grid-cols-12'
          }
        >
          {/* Header khusus mode Layar Penuh 1:1 */}
          {isFullscreen && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-700 bg-[#0F2C59] px-4 py-2.5 text-white shadow">
              <div className="flex flex-wrap items-center gap-2.5">
                <FileCode2 className="h-4 w-4 text-amber-400" />
                <span className="text-xs font-bold sm:text-sm">
                  {currentType?.label || 'Editor Template Surat'}
                </span>
                <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold text-amber-200">
                  {orientasi === 'landscape'
                    ? 'A4 Landscape (297 × 210 mm) · Skala 1:1'
                    : 'A4 Portrait (210 × 297 mm) · Skala 1:1'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFullscreenVars((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    showFullscreenVars
                      ? 'bg-amber-400 text-slate-950'
                      : 'bg-white/15 text-white hover:bg-white/25'
                  }`}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Variabel</span>
                </button>

                <button
                  type="button"
                  onClick={() => setMode(mode === 'edit' ? 'preview' : 'edit')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25"
                >
                  {mode === 'preview' ? (
                    <>
                      <Pencil className="h-3.5 w-3.5" />
                      <span>Kembali ke Editor</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-amber-300" />
                      <span>Pratinjau 1:1</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSave(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/25 disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  <span>Simpan Draft</span>
                </button>

                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => handleSave(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-slate-950 shadow transition hover:bg-amber-400 disabled:opacity-50"
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>{submitting ? 'Menyimpan...' : 'Simpan & Aktifkan'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsFullscreen(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-rose-600 hover:border-rose-500"
                  title="Keluar dari mode layar penuh (Esc)"
                >
                  <Minimize2 className="h-3.5 w-3.5" />
                  <span>Keluar (Esc)</span>
                </button>
              </div>
            </div>
          )}

          {/* Body Wrapper (flex-1 di fullscreen, contents di mode normal agar grid 12 kolom tetap aktif) */}
          <div className={isFullscreen ? 'flex flex-1 min-h-0 overflow-hidden' : 'contents'}>
            {/* Editor / Preview Area */}
            <div
              className={
                isFullscreen
                  ? 'flex-1 min-w-0 h-full overflow-hidden'
                  : 'xl:col-span-8 2xl:col-span-9'
              }
            >
              {mode === 'edit' ? (
                <TemplateEditor
                  ref={editorRef}
                  value={html}
                  onChange={setHtml}
                  orientasi={orientasi}
                  uploadImageUrl={route('admin.template-surat.upload-image')}
                  isFullscreen={isFullscreen}
                  onToggleFullscreen={() => setIsFullscreen((v) => !v)}
                />
              ) : (
                <div
                  className={
                    isFullscreen
                      ? 'flex h-full flex-col bg-slate-200/80 overflow-hidden'
                      : 'rounded-xl border border-slate-300 bg-slate-200/80 overflow-hidden shadow-sm'
                  }
                >
                  <style>{TEMPLATE_DOCUMENT_STYLES}</style>
                  {!isFullscreen && (
                    <div className="flex items-center justify-between border-b border-slate-300 bg-[#0F2C59] px-4 py-2.5 text-white">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <Eye className="h-4 w-4 text-amber-400" />
                        <span>Pratinjau Cetak dengan Data Contoh ({orientasi === 'landscape' ? 'A4 Landscape' : 'A4 Portrait'})</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setIsFullscreen(true)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold hover:bg-white/25"
                        >
                          <Maximize2 className="h-3.5 w-3.5" />
                          <span>Layar Penuh 1:1</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setMode('edit')}
                          className="rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold hover:bg-white/25"
                        >
                          Tutup Pratinjau
                        </button>
                      </div>
                    </div>
                  )}
                  <div className={`overflow-auto ${isFullscreen ? 'flex-1 p-6 sm:p-8' : 'p-4 sm:p-6'}`}>
                    <div
                      className={`mx-auto template-paper bg-white shadow-2xl border border-slate-300 px-10 py-8 sm:px-14 sm:py-10 ${
                        orientasi === 'landscape'
                          ? 'w-[297mm] min-w-[297mm] min-h-[210mm]'
                          : 'w-[210mm] min-w-[210mm] min-h-[297mm]'
                      }`}
                    >
                      <div
                        className="tpl-rendered-document"
                        dangerouslySetInnerHTML={{ __html: previewHtml }}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Panel Variabel Drawer khusus Layar Penuh */}
            {isFullscreen && showFullscreenVars && (
              <aside className="w-80 shrink-0 border-l border-slate-300 bg-white flex flex-col h-full shadow-xl">
                <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    <h2 className="text-sm font-bold text-slate-900">Sisipkan Variabel</h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowFullscreenVars(false)}
                    className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                    title="Tutup panel variabel"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="px-4 pt-3 text-[11px] text-slate-500">
                  Klik variabel untuk menyisipkannya ke posisi kursor di editor.
                </p>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {Object.entries(groupedPlaceholders).map(([groupName, items]) => (
                    <div key={groupName}>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                        {groupName}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map((item) => (
                          <button
                            key={item.token}
                            type="button"
                            onClick={() => handleInsertPlaceholder(item.token)}
                            title={`${item.label} (${item.token})`}
                            className={`rounded-lg border px-2.5 py-1 text-left text-[11px] font-semibold transition ${
                              item.is_block
                                ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2C59] hover:bg-blue-50 hover:text-[#0F2C59]'
                            }`}
                          >
                            <span className="block leading-tight">{item.label}</span>
                            <span className="block font-mono text-[10px] opacity-70">{item.token}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </aside>
            )}

            {/* Right Sidebar: Placeholders & Version History (hanya saat tidak fullscreen) */}
            {!isFullscreen && (
            <div className="space-y-4 xl:col-span-4 2xl:col-span-3">
            {/* Panel Variabel Placeholder */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="h-4 w-4 text-amber-500" />
                <h2 className="text-sm font-bold text-slate-900">Sisipkan Variabel</h2>
              </div>
              <p className="text-[11px] text-slate-500 mb-3">
                Klik variabel di bawah untuk menyisipkannya ke posisi kursor di editor. Saat surat dicetak, variabel otomatis diganti data asli.
              </p>

              <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                {Object.entries(groupedPlaceholders).map(([groupName, items]) => (
                  <div key={groupName}>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
                      {groupName}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {items.map((item) => (
                        <button
                          key={item.token}
                          type="button"
                          onClick={() => handleInsertPlaceholder(item.token)}
                          title={`${item.label} (${item.token})`}
                          className={`rounded-lg border px-2.5 py-1 text-left text-[11px] font-semibold transition ${
                            item.is_block
                              ? 'border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-[#0F2C59] hover:bg-blue-50 hover:text-[#0F2C59]'
                          }`}
                        >
                          <span className="block leading-tight">{item.label}</span>
                          <span className="block font-mono text-[10px] opacity-70">{item.token}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Panel Riwayat Versi */}
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <History className="h-4 w-4 text-[#0F2C59]" />
                  <h2 className="text-sm font-bold text-slate-900">Riwayat Versi</h2>
                </div>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600">
                  {currentType?.versions?.length || 0} versi
                </span>
              </div>

              {!currentType?.versions?.length ? (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-4 text-center">
                  <Layers className="mx-auto h-6 w-6 text-slate-400 mb-1.5" />
                  <p className="text-xs font-semibold text-slate-600">Belum ada versi kustom</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Saat ini dokumen menggunakan tampilan bawaan sistem. Edit di samping lalu klik &ldquo;Simpan &amp; Aktifkan&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                  {currentType.versions.map((ver) => (
                    <div
                      key={ver.id}
                      className={`rounded-xl border p-3 transition ${
                        ver.is_active
                          ? 'border-emerald-300 bg-emerald-50/60'
                          : 'border-slate-200 bg-slate-50/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-[#0F2C59] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                              v{ver.versi}
                            </span>
                            {ver.is_active && (
                              <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                AKTIF
                              </span>
                            )}
                          </div>
                          <p className="mt-1 truncate text-xs font-bold text-slate-800">{ver.nama}</p>
                          <p className="text-[10px] text-slate-500">
                            {ver.creator_name} &bull; {formatDateTime(ver.created_at)}
                          </p>
                          {ver.catatan && (
                            <p className="mt-1 text-[11px] italic text-slate-600">&ldquo;{ver.catatan}&rdquo;</p>
                          )}
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleLoadVersionToEditor(ver)}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100"
                        >
                          Muat ke Editor
                        </button>
                        {!ver.is_active && (
                          <button
                            type="button"
                            onClick={() => handleActivateVersion(ver)}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                          >
                            Aktifkan
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteVersion(ver)}
                          className="ml-auto rounded-lg p-1 text-slate-400 hover:bg-red-50 hover:text-red-600"
                          title="Hapus versi ini"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
