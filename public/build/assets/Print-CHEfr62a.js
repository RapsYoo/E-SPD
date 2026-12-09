import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,r,u as i}from"./app-BfHsMXIg.js";import{t as a}from"./arrow-left-BbX3GabR.js";import{t as o}from"./printer-DEw6IMC2.js";import{d as s,t as c}from"./templateRenderer-D0MGmGFZ.js";import l from"./DaftarNominatifSheet-DezbJTHu.js";import u from"./LampiranMatriksSheet-DyRenOjx.js";import d from"./RpdSheet-AmkQtr_s.js";import f from"./SpdSheet-xSen8HIW.js";import p from"./SuratTugasSheet-D0HZDkew.js";import m from"./VisumRampunganSheet-B4d394KE.js";var h=e(i(),1),g=r();function _({suratTugas:e,kapus:r={},ppk:i={},bendahara:_={},activeTemplates:v={}}){let y=(()=>{if(typeof window>`u`)return`st`;let e=new URLSearchParams(window.location.search).get(`doc`);return[`st`,`spd`,`lampiran`,`visum`,`rpd`,`nominatif`].includes(e)?e:`st`})(),[b,x]=(0,h.useState)(y),S=Array.isArray(e.pegawai_list)?e.pegawai_list:[],C=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,w=e.draft_data?.tu||{},T=e.nomor_st||w.nomor_st||`-`,E=e.nomor_spd||w.nomor_spd||`-`,D=e.tanggal_surat||w.tanggal_surat,O=s(D),k=s(e.tanggal_berangkat),A=s(e.tanggal_kembali),j=i?.nama||e.ppk_nama_snapshot||`-`,M=i?.nip||e.ppk_nip_snapshot||`-`,N=D?.slice(0,4)||e.tanggal_berangkat?.slice(0,4)||`-`,P=[{id:`st`,label:`1. Surat Tugas (ST)`},{id:`spd`,label:`2. SPD Lembar 1`},{id:`lampiran`,label:`3. Lampiran Matriks SPD`},{id:`visum`,label:`4. Lembar Visum Rampungan`},{id:`rpd`,label:`5. RPD (Rincian Biaya)`},{id:`nominatif`,label:`6. Daftar Nominatif`}],F={suratTugas:e,pegawaiList:S,nomorST:T,nomorSPD:E,tanggalSurat:O,tanggalSuratRaw:D,tanggalBerangkat:k,tanggalKembali:A,tujuanPerjalanan:C,tahunAnggaran:N,ppkNama:j,ppkNip:M,kapusNama:r?.nama,kapusNip:r?.nip,bendaharaNama:_?.nama||e.bendahara_nama_snapshot||null,bendaharaNip:_?.nip||e.bendahara_nip_snapshot||null},I=v?.[{st:`surat_tugas`,spd:`spd`,lampiran:`lampiran_spd`,visum:`visum`,rpd:`rpd`,nominatif:`nominatif`}[b]]||null,L=I?.orientasi?I.orientasi===`landscape`:b===`lampiran`||b===`nominatif`;return(0,g.jsxs)(`div`,{className:`print-document-flow min-h-screen bg-slate-200 font-sans text-black`,children:[(0,g.jsx)(n,{title:`Pratinjau ST & SPD - ${T}`}),(0,g.jsx)(`style`,{children:`
        ${c}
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
            size: ${b===`st`?L?`landscape`:`portrait`:L?`A4 landscape`:`A4 portrait`};
            margin: ${b===`nominatif`?`10mm`:b===`rpd`?`12mm 14mm`:`0`};
          }
          @page surat-tugas { size: ${L?`landscape`:`portrait`}; margin: 0; }
          @page spd { size: ${L?`A4 landscape`:`A4 portrait`}; margin: 0; }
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
            background: white !important;
          }
          .print-sheet-st, .print-sheet-spd, .print-sheet-visum {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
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
            right: 0 !important;
            top: 0 !important;
          }
          .print-sheet-spd {
            padding: 15mm 20mm !important;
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
            padding: 0 !important;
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
      `}),(0,g.jsx)(`div`,{className:`no-print bg-[#0F2C59] text-white p-4 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50`,children:(0,g.jsxs)(`div`,{className:`max-w-5xl mx-auto flex items-center justify-between`,children:[(0,g.jsxs)(t,{href:`/surat-tugas/${e.id}`,className:`inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition`,children:[(0,g.jsx)(a,{className:`w-4 h-4`}),(0,g.jsx)(`span`,{children:`Kembali ke Ruang Kerja`})]}),(0,g.jsx)(`div`,{className:`flex items-center space-x-3`,children:(0,g.jsxs)(`button`,{onClick:()=>window.print(),className:`bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-xl shadow-lg transition flex items-center space-x-2`,children:[(0,g.jsx)(o,{className:`w-4 h-4`}),(0,g.jsx)(`span`,{children:`Cetak Dokumen Ini / Simpan PDF`})]})})]})}),(0,g.jsx)(`div`,{className:`no-print mx-auto mb-4 flex w-full max-w-5xl gap-2 overflow-x-auto border-b border-slate-300 px-4`,children:P.map(e=>(0,g.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":b===e.id,onClick:()=>x(e.id),className:`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${b===e.id?`border-[#0F2C59] bg-[#0F2C59] text-white`:`border-transparent bg-slate-200 text-slate-700 hover:bg-slate-300`}`,children:e.label},e.id))}),(0,g.jsx)(p,{...F,customTemplate:v?.surat_tugas||null,isActive:b===`st`}),(0,g.jsx)(f,{...F,customTemplate:v?.spd||null,isActive:b===`spd`}),(0,g.jsx)(u,{...F,customTemplate:v?.lampiran_spd||null,isActive:b===`lampiran`}),(0,g.jsx)(m,{...F,customTemplate:v?.visum||null,isActive:b===`visum`}),(0,g.jsx)(d,{...F,customTemplate:v?.rpd||null,isActive:b===`rpd`}),(0,g.jsx)(l,{...F,customTemplate:v?.nominatif||null,isActive:b===`nominatif`})]})}export{_ as default};