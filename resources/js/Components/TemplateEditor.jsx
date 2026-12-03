import React, { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import TextAlign from '@tiptap/extension-text-align';
import { Table, TableRow, TableCell, TableHeader } from '@tiptap/extension-table';
import { TextStyle, Color, FontSize, BackgroundColor } from '@tiptap/extension-text-style';
import mammoth from 'mammoth';
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Table as TableIcon,
  Columns,
  Rows,
  Trash2,
  ImagePlus,
  FileUp,
  Minus,
  LayoutGrid,
  Heading1,
  Heading2,
  Pilcrow,
  IndentIncrease,
  IndentDecrease,
  SquarePlus,
  Highlighter,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { TEMPLATE_DOCUMENT_STYLES } from '@/Utils/templateRenderer';
import {
  ResizableImage,
  TextBox,
  ParagraphSpacing,
  DynamicTableBlock,
  DYNAMIC_TABLE_META,
} from './TemplateEditorExtensions';

const CustomTable = Table.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      class: {
        default: null,
        parseHTML: (element) => element.getAttribute('class'),
        renderHTML: (attributes) => (attributes.class ? { class: attributes.class } : {}),
      },
      style: {
        default: null,
        parseHTML: (element) => element.getAttribute('style'),
        renderHTML: (attributes) => (attributes.style ? { style: attributes.style } : {}),
      },
    };
  },
});

const CustomTableCell = TableCell.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      style: {
        default: null,
        parseHTML: (element) => element.getAttribute('style'),
        renderHTML: (attributes) => (attributes.style ? { style: attributes.style } : {}),
      },
    };
  },
});

const CustomTableHeader = TableHeader.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      style: {
        default: null,
        parseHTML: (element) => element.getAttribute('style'),
        renderHTML: (attributes) => (attributes.style ? { style: attributes.style } : {}),
      },
    };
  },
});

const DEFAULT_MARGINS = { top: 15, right: 20, bottom: 15, left: 20 };

function parsePageFrame(html) {
  if (!html || typeof html !== 'string') {
    return { margins: DEFAULT_MARGINS, innerHtml: html || '', hasFrame: false };
  }
  const match = html.match(
    /^\s*<div\s+class="tpl-page-frame"\s+data-tpl-frame="true"\s+style="padding:\s*(\d+)mm\s+(\d+)mm\s+(\d+)mm\s+(\d+)mm;?"\s*>([\s\S]*)<\/div>\s*$/i
  );
  if (!match) {
    return { margins: DEFAULT_MARGINS, innerHtml: html, hasFrame: false };
  }
  return {
    margins: {
      top: Number(match[1]),
      right: Number(match[2]),
      bottom: Number(match[3]),
      left: Number(match[4]),
    },
    innerHtml: match[5],
    hasFrame: true,
  };
}

function wrapPageFrame(innerHtml, margins) {
  return `<div class="tpl-page-frame" data-tpl-frame="true" style="padding: ${margins.top}mm ${margins.right}mm ${margins.bottom}mm ${margins.left}mm;">${innerHtml}</div>`;
}

function ToolbarButton({ onClick, active = false, disabled = false, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`inline-flex items-center justify-center rounded-md px-2 py-1.5 text-xs font-medium transition ${
        active
          ? 'bg-[#0F2C59] text-white shadow-sm'
          : 'text-slate-700 hover:bg-slate-200/80 disabled:opacity-40 disabled:hover:bg-transparent'
      }`}
    >
      {children}
    </button>
  );
}

const COLOR_SWATCHES = [
  { label: 'Hitam', value: '#000000' },
  { label: 'Biru Kemlu', value: '#1e3a8a' },
  { label: 'Navy', value: '#0f2c59' },
  { label: 'Merah Kemlu', value: '#b91c1c' },
  { label: 'Abu Gelap', value: '#334155' },
];

const HIGHLIGHT_SWATCHES = [
  { label: 'Hapus Sorotan', value: '' },
  { label: 'Kuning', value: '#fef08a' },
  { label: 'Biru Muda', value: '#dbeafe' },
  { label: 'Hijau Muda', value: '#dcfce7' },
  { label: 'Abu Muda', value: '#e2e8f0' },
];

const FONT_SIZES = ['9px', '10px', '11px', '12px', '13px', '14px', '16px', '18px', '20px'];
const LINE_HEIGHTS = ['1.0', '1.15', '1.35', '1.5', '1.75', '2.0'];
const SPACING_STEPS = ['0px', '4px', '8px', '12px', '16px', '24px'];

const TemplateEditor = forwardRef(function TemplateEditor(
  {
    value,
    onChange,
    orientasi = 'portrait',
    uploadImageUrl,
    isFullscreen = false,
    onToggleFullscreen = null,
  },
  ref
) {
  const imageInputRef = useRef(null);
  const docxInputRef = useRef(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [importingDocx, setImportingDocx] = useState(false);
  const [editorMessage, setEditorMessage] = useState(null);
  const [showMarginPopover, setShowMarginPopover] = useState(false);
  const [showHighlightMenu, setShowHighlightMenu] = useState(false);

  const initialParsed = parsePageFrame(value);
  const [pageMargins, setPageMargins] = useState(initialParsed.margins);
  const marginsRef = useRef(initialParsed.margins);
  marginsRef.current = pageMargins;

  const emitCombined = (innerHtml, nextMargins = marginsRef.current) => {
    const isDefault =
      nextMargins.top === DEFAULT_MARGINS.top &&
      nextMargins.right === DEFAULT_MARGINS.right &&
      nextMargins.bottom === DEFAULT_MARGINS.bottom &&
      nextMargins.left === DEFAULT_MARGINS.left;
    onChange?.(isDefault ? innerHtml : wrapPageFrame(innerHtml, nextMargins));
  };

  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      TextStyle,
      Color,
      FontSize,
      BackgroundColor,
      ParagraphSpacing,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      CustomTable.configure({
        resizable: false,
      }),
      TableRow,
      CustomTableHeader,
      CustomTableCell,
      ResizableImage.configure({
        allowBase64: true,
      }),
      TextBox,
      DynamicTableBlock,
    ],
    content: initialParsed.innerHtml,
    onUpdate: ({ editor: instance }) => {
      emitCombined(instance.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'tpl-rendered-document tpl-editor-canvas focus:outline-none min-h-[240mm]',
      },
    },
  });

  useEffect(() => {
    if (!editor) return;
    const parsed = parsePageFrame(value);
    const current = editor.getHTML();
    if (parsed.innerHtml !== current) {
      editor.commands.setContent(parsed.innerHtml || '', { emitUpdate: false });
    }
    if (
      parsed.margins.top !== pageMargins.top ||
      parsed.margins.right !== pageMargins.right ||
      parsed.margins.bottom !== pageMargins.bottom ||
      parsed.margins.left !== pageMargins.left
    ) {
      setPageMargins(parsed.margins);
    }
  }, [value, editor]);

  useImperativeHandle(ref, () => ({
    insertText(text) {
      if (!editor) return;
      const match = String(text || '').trim().match(/^\{\{\s*(tabel_[a-z_]+)\s*\}\}$/i);
      if (match && DYNAMIC_TABLE_META[match[1].toLowerCase()]) {
        editor
          .chain()
          .focus()
          .insertContent({
            type: 'dynamicTableBlock',
            attrs: { token: match[1].toLowerCase() },
          })
          .run();
        return;
      }
      editor.chain().focus().insertContent(text).run();
    },
    setHtml(html) {
      if (!editor) return;
      const parsed = parsePageFrame(html);
      setPageMargins(parsed.margins);
      editor.commands.setContent(parsed.innerHtml || '', { emitUpdate: true });
    },
  }));

  const updateMargin = (side, val) => {
    const clamped = Math.max(0, Math.min(50, Number(val) || 0));
    const next = { ...pageMargins, [side]: clamped };
    setPageMargins(next);
    if (editor) {
      emitCombined(editor.getHTML(), next);
    }
  };

  const applyMarginPreset = (preset) => {
    setPageMargins(preset);
    if (editor) {
      emitCombined(editor.getHTML(), preset);
    }
  };

  const handleUploadImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !editor || !uploadImageUrl) return;

    setUploadingImage(true);
    setEditorMessage(null);
    try {
      const formData = new FormData();
      formData.append('image', file);
      const csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '';

      const res = await fetch(uploadImageUrl, {
        method: 'POST',
        headers: {
          'X-CSRF-TOKEN': csrfToken,
          Accept: 'application/json',
        },
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || data.errors?.image?.[0] || 'Gagal mengunggah gambar.');
      }

      editor
        .chain()
        .focus()
        .setImage({ src: data.url, alt: 'Logo Kop Surat', width: '88px', align: 'center' })
        .run();
      setEditorMessage({
        type: 'success',
        text: 'Gambar berhasil disisipkan. Klik gambar untuk mengubah ukuran (tarik sudut) atau memindahkan posisinya.',
      });
    } catch (err) {
      setEditorMessage({ type: 'error', text: err.message || 'Gagal mengunggah gambar.' });
    } finally {
      setUploadingImage(false);
    }
  };

  const handleImportDocx = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file || !editor) return;

    setImportingDocx(true);
    setEditorMessage(null);
    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      const html = result.value || '';
      if (!html.trim()) {
        throw new Error('File Word tidak memiliki konten yang dapat dibaca.');
      }
      editor.commands.setContent(html, { emitUpdate: true });
      setEditorMessage({
        type: 'success',
        text: `Berhasil mengimpor "${file.name}". Silakan rapikan tata letak dan sisipkan variabel placeholder bila diperlukan.`,
      });
    } catch (err) {
      setEditorMessage({ type: 'error', text: err.message || 'Gagal membaca file .docx.' });
    } finally {
      setImportingDocx(false);
    }
  };

  if (!editor) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
        Memuat editor dokumen...
      </div>
    );
  }

  const currentFontSize = editor.getAttributes('textStyle').fontSize || '';
  const currentLineHeight =
    editor.getAttributes('paragraph').lineHeight || editor.getAttributes('heading').lineHeight || '';
  const currentMarginBottom =
    editor.getAttributes('paragraph').marginBottom || editor.getAttributes('heading').marginBottom || '';

  return (
    <div
      className={
        isFullscreen
          ? 'flex h-full flex-col bg-slate-200/90 overflow-hidden'
          : 'rounded-xl border border-slate-300 bg-slate-100 overflow-hidden shadow-sm'
      }
    >
      <style>{`
        ${TEMPLATE_DOCUMENT_STYLES}
        .tpl-editor-canvas table.tpl-layout-table td,
        .tpl-editor-canvas table.tpl-layout-table th {
          border: 1px dashed #cbd5e1 !important;
        }
        .tpl-editor-canvas .selectedCell {
          background-color: rgba(245, 158, 11, 0.18);
        }
        .tpl-editor-canvas .ProseMirror-selectednode {
          outline: none;
        }
      `}</style>

      {/* Toolbar mirip MS Word */}
      <div className="sticky top-0 z-20 space-y-1.5 border-b border-slate-300 bg-white px-3 py-2">
        {/* Baris 1: Riwayat, Gaya Teks, Ukuran Font, Format, Warna, Sorotan, Alignment */}
        <div className="flex flex-wrap items-center gap-1">
          <div className="flex items-center gap-0.5 border-r border-slate-200 pr-2 mr-1">
            <ToolbarButton
              onClick={() => editor.chain().focus().undo().run()}
              disabled={!editor.can().undo()}
              title="Undo"
            >
              <Undo2 className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().redo().run()}
              disabled={!editor.can().redo()}
              title="Redo"
            >
              <Redo2 className="h-4 w-4" />
            </ToolbarButton>
          </div>

          <div className="flex items-center gap-0.5 border-r border-slate-200 pr-2 mr-1">
            <ToolbarButton
              onClick={() => editor.chain().focus().setParagraph().run()}
              active={editor.isActive('paragraph')}
              title="Paragraf Normal"
            >
              <Pilcrow className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
              active={editor.isActive('heading', { level: 1 })}
              title="Judul Besar (H1)"
            >
              <Heading1 className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
              active={editor.isActive('heading', { level: 2 })}
              title="Subjudul (H2)"
            >
              <Heading2 className="h-4 w-4" />
            </ToolbarButton>
          </div>

          {/* Ukuran Font */}
          <div className="flex items-center border-r border-slate-200 pr-2 mr-1">
            <select
              value={currentFontSize}
              onChange={(e) => {
                const val = e.target.value;
                if (val) {
                  editor.chain().focus().setFontSize(val).run();
                } else {
                  editor.chain().focus().unsetFontSize().run();
                }
              }}
              title="Ukuran Huruf"
              className="rounded-md border-slate-300 py-1 pl-2 pr-6 text-[11px] font-semibold text-slate-700 focus:border-[#0F2C59] focus:ring-[#0F2C59]"
            >
              <option value="">Ukuran</option>
              {FONT_SIZES.map((sz) => (
                <option key={sz} value={sz}>
                  {sz}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-0.5 border-r border-slate-200 pr-2 mr-1">
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleBold().run()}
              active={editor.isActive('bold')}
              title="Tebal (Ctrl+B)"
            >
              <Bold className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleItalic().run()}
              active={editor.isActive('italic')}
              title="Miring (Ctrl+I)"
            >
              <Italic className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              active={editor.isActive('underline')}
              title="Garis Bawah (Ctrl+U)"
            >
              <UnderlineIcon className="h-4 w-4" />
            </ToolbarButton>
          </div>

          {/* Warna Teks & Sorot Teks */}
          <div className="relative flex items-center gap-1 border-r border-slate-200 pr-2 mr-1">
            {COLOR_SWATCHES.map((swatch) => (
              <button
                key={swatch.value}
                type="button"
                title={`Warna teks: ${swatch.label}`}
                onClick={() => editor.chain().focus().setColor(swatch.value).run()}
                className="h-5 w-5 rounded-full border border-slate-300 transition hover:scale-110"
                style={{ backgroundColor: swatch.value }}
              />
            ))}

            <button
              type="button"
              onClick={() => setShowHighlightMenu((prev) => !prev)}
              className={`ml-1 inline-flex items-center rounded-md px-1.5 py-1 text-xs transition ${
                showHighlightMenu ? 'bg-amber-100 text-amber-900' : 'text-slate-700 hover:bg-slate-200/80'
              }`}
              title="Warna Sorot / Latar Teks"
            >
              <Highlighter className="h-4 w-4" />
            </button>

            {showHighlightMenu && (
              <div className="absolute left-0 top-9 z-30 flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-2 shadow-xl">
                {HIGHLIGHT_SWATCHES.map((sw) => (
                  <button
                    key={sw.label}
                    type="button"
                    title={sw.label}
                    onClick={() => {
                      if (sw.value) {
                        editor.chain().focus().setBackgroundColor(sw.value).run();
                      } else {
                        editor.chain().focus().unsetBackgroundColor().run();
                      }
                      setShowHighlightMenu(false);
                    }}
                    className="h-5 w-5 rounded border border-slate-300 text-[9px] font-bold hover:scale-110 transition"
                    style={{ backgroundColor: sw.value || '#ffffff' }}
                  >
                    {!sw.value ? '×' : ''}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Alignment */}
          <div className="flex items-center gap-0.5">
            <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('left').run()}
              active={editor.isActive({ textAlign: 'left' })}
              title="Rata Kiri"
            >
              <AlignLeft className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('center').run()}
              active={editor.isActive({ textAlign: 'center' })}
              title="Rata Tengah"
            >
              <AlignCenter className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('right').run()}
              active={editor.isActive({ textAlign: 'right' })}
              title="Rata Kanan"
            >
              <AlignRight className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().setTextAlign('justify').run()}
              active={editor.isActive({ textAlign: 'justify' })}
              title="Rata Kanan-Kiri (Justify)"
            >
              <AlignJustify className="h-4 w-4" />
            </ToolbarButton>
          </div>
        </div>

        {/* Baris 2: List, Indentasi, Spasi Baris, Spasi Paragraf, Margin Kertas, Tabel, Blok Teks, Logo, Import Word */}
        <div className="flex flex-wrap items-center gap-1 border-t border-slate-100 pt-1.5">
          {/* List & Indentasi */}
          <div className="flex items-center gap-0.5 border-r border-slate-200 pr-2 mr-1">
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleBulletList().run()}
              active={editor.isActive('bulletList')}
              title="Daftar Poin"
            >
              <List className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
              active={editor.isActive('orderedList')}
              title="Daftar Bernomor (Tembusan)"
            >
              <ListOrdered className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().decreaseIndent().run()}
              title="Kurangi Margin Kiri / Indentasi (-20px)"
            >
              <IndentDecrease className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().increaseIndent().run()}
              title="Tambah Margin Kiri / Indentasi (+20px)"
            >
              <IndentIncrease className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => editor.chain().focus().setHorizontalRule().run()}
              title="Garis Pemisah Horizontal"
            >
              <Minus className="h-4 w-4" />
            </ToolbarButton>
          </div>

          {/* Spasi Baris & Spasi Paragraf */}
          <div className="flex items-center gap-1 border-r border-slate-200 pr-2 mr-1">
            <select
              value={currentLineHeight}
              onChange={(e) => editor.chain().focus().setLineHeight(e.target.value || null).run()}
              title="Spasi Baris (Line Spacing)"
              className="rounded-md border-slate-300 py-1 pl-2 pr-6 text-[11px] font-semibold text-slate-700 focus:border-[#0F2C59] focus:ring-[#0F2C59]"
            >
              <option value="">Spasi Baris</option>
              {LINE_HEIGHTS.map((lh) => (
                <option key={lh} value={lh}>
                  Baris {lh}
                </option>
              ))}
            </select>

            <select
              value={currentMarginBottom}
              onChange={(e) => editor.chain().focus().setMarginBottom(e.target.value || null).run()}
              title="Jarak / Spasi Bawah Paragraf"
              className="rounded-md border-slate-300 py-1 pl-2 pr-6 text-[11px] font-semibold text-slate-700 focus:border-[#0F2C59] focus:ring-[#0F2C59]"
            >
              <option value="">Spasi Paragraf</option>
              {SPACING_STEPS.map((sp) => (
                <option key={sp} value={sp}>
                  Jarak {sp}
                </option>
              ))}
            </select>
          </div>

          {/* Margin Kertas (Atas, Bawah, Kiri, Kanan) */}
          <div className="relative border-r border-slate-200 pr-2 mr-1">
            <button
              type="button"
              onClick={() => setShowMarginPopover((prev) => !prev)}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition ${
                showMarginPopover
                  ? 'border-[#0F2C59] bg-[#0F2C59] text-white'
                  : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
              title="Atur Margin Kertas (Atas, Bawah, Kiri, Kanan)"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>Margin</span>
            </button>

            {showMarginPopover && (
              <div className="absolute left-0 top-9 z-30 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-2xl">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Margin Kertas (mm)</span>
                  <button
                    type="button"
                    onClick={() => setShowMarginPopover(false)}
                    className="text-[11px] font-semibold text-slate-400 hover:text-slate-700"
                  >
                    Tutup
                  </button>
                </div>
                <div className="mb-2.5 flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyMarginPreset({ top: 10, right: 12, bottom: 10, left: 12 })}
                    className="flex-1 rounded-md border border-slate-200 bg-slate-50 py-1 text-[10px] font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Sempit
                  </button>
                  <button
                    type="button"
                    onClick={() => applyMarginPreset(DEFAULT_MARGINS)}
                    className="flex-1 rounded-md border border-slate-200 bg-slate-50 py-1 text-[10px] font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Normal
                  </button>
                  <button
                    type="button"
                    onClick={() => applyMarginPreset({ top: 25, right: 30, bottom: 25, left: 30 })}
                    className="flex-1 rounded-md border border-slate-200 bg-slate-50 py-1 text-[10px] font-bold text-slate-700 hover:bg-slate-100"
                  >
                    Lebar
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  {[
                    { key: 'top', label: 'Atas' },
                    { key: 'bottom', label: 'Bawah' },
                    { key: 'left', label: 'Kiri' },
                    { key: 'right', label: 'Kanan' },
                  ].map((item) => (
                    <label key={item.key} className="block">
                      <span className="text-[10px] font-semibold text-slate-500">{item.label} (mm)</span>
                      <input
                        type="number"
                        min={0}
                        max={50}
                        value={pageMargins[item.key]}
                        onChange={(e) => updateMargin(item.key, e.target.value)}
                        className="mt-0.5 w-full rounded-md border-slate-300 py-1 text-xs focus:border-[#0F2C59] focus:ring-[#0F2C59]"
                      />
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Table & Blok Teks */}
          <div className="flex items-center gap-0.5 border-r border-slate-200 pr-2 mr-1">
            <ToolbarButton
              onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
              title="Sisipkan Tabel Bergaris (3x3)"
            >
              <TableIcon className="h-4 w-4" />
            </ToolbarButton>
            <ToolbarButton
              onClick={() => {
                editor
                  .chain()
                  .focus()
                  .insertContent(
                    '<table class="tpl-layout-table"><tbody><tr><td><p>Kolom Kiri</p></td><td><p>Kolom Kanan</p></td></tr></tbody></table>'
                  )
                  .run();
              }}
              title="Sisipkan Layout 2 Kolom Tanpa Garis (untuk TTD / Kop)"
            >
              <LayoutGrid className="h-4 w-4" />
            </ToolbarButton>
            <button
              type="button"
              onClick={() => editor.chain().focus().insertTextBox().run()}
              className="inline-flex items-center gap-1 rounded-md border border-blue-200 bg-blue-50 px-2 py-1 text-[11px] font-semibold text-[#0F2C59] hover:bg-blue-100"
              title="Sisipkan Blok Teks yang dapat dipindah & diatur lebarnya"
            >
              <SquarePlus className="h-3.5 w-3.5" />
              <span>Blok Teks</span>
            </button>

            {editor.isActive('table') && (
              <>
                <ToolbarButton
                  onClick={() => editor.chain().focus().addColumnAfter().run()}
                  title="Tambah Kolom"
                >
                  <Columns className="h-3.5 w-3.5" />
                  <span className="ml-0.5 text-[10px]">+</span>
                </ToolbarButton>
                <ToolbarButton
                  onClick={() => editor.chain().focus().addRowAfter().run()}
                  title="Tambah Baris"
                >
                  <Rows className="h-3.5 w-3.5" />
                  <span className="ml-0.5 text-[10px]">+</span>
                </ToolbarButton>
                <ToolbarButton
                  onClick={() => editor.chain().focus().deleteTable().run()}
                  title="Hapus Tabel"
                >
                  <Trash2 className="h-3.5 w-3.5 text-red-600" />
                </ToolbarButton>
              </>
            )}
          </div>

          {/* Upload Logo & Import Word */}
          <div className="flex items-center gap-1.5">
            <input
              ref={imageInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleUploadImage}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploadingImage}
              onClick={() => imageInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
              title="Unggah gambar logo / kop surat baru (bisa diklik untuk resize & pindah)"
            >
              <ImagePlus className="h-3.5 w-3.5 text-[#0F2C59]" />
              <span>{uploadingImage ? 'Mengunggah...' : 'Logo / Gambar'}</span>
            </button>

            <input
              ref={docxInputRef}
              type="file"
              accept=".docx"
              onChange={handleImportDocx}
              className="hidden"
            />
            <button
              type="button"
              disabled={importingDocx}
              onClick={() => docxInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/70 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-900 hover:bg-amber-100 disabled:opacity-50"
              title="Impor isi dokumen dari file Microsoft Word (.docx)"
            >
              <FileUp className="h-3.5 w-3.5 text-amber-700" />
              <span>{importingDocx ? 'Mengimpor...' : 'Import .docx'}</span>
            </button>

            {onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-semibold transition ${
                  isFullscreen
                    ? 'border-[#0F2C59] bg-[#0F2C59] text-white hover:bg-slate-800'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                }`}
                title={isFullscreen ? 'Keluar dari mode layar penuh (Esc)' : 'Buka editor layar penuh skala 1:1 A4'}
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="h-3.5 w-3.5" />
                    <span>Keluar Layar Penuh</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="h-3.5 w-3.5 text-[#0F2C59]" />
                    <span>Layar Penuh 1:1</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {editorMessage && (
        <div
          className={`px-4 py-2 text-xs font-medium border-b ${
            editorMessage.type === 'error'
              ? 'bg-red-50 text-red-700 border-red-200'
              : 'bg-emerald-50 text-emerald-800 border-emerald-200'
          }`}
        >
          {editorMessage.text}
        </div>
      )}

      {/* Kertas A4 Canvas (Skala 1:1 A4 asli: 210mm Portrait / 297mm Landscape) */}
      <div
        className={`overflow-auto bg-slate-200/80 ${
          isFullscreen ? 'flex-1 p-6 sm:p-8' : 'p-4 sm:p-6'
        }`}
      >
        <div
          className={`mx-auto template-paper bg-white shadow-xl border border-slate-300 transition-all ${
            orientasi === 'landscape'
              ? 'w-[297mm] min-w-[297mm] min-h-[210mm]'
              : 'w-[210mm] min-w-[210mm] min-h-[297mm]'
          }`}
          style={{
            padding: `${pageMargins.top}mm ${pageMargins.right}mm ${pageMargins.bottom}mm ${pageMargins.left}mm`,
          }}
        >
          <EditorContent editor={editor} />
        </div>
      </div>
    </div>
  );
});

export default TemplateEditor;
