import React, { useRef, useState } from 'react';
import {
  Node,
  Extension,
  mergeAttributes,
  ReactNodeViewRenderer,
  NodeViewWrapper,
  NodeViewContent,
} from '@tiptap/react';
import Image from '@tiptap/extension-image';
import { buildSamplePreviewContext } from '@/Utils/templateRenderer';
import {
  AlignLeft,
  AlignCenter,
  AlignRight,
  GripVertical,
  Trash2,
  Square,
  BoxSelect,
  PanelLeft,
  PanelRight,
} from 'lucide-react';

/**
 * NodeView interaktif untuk Gambar / Logo:
 * - Klik untuk memilih -> muncul border seleksi & 4 handle sudut untuk drag-resize.
 * - Bisa di-drag untuk dipindah-pindah posisinya di dalam dokumen.
 * - Floating toolbar untuk atur posisi (Kiri, Tengah, Kanan, Float Kiri, Float Kanan), ukuran cepat, & hapus.
 */
function ResizableImageView({ node, updateAttributes, selected, deleteNode }) {
  const imgRef = useRef(null);
  const [resizingWidth, setResizingWidth] = useState(null);

  const { src, alt, width, align = 'center' } = node.attrs;

  const startResize = (event, direction) => {
    event.preventDefault();
    event.stopPropagation();

    const startX = event.clientX;
    const startWidth = imgRef.current?.getBoundingClientRect().width || Number(width) || 96;

    const onMouseMove = (moveEvent) => {
      const deltaX = direction.includes('left')
        ? startX - moveEvent.clientX
        : moveEvent.clientX - startX;
      const nextWidth = Math.max(32, Math.min(680, Math.round(startWidth + deltaX)));
      setResizingWidth(nextWidth);
    };

    const onMouseUp = (upEvent) => {
      const deltaX = direction.includes('left')
        ? startX - upEvent.clientX
        : upEvent.clientX - startX;
      const finalWidth = Math.max(32, Math.min(680, Math.round(startWidth + deltaX)));
      setResizingWidth(null);
      updateAttributes({ width: `${finalWidth}px` });
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
  };

  const wrapperAlignClass = {
    left: 'flex justify-start my-2',
    center: 'flex justify-center my-2',
    right: 'flex justify-end my-2',
    'float-left': 'float-left mr-4 mb-2',
    'float-right': 'float-right ml-4 mb-2',
  }[align] || 'flex justify-center my-2';

  const activeWidth = resizingWidth ? `${resizingWidth}px` : width || undefined;

  return (
    <NodeViewWrapper className={`relative ${wrapperAlignClass}`} data-drag-handle="">
      <div
        className={`group relative inline-block select-none transition ${
          selected ? 'ring-2 ring-blue-500 ring-offset-2 rounded-sm' : 'hover:ring-1 hover:ring-blue-300 rounded-sm'
        }`}
      >
        {/* Floating Mini Toolbar saat gambar diklik */}
        {selected && (
          <div
            contentEditable={false}
            className="absolute -top-11 left-1/2 z-30 flex -translate-x-1/2 items-center gap-0.5 whitespace-nowrap rounded-lg border border-slate-700 bg-slate-900 px-1.5 py-1 text-white shadow-xl"
          >
            <span
              data-drag-handle=""
              className="cursor-grab px-1 text-slate-400 hover:text-white active:cursor-grabbing"
              title="Tarik untuk memindahkan gambar"
            >
              <GripVertical className="h-3.5 w-3.5" />
            </span>

            <button
              type="button"
              onClick={() => updateAttributes({ align: 'left' })}
              className={`rounded p-1 ${align === 'left' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
              title="Rata Kiri"
            >
              <AlignLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => updateAttributes({ align: 'center' })}
              className={`rounded p-1 ${align === 'center' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
              title="Rata Tengah"
            >
              <AlignCenter className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => updateAttributes({ align: 'right' })}
              className={`rounded p-1 ${align === 'right' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
              title="Rata Kanan"
            >
              <AlignRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => updateAttributes({ align: 'float-left' })}
              className={`rounded p-1 ${align === 'float-left' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
              title="Mengapung di Kiri Teks"
            >
              <PanelLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => updateAttributes({ align: 'float-right' })}
              className={`rounded p-1 ${align === 'float-right' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
              title="Mengapung di Kanan Teks"
            >
              <PanelRight className="h-3.5 w-3.5" />
            </button>

            <span className="mx-1 h-4 w-px bg-slate-700" />

            {[64, 88, 120, 160].map((px) => (
              <button
                key={px}
                type="button"
                onClick={() => updateAttributes({ width: `${px}px` })}
                className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                  width === `${px}px` ? 'bg-amber-500 text-slate-950' : 'text-slate-200 hover:bg-slate-700'
                }`}
                title={`Ubah lebar ke ${px}px`}
              >
                {px}
              </button>
            ))}

            <span className="mx-1 h-4 w-px bg-slate-700" />

            <button
              type="button"
              onClick={deleteNode}
              className="rounded p-1 text-red-400 hover:bg-red-500/20 hover:text-red-300"
              title="Hapus Gambar"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <img
          ref={imgRef}
          src={src}
          alt={alt || ''}
          draggable={false}
          style={{
            width: activeWidth,
            height: 'auto',
            maxHeight: activeWidth ? 'none' : '5rem',
            display: 'block',
            cursor: 'grab',
          }}
        />

        {/* Badge ukuran saat sedang di-resize */}
        {resizingWidth && (
          <div className="pointer-events-none absolute bottom-1 right-1 rounded bg-slate-900/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
            {resizingWidth}px
          </div>
        )}

        {/* 4 Corner Drag-Resize Handles */}
        {selected && (
          <>
            <div
              onMouseDown={(e) => startResize(e, 'top-left')}
              className="absolute -left-1.5 -top-1.5 h-3 w-3 cursor-nwse-resize rounded-full border-2 border-white bg-blue-600 shadow"
              title="Tarik untuk ubah ukuran"
            />
            <div
              onMouseDown={(e) => startResize(e, 'top-right')}
              className="absolute -right-1.5 -top-1.5 h-3 w-3 cursor-nesw-resize rounded-full border-2 border-white bg-blue-600 shadow"
              title="Tarik untuk ubah ukuran"
            />
            <div
              onMouseDown={(e) => startResize(e, 'bottom-left')}
              className="absolute -bottom-1.5 -left-1.5 h-3 w-3 cursor-nesw-resize rounded-full border-2 border-white bg-blue-600 shadow"
              title="Tarik untuk ubah ukuran"
            />
            <div
              onMouseDown={(e) => startResize(e, 'bottom-right')}
              className="absolute -bottom-1.5 -right-1.5 h-3 w-3 cursor-nwse-resize rounded-full border-2 border-white bg-blue-600 shadow"
              title="Tarik untuk ubah ukuran"
            />
          </>
        )}
      </div>
    </NodeViewWrapper>
  );
}

export const ResizableImage = Image.extend({
  inline: false,
  group: 'block',
  draggable: true,

  addAttributes() {
    return {
      ...this.parent?.(),
      width: {
        default: null,
        parseHTML: (element) => {
          const styleWidth = element.style?.width;
          return styleWidth || element.getAttribute('width') || null;
        },
        renderHTML: () => ({}),
      },
      align: {
        default: 'center',
        parseHTML: (element) => {
          const dataAlign = element.getAttribute('data-align');
          if (dataAlign) return dataAlign;
          const style = element.getAttribute('style') || '';
          if (style.includes('float: left') || style.includes('float:left')) return 'float-left';
          if (style.includes('float: right') || style.includes('float:right')) return 'float-right';
          if (style.includes('margin-left: auto') && !style.includes('margin-right: auto')) return 'right';
          const parentAlign = element.parentElement?.style?.textAlign;
          if (parentAlign === 'left' || parentAlign === 'right' || parentAlign === 'center') {
            return parentAlign;
          }
          return 'center';
        },
        renderHTML: () => ({}),
      },
    };
  },

  renderHTML({ HTMLAttributes, node }) {
    const { width, align } = node.attrs;
    const styleParts = ['height: auto', 'object-fit: contain'];
    if (width) {
      styleParts.push(`width: ${width}`);
      styleParts.push('max-height: none');
    } else {
      styleParts.push('max-height: 8.5rem');
    }

    if (align === 'float-left') {
      styleParts.push('float: left', 'margin: 0 1rem 0.5rem 0', 'display: block');
    } else if (align === 'float-right') {
      styleParts.push('float: right', 'margin: 0 0 0.5rem 1rem', 'display: block');
    } else if (align === 'left') {
      styleParts.push('display: block', 'margin: 0.25rem auto 0.25rem 0');
    } else if (align === 'right') {
      styleParts.push('display: block', 'margin: 0.25rem 0 0.25rem auto');
    } else {
      styleParts.push('display: block', 'margin: 0.25rem auto');
    }

    return [
      'img',
      mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, {
        'data-align': align || 'center',
        width: width || undefined,
        style: `${styleParts.join('; ')};`,
      }),
    ];
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableImageView);
  },
});

/**
 * NodeView interaktif untuk Blok Teks (Text Box / Kotak Teks):
 * - Bisa di-drag untuk dipindah-pindah.
 * - Bisa diatur lebar (40%, 50%, 75%, 100%), posisi (Kiri/Tengah/Kanan), bingkai (Garis/Putus/Polos),
 *   warna latar, dan padding dalam.
 */
function TextBoxView({ node, updateAttributes, selected, deleteNode }) {
  const {
    width = '100%',
    align = 'left',
    borderStyle = 'solid',
    bgColor = 'transparent',
    padding = '12px',
  } = node.attrs;

  const boxMarginStyle =
    align === 'center'
      ? { marginLeft: 'auto', marginRight: 'auto' }
      : align === 'right'
        ? { marginLeft: 'auto', marginRight: '0' }
        : { marginLeft: '0', marginRight: 'auto' };

  const borderCss =
    borderStyle === 'none'
      ? '1px dashed #cbd5e1'
      : borderStyle === 'dashed'
        ? '1px dashed #334155'
        : '1px solid #0f172a';

  return (
    <NodeViewWrapper
      className="group relative my-2"
      style={{ width, maxWidth: '100%', ...boxMarginStyle }}
    >
      {/* Bar kontrol Blok Teks (tampil saat hover atau aktif) */}
      <div
        contentEditable={false}
        className={`mb-1 flex flex-wrap items-center gap-1 rounded-t-lg border border-slate-300 bg-slate-800 px-2 py-1 text-[10px] text-white transition ${
          selected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        <span
          data-drag-handle=""
          className="inline-flex cursor-grab items-center gap-0.5 pr-1 font-bold text-amber-300 active:cursor-grabbing"
          title="Tarik untuk memindahkan Blok Teks"
        >
          <GripVertical className="h-3 w-3" />
          Blok Teks
        </span>

        <span className="h-3 w-px bg-slate-600" />

        {['40%', '50%', '75%', '100%'].map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => updateAttributes({ width: w })}
            className={`rounded px-1.5 py-0.5 font-semibold ${
              width === w ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'
            }`}
            title={`Lebar blok ${w}`}
          >
            {w}
          </button>
        ))}

        <span className="h-3 w-px bg-slate-600" />

        <button
          type="button"
          onClick={() => updateAttributes({ align: 'left' })}
          className={`rounded p-0.5 ${align === 'left' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
          title="Posisi Blok Kiri"
        >
          <AlignLeft className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={() => updateAttributes({ align: 'center' })}
          className={`rounded p-0.5 ${align === 'center' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
          title="Posisi Blok Tengah"
        >
          <AlignCenter className="h-3 w-3" />
        </button>
        <button
          type="button"
          onClick={() => updateAttributes({ align: 'right' })}
          className={`rounded p-0.5 ${align === 'right' ? 'bg-amber-500 text-slate-950' : 'hover:bg-slate-700'}`}
          title="Posisi Blok Kanan"
        >
          <AlignRight className="h-3 w-3" />
        </button>

        <span className="h-3 w-px bg-slate-600" />

        <button
          type="button"
          onClick={() =>
            updateAttributes({
              borderStyle: borderStyle === 'solid' ? 'dashed' : borderStyle === 'dashed' ? 'none' : 'solid',
            })
          }
          className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 hover:bg-slate-700"
          title="Ganti gaya garis bingkai (Garis / Putus-putus / Polos)"
        >
          {borderStyle === 'none' ? <BoxSelect className="h-3 w-3" /> : <Square className="h-3 w-3" />}
          <span>{borderStyle === 'solid' ? 'Garis' : borderStyle === 'dashed' ? 'Putus' : 'Polos'}</span>
        </button>

        <span className="h-3 w-px bg-slate-600" />

        {[
          { label: 'Transparan', value: 'transparent', swatch: '#ffffff' },
          { label: 'Abu Lembut', value: '#f8fafc', swatch: '#e2e8f0' },
          { label: 'Kuning Catatan', value: '#fefce8', swatch: '#fde047' },
          { label: 'Biru Lembut', value: '#eff6ff', swatch: '#bfdbfe' },
        ].map((bg) => (
          <button
            key={bg.value}
            type="button"
            onClick={() => updateAttributes({ bgColor: bg.value })}
            title={`Latar: ${bg.label}`}
            className={`h-3.5 w-3.5 rounded-full border ${
              bgColor === bg.value ? 'ring-2 ring-amber-400 border-white' : 'border-slate-400'
            }`}
            style={{ backgroundColor: bg.swatch }}
          />
        ))}

        <button
          type="button"
          onClick={() =>
            updateAttributes({
              padding: padding === '8px' ? '12px' : padding === '12px' ? '18px' : '8px',
            })
          }
          className="rounded px-1.5 py-0.5 hover:bg-slate-700"
          title="Ubah spasi dalam (padding)"
        >
          Spasi: {padding}
        </button>

        <button
          type="button"
          onClick={deleteNode}
          className="ml-auto rounded p-0.5 text-red-400 hover:bg-red-500/20"
          title="Hapus Blok Teks"
        >
          <Trash2 className="h-3 w-3" />
        </button>
      </div>

      <div
        className={`rounded-sm transition ${selected ? 'ring-2 ring-blue-500/70' : ''}`}
        style={{
          border: borderCss,
          backgroundColor: bgColor,
          padding,
          boxSizing: 'border-box',
        }}
      >
        <NodeViewContent />
      </div>
    </NodeViewWrapper>
  );
}

export const TextBox = Node.create({
  name: 'textBox',
  group: 'block',
  content: 'block+',
  draggable: true,
  defining: true,

  addAttributes() {
    return {
      width: {
        default: '100%',
        parseHTML: (el) => el.getAttribute('data-width') || el.style?.width || '100%',
      },
      align: {
        default: 'left',
        parseHTML: (el) => el.getAttribute('data-align') || 'left',
      },
      borderStyle: {
        default: 'solid',
        parseHTML: (el) => el.getAttribute('data-border') || 'solid',
      },
      bgColor: {
        default: 'transparent',
        parseHTML: (el) => el.getAttribute('data-bg') || 'transparent',
      },
      padding: {
        default: '12px',
        parseHTML: (el) => el.getAttribute('data-padding') || '12px',
      },
    };
  },

  parseHTML() {
    return [{ tag: 'div[data-text-box="true"]' }];
  },

  renderHTML({ node }) {
    const { width, align, borderStyle, bgColor, padding } = node.attrs;
    const marginCss =
      align === 'center'
        ? 'margin: 0.5rem auto'
        : align === 'right'
          ? 'margin: 0.5rem 0 0.5rem auto'
          : 'margin: 0.5rem auto 0.5rem 0';
    const borderCss =
      borderStyle === 'none'
        ? 'border: none'
        : borderStyle === 'dashed'
          ? 'border: 1px dashed #334155'
          : 'border: 1px solid #0f172a';

    return [
      'div',
      {
        class: 'tpl-text-box',
        'data-text-box': 'true',
        'data-width': width,
        'data-align': align,
        'data-border': borderStyle,
        'data-bg': bgColor,
        'data-padding': padding,
        style: `width: ${width}; max-width: 100%; box-sizing: border-box; ${marginCss}; ${borderCss}; background-color: ${bgColor}; padding: ${padding};`,
      },
      0,
    ];
  },

  addCommands() {
    return {
      insertTextBox:
        (attrs = {}) =>
        ({ commands }) =>
          commands.insertContent({
            type: this.name,
            attrs: {
              width: '100%',
              align: 'left',
              borderStyle: 'solid',
              bgColor: 'transparent',
              padding: '12px',
              ...attrs,
            },
            content: [{ type: 'paragraph', content: [{ type: 'text', text: 'Ketik isi blok teks di sini...' }] }],
          }),
    };
  },

  addNodeView() {
    return ReactNodeViewRenderer(TextBoxView);
  },
});

/**
 * Ekstensi Spasi Baris (line-height) & Margin Paragraf (margin-top, margin-bottom, margin-left/indent)
 * pada paragraph dan heading.
 */
export const ParagraphSpacing = Extension.create({
  name: 'paragraphSpacing',

  addGlobalAttributes() {
    return [
      {
        types: ['paragraph', 'heading'],
        attributes: {
          lineHeight: {
            default: null,
            parseHTML: (el) => el.style?.lineHeight || null,
            renderHTML: (attrs) => (attrs.lineHeight ? { style: `line-height: ${attrs.lineHeight}` } : {}),
          },
          marginTop: {
            default: null,
            parseHTML: (el) => el.style?.marginTop || null,
            renderHTML: (attrs) => (attrs.marginTop ? { style: `margin-top: ${attrs.marginTop}` } : {}),
          },
          marginBottom: {
            default: null,
            parseHTML: (el) => el.style?.marginBottom || null,
            renderHTML: (attrs) => (attrs.marginBottom ? { style: `margin-bottom: ${attrs.marginBottom}` } : {}),
          },
          marginLeft: {
            default: null,
            parseHTML: (el) => el.style?.marginLeft || null,
            renderHTML: (attrs) => (attrs.marginLeft ? { style: `margin-left: ${attrs.marginLeft}` } : {}),
          },
        },
      },
    ];
  },

  addCommands() {
    const updateBlockAttr = (attrName, value) => ({ commands }) => {
      const okParagraph = commands.updateAttributes('paragraph', { [attrName]: value });
      const okHeading = commands.updateAttributes('heading', { [attrName]: value });
      return okParagraph || okHeading;
    };

    return {
      setLineHeight: (value) => updateBlockAttr('lineHeight', value || null),
      setMarginTop: (value) => updateBlockAttr('marginTop', value || null),
      setMarginBottom: (value) => updateBlockAttr('marginBottom', value || null),
      increaseIndent:
        () =>
        ({ editor, commands }) => {
          const current =
            editor.getAttributes('paragraph').marginLeft ||
            editor.getAttributes('heading').marginLeft ||
            '0px';
          const px = Math.min(180, (parseInt(current, 10) || 0) + 20);
          return (
            commands.updateAttributes('paragraph', { marginLeft: `${px}px` }) ||
            commands.updateAttributes('heading', { marginLeft: `${px}px` })
          );
        },
      decreaseIndent:
        () =>
        ({ editor, commands }) => {
          const current =
            editor.getAttributes('paragraph').marginLeft ||
            editor.getAttributes('heading').marginLeft ||
            '0px';
          const px = Math.max(0, (parseInt(current, 10) || 0) - 20);
          const next = px > 0 ? `${px}px` : null;
          return (
            commands.updateAttributes('paragraph', { marginLeft: next }) ||
            commands.updateAttributes('heading', { marginLeft: next })
          );
        },
    };
  },
});

export const DYNAMIC_TABLE_META = {
  tabel_pegawai: { jenis: 'surat_tugas', label: 'Tabel Daftar Personel' },
  tabel_spd: { jenis: 'spd', label: 'Tabel SPD (Baris 1–10)' },
  tabel_lampiran_spd: { jenis: 'lampiran_spd', label: 'Tabel Lampiran Matriks SPD' },
  tabel_visum: { jenis: 'visum', label: 'Tabel Visum Rampungan (I–VI)' },
  tabel_rincian_biaya: { jenis: 'rpd', label: 'Tabel Rincian Biaya (RPD)' },
  tabel_nominatif: { jenis: 'nominatif', label: 'Tabel Daftar Nominatif' },
  tabel_pengeluaran_riil: { jenis: 'pengeluaran_riil', label: 'Tabel Pengeluaran Riil (DPR)' },
};

const sampleTableCache = {};
function getSampleTableHtml(token) {
  if (sampleTableCache[token]) return sampleTableCache[token];
  const meta = DYNAMIC_TABLE_META[token];
  if (!meta) return '';
  const ctx = buildSamplePreviewContext(meta.jenis);
  const html = ctx?.blocks?.[token] || '';
  sampleTableCache[token] = html;
  return html;
}

function DynamicTableBlockView({ node, selected, deleteNode }) {
  const token = node.attrs.token;
  const meta = DYNAMIC_TABLE_META[token] || { label: `Tabel ${token}` };
  const sampleHtml = getSampleTableHtml(token);

  return (
    <NodeViewWrapper
      className={`group relative my-2 rounded transition ${
        selected
          ? 'ring-2 ring-amber-500 ring-offset-2'
          : 'hover:ring-1 hover:ring-amber-400/80'
      }`}
      data-drag-handle=""
      contentEditable={false}
    >
      <div
        className={`flex items-center justify-between gap-2 rounded-t border border-b-0 px-2 py-1 text-[10px] font-semibold transition ${
          selected
            ? 'border-amber-400 bg-amber-50 text-amber-900'
            : 'border-slate-200 bg-slate-50/90 text-slate-600'
        }`}
      >
        <div className="flex items-center gap-1.5">
          <span
            data-drag-handle=""
            className="cursor-grab text-slate-400 hover:text-slate-700 active:cursor-grabbing"
            title="Tarik untuk memindahkan posisi tabel"
          >
            <GripVertical className="h-3.5 w-3.5" />
          </span>
          <span>{meta.label}</span>
          <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[9.5px] text-slate-500 border border-slate-200">
            {`{{${token}}}`}
          </span>
          <span className="hidden sm:inline text-[9.5px] font-normal text-slate-500">
            • Data terisi otomatis saat cetak
          </span>
        </div>
        <button
          type="button"
          onClick={deleteNode}
          className="rounded p-0.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
          title="Hapus blok tabel ini"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <div
        className="pointer-events-none select-none overflow-x-auto bg-white"
        dangerouslySetInnerHTML={{ __html: sampleHtml }}
      />
    </NodeViewWrapper>
  );
}

export const DynamicTableBlock = Node.create({
  name: 'dynamicTableBlock',
  group: 'block',
  atom: true,
  draggable: true,
  priority: 1000,

  addAttributes() {
    return {
      token: {
        default: 'tabel_pegawai',
      },
    };
  },

  parseHTML() {
    return [
      {
        tag: 'p',
        priority: 1000,
        getAttrs: (element) => {
          if (!element || element.children?.length > 0) return false;
          const text = (element.textContent || '').trim();
          const match = text.match(/^\{\{\s*(tabel_[a-z_]+)\s*\}\}$/i);
          if (!match) return false;
          const key = match[1].toLowerCase();
          if (!DYNAMIC_TABLE_META[key]) return false;
          return { token: key };
        },
      },
    ];
  },

  renderHTML({ node }) {
    return ['p', {}, `{{${node.attrs.token}}}`];
  },

  addNodeView() {
    return ReactNodeViewRenderer(DynamicTableBlockView);
  },
});
