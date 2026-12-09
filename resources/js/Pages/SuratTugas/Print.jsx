import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Printer, ArrowLeft, FileText } from 'lucide-react';
import { formatDate } from './Partials/printHelpers';
import SuratTugasSheet from './Partials/SuratTugasSheet';
import SpdSheet from './Partials/SpdSheet';
import LampiranMatriksSheet from './Partials/LampiranMatriksSheet';
import VisumRampunganSheet from './Partials/VisumRampunganSheet';
import RpdSheet from './Partials/RpdSheet';
import DaftarNominatifSheet from './Partials/DaftarNominatifSheet';
import { TEMPLATE_DOCUMENT_STYLES } from '@/Utils/templateRenderer';

export default function Print({ suratTugas, kapus = {}, ppk = {}, bendahara = {}, activeTemplates = {} }) {
  const initialDoc = (() => {
    if (typeof window === 'undefined') return 'st';
    const param = new URLSearchParams(window.location.search).get('doc');
    return ['st', 'spd', 'lampiran', 'visum', 'rpd', 'nominatif'].includes(param) ? param : 'st';
  })();
  const [activeDocument, setActiveDocument] = useState(initialDoc);
  const pegawaiList = Array.isArray(suratTugas.pegawai_list) ? suratTugas.pegawai_list : [];
  const tujuanPerjalanan = [
    suratTugas.tempat_tujuan,
    suratTugas.kategori_perjalanan === 'LUAR_NEGERI' ? suratTugas.negara_tujuan : null,
  ]
    .filter(Boolean)
    .join(', ') || '-';

  const tuDraft = suratTugas.draft_data?.tu || {};
  const nomorST = suratTugas.nomor_st || tuDraft.nomor_st || '-';
  const nomorSPD = suratTugas.nomor_spd || tuDraft.nomor_spd || '-';
  const tanggalSuratRaw = suratTugas.tanggal_surat || tuDraft.tanggal_surat;
  const tanggalSurat = formatDate(tanggalSuratRaw);
  const tanggalBerangkat = formatDate(suratTugas.tanggal_berangkat);
  const tanggalKembali = formatDate(suratTugas.tanggal_kembali);
  const ppkNama = ppk?.nama || suratTugas.ppk_nama_snapshot || '-';
  const ppkNip = ppk?.nip || suratTugas.ppk_nip_snapshot || '-';
  const tahunAnggaran = tanggalSuratRaw?.slice(0, 4) || suratTugas.tanggal_berangkat?.slice(0, 4) || '-';

  const documentTabs = [
    { id: 'st', label: '1. Surat Tugas (ST)' },
    { id: 'spd', label: '2. SPD Lembar 1' },
    { id: 'lampiran', label: '3. Lampiran Matriks SPD' },
    { id: 'visum', label: '4. Lembar Visum Rampungan' },
    { id: 'rpd', label: '5. RPD (Rincian Biaya)' },
    { id: 'nominatif', label: '6. Daftar Nominatif' },
  ];

  const commonProps = {
    suratTugas,
    pegawaiList,
    nomorST,
    nomorSPD,
    tanggalSurat,
    tanggalSuratRaw,
    tanggalBerangkat,
    tanggalKembali,
    tujuanPerjalanan,
    tahunAnggaran,
    ppkNama,
    ppkNip,
    kapusNama: kapus?.nama,
    kapusNip: kapus?.nip,
    bendaharaNama: bendahara?.nama || suratTugas.bendahara_nama_snapshot || null,
    bendaharaNip: bendahara?.nip || suratTugas.bendahara_nip_snapshot || null,
  };

  const docToTemplateKey = {
    st: 'surat_tugas',
    spd: 'spd',
    lampiran: 'lampiran_spd',
    visum: 'visum',
    rpd: 'rpd',
    nominatif: 'nominatif',
  };
  const activeCustomTemplate = activeTemplates?.[docToTemplateKey[activeDocument]] || null;
  const isLandscapeDoc = activeCustomTemplate?.orientasi
    ? activeCustomTemplate.orientasi === 'landscape'
    : activeDocument === 'lampiran' || activeDocument === 'nominatif';

  const exportWordDocument = () => {
    const sheetSelectors = {
      st: '.print-sheet-st',
      spd: '.print-sheet-spd',
      lampiran: '.print-sheet-lampiran',
      visum: '.print-sheet-visum',
      rpd: '.print-sheet-rpd',
      nominatif: '.print-sheet-lampiran',
    };
    const sheets = Array.from(document.querySelectorAll(sheetSelectors[activeDocument]))
      .filter((sheet) => !sheet.classList.contains('hidden') && sheet.getClientRects().length > 0);

    if (sheets.length === 0) {
      window.alert('Dokumen yang dipilih belum tersedia untuk diunduh.');
      return;
    }

    const textStyleProperties = [
      'background-color',
      'border-collapse',
      'border-spacing',
      'border-top',
      'border-right',
      'border-bottom',
      'border-left',
      'color',
      'font-family',
      'font-size',
      'font-style',
      'font-weight',
      'letter-spacing',
      'line-height',
      'list-style-type',
      'margin-bottom',
      'margin-left',
      'margin-right',
      'margin-top',
      'padding-bottom',
      'padding-left',
      'padding-right',
      'padding-top',
      'text-align',
      'text-decoration',
      'text-indent',
      'text-transform',
      'vertical-align',
      'white-space',
    ];
    const toWordUnits = (value) => value.replace(/(-?\d*\.?\d+)px/g, (_, pixels) => `${Number(pixels) * 0.75}pt`);
    const sheetsHtml = sheets.map((sheet) => {
      const clone = sheet.cloneNode(true);
      const originalElements = [sheet, ...sheet.querySelectorAll('*')];
      const clonedElements = [clone, ...clone.querySelectorAll('*')];

      originalElements.forEach((element, index) => {
        const computedStyle = window.getComputedStyle(element);
        const clonedElement = clonedElements[index];

        textStyleProperties.forEach((property) => {
          const value = computedStyle.getPropertyValue(property);
          if (value) {
            clonedElement.style.setProperty(property, toWordUnits(value));
          }
        });

        if (element instanceof HTMLImageElement) {
          const imageBounds = element.getBoundingClientRect();
          clonedElement.style.width = `${(imageBounds.width / 96).toFixed(2)}in`;
          clonedElement.style.height = `${(imageBounds.height / 96).toFixed(2)}in`;
        }
      });

      clone.querySelectorAll('.no-print, .surat-tugas-right-mark').forEach((element) => element.remove());
      clone.style.margin = '0';
      clone.style.padding = activeDocument === 'st' ? '15mm 20mm' : '0.58in';
      clone.style.width = 'auto';
      clone.style.maxWidth = 'none';
      clone.style.boxSizing = 'border-box';
      clone.style.boxShadow = 'none';
      clone.style.border = '0';

      const signature = clone.querySelector('.surat-tugas-signature');
      const signatureDetails = signature?.firstElementChild;
      if (signature && signatureDetails) {
        const sourceSignatureSpacer = sheet.querySelector('.surat-tugas-signature [class~="h-24"]');
        const signatureSpacer = signatureDetails.querySelector('[class~="h-24"]');
        const spacerHeight = sourceSignatureSpacer?.getBoundingClientRect().height || 0;
        if (signatureSpacer && spacerHeight > 0) {
          const wordSpacerHeight = `${(spacerHeight / 96).toFixed(2)}in`;
          signatureSpacer.innerHTML = '&nbsp;';
          signatureSpacer.style.height = wordSpacerHeight;
          signatureSpacer.style.minHeight = wordSpacerHeight;
          signatureSpacer.style.lineHeight = wordSpacerHeight;
          signatureSpacer.style.fontSize = '1pt';
          signatureSpacer.style.setProperty('mso-line-height-rule', 'exactly');
        }

        const signatureTable = document.createElement('table');
        const signatureRow = signatureTable.insertRow();
        const signatureCell = signatureRow.insertCell();
        const signatureBlockTable = document.createElement('table');
        const signatureBlockCell = signatureBlockTable.insertRow().insertCell();

        signatureTable.setAttribute('role', 'presentation');
        signatureTable.setAttribute('width', '85%');
        signatureTable.setAttribute('align', 'center');
        signatureTable.style.width = '85%';
        signatureTable.style.marginLeft = 'auto';
        signatureTable.style.marginRight = 'auto';
        signatureTable.style.borderCollapse = 'collapse';
        signatureTable.style.border = '0';
        signatureCell.setAttribute('align', 'right');
        signatureCell.style.padding = '0';
        signatureCell.style.border = '0';
        signatureBlockTable.setAttribute('width', '288');
        signatureBlockTable.setAttribute('align', 'right');
        signatureBlockTable.setAttribute('cellpadding', '0');
        signatureBlockTable.setAttribute('cellspacing', '0');
        signatureBlockTable.setAttribute('border', '0');
        signatureBlockTable.style.width = '76.2mm';
        signatureBlockTable.style.borderCollapse = 'collapse';
        signatureBlockCell.setAttribute('align', 'left');
        signatureBlockCell.style.padding = '0';
        signatureBlockCell.style.border = '0';
        signatureDetails.style.width = '100%';
        signatureDetails.style.margin = '0';
        signatureDetails.style.textAlign = 'left';
        signatureBlockCell.appendChild(signatureDetails);
        signatureCell.appendChild(signatureBlockTable);
        signature.replaceChildren(signatureTable);
        signature.style.display = 'block';
        signature.style.width = '100%';
      }

      clone.querySelectorAll('img').forEach((image) => {
        image.src = new URL(image.getAttribute('src'), window.location.href).href;
      });

      const sourceTables = Array.from(sheet.querySelectorAll('table'));
      const clonedTables = Array.from(clone.querySelectorAll('table'));
      sourceTables.forEach((table, index) => {
        const clonedTable = clonedTables[index];
        const sourceFirstRow = table.rows[0];
        const clonedFirstRow = clonedTable?.rows[0];
        const tableWidth = table.getBoundingClientRect().width;

        if (!clonedTable) {
          return;
        }

        clonedTable.style.width = '100%';
        clonedTable.setAttribute('width', '100%');
        clonedTable.style.maxWidth = '100%';
        clonedTable.style.tableLayout = 'fixed';
        clonedTable.style.borderCollapse = 'collapse';
        clonedTable.style.wordWrap = 'break-word';

        if (table.classList.contains('surat-tugas-personnel-table')) {
          clonedTable.style.width = '85%';
          clonedTable.setAttribute('width', '85%');
          clonedTable.setAttribute('align', 'center');
          clonedTable.style.marginLeft = 'auto';
          clonedTable.style.marginRight = 'auto';
        }

        if (sourceFirstRow && clonedFirstRow && tableWidth > 0) {
          const sourceCells = Array.from(sourceFirstRow.cells);
          if (sourceCells.every((cell) => cell.colSpan === 1)) {
            const columnWidths = sourceCells.map((cell) => {
              const cellWidth = cell.getBoundingClientRect().width;
              return cellWidth > 0 ? (cellWidth / tableWidth) * 100 : 0;
            });

            if (columnWidths.every((width) => width > 0)) {
              const columnGroup = clonedTable.querySelector('colgroup') || document.createElement('colgroup');
              columnGroup.replaceChildren(...columnWidths.map((width) => {
                const column = document.createElement('col');
                const percentage = `${width.toFixed(2)}%`;
                column.setAttribute('width', percentage);
                column.style.width = percentage;
                return column;
              }));
              clonedTable.insertBefore(columnGroup, clonedTable.firstChild);
            }
          }
        }
      });

      clone.querySelectorAll('.surat-tugas-word-indented').forEach((paragraph) => {
        paragraph.style.marginLeft = '7.5%';
        paragraph.style.marginRight = '7.5%';
      });

      clone.querySelectorAll('ol.surat-tugas-word-indented').forEach((list) => {
        const wordListTable = document.createElement('table');
        const listItems = Array.from(list.children).filter((item) => item.tagName === 'LI');
        const listTextProperties = [
          'color',
          'font-family',
          'font-size',
          'font-style',
          'font-weight',
          'letter-spacing',
          'line-height',
          'text-align',
          'text-decoration',
          'text-transform',
          'white-space',
        ];

        wordListTable.setAttribute('role', 'presentation');
        wordListTable.setAttribute('width', '85%');
        wordListTable.setAttribute('align', 'center');
        wordListTable.setAttribute('cellpadding', '0');
        wordListTable.setAttribute('cellspacing', '0');
        wordListTable.setAttribute('border', '0');
        wordListTable.style.width = '85%';
        wordListTable.style.marginLeft = 'auto';
        wordListTable.style.marginRight = 'auto';
        wordListTable.style.borderCollapse = 'collapse';
        listTextProperties.forEach((property) => {
          const value = list.style.getPropertyValue(property);
          if (value) {
            wordListTable.style.setProperty(property, value);
          }
        });

        listItems.forEach((item, index) => {
          const row = wordListTable.insertRow();
          const numberCell = row.insertCell();
          const textCell = row.insertCell();
          listTextProperties.forEach((property) => {
            const value = item.style.getPropertyValue(property);
            if (value) {
              numberCell.style.setProperty(property, value);
              textCell.style.setProperty(property, value);
            }
          });

          numberCell.setAttribute('width', '30');
          numberCell.style.width = '8mm';
          numberCell.style.padding = '0 1mm 0 2mm';
          numberCell.style.verticalAlign = 'top';
          numberCell.style.whiteSpace = 'nowrap';
          numberCell.textContent = `${index + 1}.`;
          textCell.style.padding = '0';
          textCell.style.verticalAlign = 'top';
          while (item.firstChild) {
            textCell.appendChild(item.firstChild);
          }
        });

        list.replaceWith(wordListTable);
      });

      return clone.outerHTML;
    }).join('<br style="page-break-before: always; mso-break-type: page;" />');

    const pageSize = isLandscapeDoc ? '11.69in 8.27in' : '8.27in 11.69in';
    const wordHtml = `<!DOCTYPE html>
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="utf-8" />
          <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
          <style>
            @page WordSection1 { size: ${pageSize}; margin: 0; mso-page-orientation: ${isLandscapeDoc ? 'landscape' : 'portrait'}; }
            div.WordSection1 { page: WordSection1; }
            body { margin: 0; padding: 0; font-family: Arial, sans-serif; color: #111827; }
            table { border-collapse: collapse; }
          </style>
        </head>
        <body><div class="WordSection1">${sheetsHtml}</div></body>
      </html>`;
    const file = new Blob(['\ufeff', wordHtml], { type: 'application/msword;charset=utf-8' });
    const downloadUrl = URL.createObjectURL(file);
    const downloadLink = document.createElement('a');
    const safeNumber = String(nomorST || 'surat-tugas').replace(/[<>:"/\\|?*\u0000-\u001F]/g, '-');

    downloadLink.href = downloadUrl;
    downloadLink.download = `surat-tugas-${activeDocument}-${safeNumber}.doc`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
  };

  return (
    <div className="print-document-flow min-h-screen bg-slate-200 font-sans text-black">
      <Head title={`Pratinjau ST & SPD - ${nomorST}`} />
      <style>{`
        ${TEMPLATE_DOCUMENT_STYLES}
        @media screen {
          .print-preview-sheet table td,
          .print-preview-sheet table th {
            padding: 0.6rem !important;
          }
          .print-sheet-lampiran {
            box-sizing: border-box;
            padding: 10mm;
          }
          .print-sheet-visum {
            box-sizing: border-box;
            padding: 15mm 20mm;
          }
          .print-sheet-lampiran .lampiran-date {
            padding-right: 0.15rem !important;
            padding-left: 0.15rem !important;
          }
        }
        .spd-brand img { width: auto; height: 8.5rem; object-fit: contain; }
        .spd-annex { margin-left: 5mm; font-size: 5.5pt; line-height: 1.2; }
        .visum-entry-cell { position: relative; }
        .visum-signature { position: absolute; right: 0; bottom: 2mm; left: 0; display: flex; flex-direction: column; align-items: center; white-space: nowrap; }
        .visum-signature-brackets { display: flex; width: 100%; height: 6mm; align-items: flex-end; justify-content: space-between; padding: 0 12mm; line-height: 1; }
        .visum-signature-nip { margin: 1mm 0 0; line-height: 1; }
        .visum-ppk-cell { position: relative; }
        .visum-ppk-signature { position: absolute; right: 2mm; bottom: 2mm; left: 2mm; text-align: center; line-height: 1.15; }
        .print-sheet-st, .print-sheet-spd, .print-sheet-visum, .print-sheet-rpd {
          box-sizing: border-box;
          width: 100%;
          max-width: 210mm;
          margin: 1.5rem auto;
          background: white;
          border: 1px solid #cbd5e1;
          box-shadow: 0 20px 25px -5px rgb(15 23 42 / 0.12);
          font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
        }
        .print-sheet-lampiran {
          box-sizing: border-box;
          width: 100%;
          max-width: 297mm;
          margin: 1.5rem auto;
          background: white;
          border: 1px solid #cbd5e1;
          box-shadow: 0 20px 25px -5px rgb(15 23 42 / 0.12);
          font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
        }
        @media print {
          @page {
            size: ${activeDocument === 'st' ? (isLandscapeDoc ? 'landscape' : 'portrait') : (isLandscapeDoc ? 'A4 landscape' : 'A4 portrait')};
            margin: ${activeDocument === 'nominatif' ? '10mm' : activeDocument === 'rpd' ? '12mm 14mm' : '0'};
          }
          @page surat-tugas { size: ${isLandscapeDoc ? 'landscape' : 'portrait'}; margin: 0; }
          @page spd { size: ${isLandscapeDoc ? 'A4 landscape' : 'A4 portrait'}; margin: 0; }
          @page lampiran { size: A4 landscape; margin: 0; }
          @page visum { size: A4 portrait; margin: 0; }
          @page rpd { size: A4 portrait; margin: 12mm 14mm; }
          html, body {
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }
          .no-print { display: none !important; }
          .hidden,
          .print-sheet-st.hidden,
          .print-sheet-spd.hidden,
          .print-sheet-lampiran.hidden,
          .print-sheet-visum.hidden,
          .print-sheet-rpd.hidden,
          .spd-document.hidden,
          div.hidden,
          section.hidden {
            display: none !important;
          }
          .print-document-flow {
            display: block !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            background: white !important;
          }
          .print-sheet-st, .print-sheet-spd, .print-sheet-lampiran, .print-sheet-visum, .print-sheet-rpd {
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: 0 !important;
            font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
          }
          .print-sheet-st, .print-sheet-spd, .print-sheet-visum {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .print-sheet-st {
            page: surat-tugas;
            box-sizing: border-box;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 15mm 20mm !important;
          }
          .surat-tugas-right-mark {
            right: 0 !important;
            top: 0 !important;
          }
          .print-sheet-spd {
            page: spd;
            box-sizing: border-box;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 15mm 20mm !important;
          }
          .print-sheet-rpd {
            page: rpd;
            width: 100% !important;
            page-break-after: always;
          }
          .print-sheet-rpd:last-child { page-break-after: auto; }
          .print-sheet-lampiran {
            page: lampiran;
            box-sizing: border-box;
            width: 297mm !important;
            max-width: 297mm !important;
            padding: 10mm 12mm !important;
          }
          .print-sheet-visum {
            page: visum;
            box-sizing: border-box;
            width: 210mm !important;
            max-width: 210mm !important;
            min-height: 297mm;
            padding: 15mm 20mm !important;
          }
          .spd-document:not(.hidden) {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 2mm;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            height: 262mm;
            max-height: 262mm;
            overflow: hidden;
            font-size: 7.8pt;
            line-height: 1.05;
          }
          .spd-document > :not([hidden]) ~ :not([hidden]) { margin-top: 0 !important; }
          .spd-letterhead { height: 36mm; flex: 0 0 36mm; }
          .spd-brand { display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1; }
          .spd-info { min-height: 11mm; flex: 0 0 11mm; }
          .spd-title { min-height: 8mm; flex: 0 0 8mm; padding: 0 !important; }
          .spd-title h2 { font-size: 11pt; font-weight: 700; }
          .spd-table { width: 100%; min-height: 0; flex: 1 1 0; table-layout: fixed; font-size: 7pt; line-height: 1.05; }
          .spd-table td { padding: 0.5mm !important; line-height: 1 !important; }
          .spd-table .h-20 { height: auto !important; min-height: 7mm; }
          .spd-footer { height: 34mm; min-height: 34mm; flex: 0 0 34mm; padding-top: 0.5mm !important; }
          .spd-footer .space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 1mm !important; }
          .spd-stamp-space { height: 14mm !important; min-height: 14mm; flex: 0 0 14mm; }
          .spd-stamp-space .border-dashed { width: 14mm; height: 14mm; font-size: 5pt; }
          .print-page-break { display: none !important; }
          .print-hide-border { border: 0 !important; }
        }
      `}</style>

      {/* Top Floating Control Bar (Hidden on Print) */}
      <div className="no-print bg-[#0F2C59] text-white p-4 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link
            href={`/surat-tugas/${suratTugas.id}`}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Ruang Kerja</span>
          </Link>

          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={exportWordDocument}
              className="flex items-center space-x-2 rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-emerald-400"
              title="Unduh dokumen aktif sebagai file Word"
              aria-label="Unduh dokumen aktif sebagai Word"
            >
              <FileText className="h-4 w-4" />
              <span>Unduh Word</span>
            </button>
            <button
              onClick={() => window.print()}
              className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-xl shadow-lg transition flex items-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak Dokumen Ini / Simpan PDF</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation (Hidden on Print) */}
      <div className="no-print mx-auto mb-4 flex w-full max-w-5xl gap-2 overflow-x-auto border-b border-slate-300 px-4">
        {documentTabs.map((document) => (
          <button
            key={document.id}
            type="button"
            role="tab"
            aria-selected={activeDocument === document.id}
            onClick={() => setActiveDocument(document.id)}
            className={`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${
              activeDocument === document.id
                ? 'border-[#0F2C59] bg-[#0F2C59] text-white'
                : 'border-transparent bg-slate-200 text-slate-700 hover:bg-slate-300'
            }`}
          >
            {document.label}
          </button>
        ))}
      </div>

      {/* 1. SURAT TUGAS (ST) */}
      <SuratTugasSheet
        {...commonProps}
        customTemplate={activeTemplates?.surat_tugas || null}
        isActive={activeDocument === 'st'}
      />

      {/* 2. SURAT PERJALANAN DINAS (SPD LEMBAR 1) */}
      <SpdSheet
        {...commonProps}
        customTemplate={activeTemplates?.spd || null}
        isActive={activeDocument === 'spd'}
      />

      {/* 3. LAMPIRAN MATRIKS SPD */}
      <LampiranMatriksSheet
        {...commonProps}
        customTemplate={activeTemplates?.lampiran_spd || null}
        isActive={activeDocument === 'lampiran'}
      />

      {/* 4. VISUM RAMPUNGAN */}
      <VisumRampunganSheet
        {...commonProps}
        customTemplate={activeTemplates?.visum || null}
        isActive={activeDocument === 'visum'}
      />

      {/* 5. RPD (RINCIAN BIAYA PERJALANAN DINAS) */}
      <RpdSheet
        {...commonProps}
        customTemplate={activeTemplates?.rpd || null}
        isActive={activeDocument === 'rpd'}
      />

      {/* 6. DAFTAR NOMINATIF BIAYA PERJALANAN DINAS */}
      <DaftarNominatifSheet
        {...commonProps}
        customTemplate={activeTemplates?.nominatif || null}
        isActive={activeDocument === 'nominatif'}
      />
    </div>
  );
}
