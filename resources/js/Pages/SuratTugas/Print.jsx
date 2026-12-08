import React, { useState } from 'react';
import { Head, Link } from '@inertiajs/react';
import { Printer, ArrowLeft } from 'lucide-react';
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

  const isZeroMarginPage = activeDocument === 'st' || activeDocument === 'spd' || activeDocument === 'visum';
  const pageMargin = isZeroMarginPage
    ? '0'
    : activeDocument === 'rpd'
      ? '12mm 14mm'
      : '10mm 12mm';

  return (
    <div className="print-document-flow min-h-screen bg-slate-200 font-sans text-black">
      <Head title={`Pratinjau ST & SPD - ${nomorST}`} />
      <style>{`
        ${TEMPLATE_DOCUMENT_STYLES}
        @media screen {
          .print-preview-sheet table td,
          .print-preview-sheet table th {
            padding: 0.5rem 0.6rem !important;
          }
          .print-sheet-lampiran {
            box-sizing: border-box;
            padding: 10mm 12mm;
          }
          .print-sheet-visum {
            box-sizing: border-box;
            padding: 12mm 16mm;
          }
          .print-sheet-lampiran .lampiran-date {
            padding-right: 0.15rem !important;
            padding-left: 0.15rem !important;
          }
        }
        .spd-brand img { width: auto; height: 4.75rem; object-fit: contain; }
        .spd-brand-name { margin-top: 0.5mm; font-size: 8.5pt; font-weight: 800; line-height: 1.15; }
        .spd-brand-country { margin-top: 0.6mm; font-size: 6.5pt; letter-spacing: 1.5pt; line-height: 1; font-weight: 700; }
        .spd-annex { margin-left: 4mm; font-size: 6pt; line-height: 1.25; }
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
            size: ${isLandscapeDoc ? 'A4 landscape' : 'A4 portrait'};
            margin: ${pageMargin};
          }
          html, body {
            width: 100% !important;
            height: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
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
            min-height: 0 !important;
            height: auto !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
          }
          .print-sheet-st, .print-sheet-spd, .print-sheet-lampiran, .print-sheet-visum, .print-sheet-rpd {
            box-sizing: border-box !important;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            box-shadow: none !important;
            border: 0 !important;
            font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
          }
          .print-sheet-st {
            padding: 15mm 20mm !important;
          }
          .surat-tugas-right-mark {
            right: 6mm !important;
            top: 0 !important;
          }
          .print-sheet-spd {
            padding: 12mm 16mm !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .print-sheet-rpd {
            padding: 0 !important;
            page-break-after: always;
          }
          .print-sheet-rpd:last-child { page-break-after: auto; }
          .print-sheet-lampiran {
            padding: 0 !important;
          }
          .print-sheet-visum {
            min-height: 295mm;
            padding: 12mm 16mm !important;
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }
          .spd-document:not(.hidden) {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 2.5mm;
            width: 100% !important;
            max-width: none !important;
            margin: 0 !important;
            font-size: 9pt;
            line-height: 1.25;
          }
          .spd-document > :not([hidden]) ~ :not([hidden]) { margin-top: 0 !important; }
          .spd-letterhead { flex: 0 0 auto; }
          .spd-brand { display: flex; flex-direction: column; align-items: center; justify-content: center; line-height: 1.1; }
          .spd-brand img { height: 17mm !important; width: auto; }
          .spd-info { flex: 0 0 auto; font-size: 8.5pt; }
          .spd-title { flex: 0 0 auto; padding: 1mm 0 !important; }
          .spd-title h2 { font-size: 11.5pt; font-weight: 700; }
          .spd-table { width: 100%; table-layout: fixed; font-size: 8.5pt; line-height: 1.25; }
          .spd-table td { padding: 1.5mm 2mm !important; line-height: 1.25 !important; }
          .spd-table .h-20 { height: auto !important; min-height: 11mm; }
          .spd-footer { flex: 0 0 auto; padding-top: 2mm !important; }
          .spd-footer .space-y-3 > :not([hidden]) ~ :not([hidden]) { margin-top: 1.5mm !important; }
          .spd-stamp-space { height: 16mm !important; min-height: 16mm; }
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
            className={`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${activeDocument === document.id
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
