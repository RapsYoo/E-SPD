import React, { useEffect, useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Printer, ArrowLeft, FileText, FileSpreadsheet, Layers } from 'lucide-react';
import { formatDate } from './Partials/printHelpers';
import SuratTugasSheet from './Partials/SuratTugasSheet';
import SpdSheet from './Partials/SpdSheet';
import LampiranMatriksSheet from './Partials/LampiranMatriksSheet';
import VisumRampunganSheet from './Partials/VisumRampunganSheet';
import RpdSheet from './Partials/RpdSheet';
import DaftarNominatifSheet from './Partials/DaftarNominatifSheet';
import { TEMPLATE_DOCUMENT_STYLES } from '@/Utils/templateRenderer';
import { exportAllSuratTugasWord, exportSuratTugasWord } from '@/Utils/wordExporter';
import { exportAllSuratTugasExcel, exportSuratTugasExcel } from '@/Utils/excelExporter';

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

  const [exportingWord, setExportingWord] = useState(false);
  const [exportingAllWord, setExportingAllWord] = useState(false);
  const [exportingExcel, setExportingExcel] = useState(false);
  const [exportingAllExcel, setExportingAllExcel] = useState(false);
  const [printAllMode, setPrintAllMode] = useState(false);

  useEffect(() => {
    if (!printAllMode) return undefined;

    const handleAfterPrint = () => setPrintAllMode(false);
    window.addEventListener('afterprint', handleAfterPrint);

    const timer = window.setTimeout(() => {
      window.print();
    }, 150);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [printAllMode]);

  const getVisibleRpdPegawaiIds = () => (
    activeDocument === 'rpd'
      ? Array.from(document.querySelectorAll('.print-sheet-rpd[data-pegawai-id]'))
          .map((el) => el.getAttribute('data-pegawai-id'))
          .filter(Boolean)
      : null
  );

  const exportWordDocument = async () => {
    if (exportingWord) return;
    setExportingWord(true);
    try {
      await exportSuratTugasWord({
        activeDocument,
        isLandscapeDoc,
        activeCustomTemplate,
        commonProps,
        visibleRpdPegawaiIds: getVisibleRpdPegawaiIds(),
      });
    } catch {
      window.alert('Gagal menyiapkan file Word. Silakan coba lagi.');
    } finally {
      setExportingWord(false);
    }
  };

  const exportAllWordDocuments = async () => {
    if (exportingAllWord) return;
    setExportingAllWord(true);
    try {
      await exportAllSuratTugasWord({
        activeTemplates,
        commonProps,
      });
    } catch {
      window.alert('Gagal menyiapkan paket Word lengkap. Silakan coba lagi.');
    } finally {
      setExportingAllWord(false);
    }
  };

  const exportExcelDocument = async () => {
    if (exportingExcel) return;
    setExportingExcel(true);
    try {
      await exportSuratTugasExcel({
        activeDocument,
        commonProps,
        visibleRpdPegawaiIds: getVisibleRpdPegawaiIds(),
      });
    } catch {
      window.alert('Gagal menyiapkan file Excel. Silakan coba lagi.');
    } finally {
      setExportingExcel(false);
    }
  };

  const exportAllExcelDocuments = async () => {
    if (exportingAllExcel) return;
    setExportingAllExcel(true);
    try {
      await exportAllSuratTugasExcel({ commonProps });
    } catch {
      window.alert('Gagal menyiapkan paket Excel lengkap. Silakan coba lagi.');
    } finally {
      setExportingAllExcel(false);
    }
  };

  const handlePrintAllPdf = () => {
    setPrintAllMode(true);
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
            size: ${activeDocument === 'st' ? (isLandscapeDoc ? 'A4 landscape' : 'A4 portrait') : (isLandscapeDoc ? 'A4 landscape' : 'A4 portrait')};
            margin: ${activeDocument === 'nominatif' ? '10mm' : activeDocument === 'rpd' ? '12mm 14mm' : '0'};
          }
          @page surat-tugas { size: ${isLandscapeDoc ? 'A4 landscape' : 'A4 portrait'}; margin: 0; }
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
            position: relative !important;
            box-sizing: border-box;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 15mm 20mm !important;
          }
          .surat-tugas-right-mark {
            position: absolute !important;
            right: 0 !important;
            top: 0 !important;
            width: 4mm !important;
            height: 230px !important;
            z-index: 9999 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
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
            overflow: visible;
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
          .spd-footer { height: 40mm; min-height: 40mm; flex: 0 0 40mm; padding-top: 0.5mm !important; }
          .spd-footer .space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 1mm !important; }
          .spd-stamp-space { height: 14mm !important; min-height: 14mm; flex: 0 0 14mm; }
          .spd-stamp-space .border-dashed { width: 14mm; height: 14mm; font-size: 5pt; }
          .print-page-break { display: none !important; }
          .print-hide-border { border: 0 !important; }
        }
      `}</style>

      {/* Top Floating Control Bar (Hidden on Print) */}
      <div className="no-print bg-[#0F2C59] text-white px-4 py-3 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <Link
            href={`/surat-tugas/${suratTugas.id}`}
            className="inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Ruang Kerja</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {/* Grup Aksi Dokumen Aktif */}
            <div className="flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 border border-white/15">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-200 pr-1">
                Dokumen Ini:
              </span>
              <button
                type="button"
                onClick={() => window.print()}
                className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow transition flex items-center gap-1.5"
                title="Buka tampilan cetak (Print) untuk dokumen aktif"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={exportWordDocument}
                disabled={exportingWord}
                className="flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-sky-400 disabled:opacity-60"
                title="Unduh dokumen aktif sebagai file Word"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{exportingWord ? 'Word...' : 'Word'}</span>
              </button>
              <button
                type="button"
                onClick={exportExcelDocument}
                disabled={exportingExcel}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-emerald-400 disabled:opacity-60"
                title="Unduh dokumen aktif sebagai file Excel"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>{exportingExcel ? 'Excel...' : 'Excel'}</span>
              </button>
            </div>

            {/* Grup Aksi Keseluruhan Surat (6 Dokumen) */}
            <div className="flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-2.5 py-1.5 border border-amber-400/40">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 pr-1">
                <Layers className="w-3 h-3" />
                Semua Surat:
              </span>
              <button
                type="button"
                onClick={handlePrintAllPdf}
                className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow transition flex items-center gap-1.5"
                title="Buka tampilan cetak (Print) untuk keseluruhan 6 dokumen sekaligus"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                onClick={exportAllWordDocuments}
                disabled={exportingAllWord}
                className="flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-sky-500 disabled:opacity-60"
                title="Unduh keseluruhan 6 dokumen dalam satu file Word"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{exportingAllWord ? 'Word...' : 'Word'}</span>
              </button>
              <button
                type="button"
                onClick={exportAllExcelDocuments}
                disabled={exportingAllExcel}
                className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60"
                title="Unduh keseluruhan 6 dokumen sebagai workbook Excel (6 sheets)"
              >
                <FileSpreadsheet className="h-3.5 w-3.5" />
                <span>{exportingAllExcel ? 'Excel...' : 'Excel'}</span>
              </button>
            </div>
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
        isActive={printAllMode || activeDocument === 'st'}
      />

      {/* 2. SURAT PERJALANAN DINAS (SPD LEMBAR 1) */}
      <SpdSheet
        {...commonProps}
        customTemplate={activeTemplates?.spd || null}
        isActive={printAllMode || activeDocument === 'spd'}
      />

      {/* 3. LAMPIRAN MATRIKS SPD */}
      <LampiranMatriksSheet
        {...commonProps}
        customTemplate={activeTemplates?.lampiran_spd || null}
        isActive={printAllMode || activeDocument === 'lampiran'}
      />

      {/* 4. VISUM RAMPUNGAN */}
      <VisumRampunganSheet
        {...commonProps}
        customTemplate={activeTemplates?.visum || null}
        isActive={printAllMode || activeDocument === 'visum'}
      />

      {/* 5. RPD (RINCIAN BIAYA PERJALANAN DINAS) */}
      <RpdSheet
        {...commonProps}
        customTemplate={activeTemplates?.rpd || null}
        isActive={printAllMode || activeDocument === 'rpd'}
        forceShowAll={printAllMode}
      />

      {/* 6. DAFTAR NOMINATIF BIAYA PERJALANAN DINAS */}
      <DaftarNominatifSheet
        {...commonProps}
        customTemplate={activeTemplates?.nominatif || null}
        isActive={printAllMode || activeDocument === 'nominatif'}
      />
    </div>
  );
}
