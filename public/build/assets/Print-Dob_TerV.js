import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,r,u as i}from"./app-oyvJUshd.js";import{t as a}from"./arrow-left-CVqEMMgs.js";import{t as o}from"./printer-DtRnNkXj.js";import{d as s,t as c}from"./templateRenderer-C5jiT1SH.js";import l from"./DaftarNominatifSheet-DDHbjbof.js";import u from"./LampiranMatriksSheet-DPhIF0TX.js";import d from"./RpdSheet-DCwoYG_2.js";import f from"./SpdSheet-CeeEQ7sM.js";import p from"./SuratTugasSheet-BVWgLHfJ.js";import m from"./VisumRampunganSheet-DxJfGx5B.js";var h=e(i(),1),g=r();function _({suratTugas:e,kapus:r={},ppk:i={},bendahara:_={},activeTemplates:v={}}){let y=(()=>{if(typeof window>`u`)return`st`;let e=new URLSearchParams(window.location.search).get(`doc`);return[`st`,`spd`,`lampiran`,`visum`,`rpd`,`nominatif`].includes(e)?e:`st`})(),[b,x]=(0,h.useState)(y),S=Array.isArray(e.pegawai_list)?e.pegawai_list:[],C=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,w=e.draft_data?.tu||{},T=e.nomor_st||w.nomor_st||`-`,E=e.nomor_spd||w.nomor_spd||`-`,D=e.tanggal_surat||w.tanggal_surat,O=s(D),k=s(e.tanggal_berangkat),A=s(e.tanggal_kembali),j=i?.nama||e.ppk_nama_snapshot||`-`,M=i?.nip||e.ppk_nip_snapshot||`-`,N=D?.slice(0,4)||e.tanggal_berangkat?.slice(0,4)||`-`,P=[{id:`st`,label:`1. Surat Tugas (ST)`},{id:`spd`,label:`2. SPD Lembar 1`},{id:`lampiran`,label:`3. Lampiran Matriks SPD`},{id:`visum`,label:`4. Lembar Visum Rampungan`},{id:`rpd`,label:`5. RPD (Rincian Biaya)`},{id:`nominatif`,label:`6. Daftar Nominatif`}],F={suratTugas:e,pegawaiList:S,nomorST:T,nomorSPD:E,tanggalSurat:O,tanggalSuratRaw:D,tanggalBerangkat:k,tanggalKembali:A,tujuanPerjalanan:C,tahunAnggaran:N,ppkNama:j,ppkNip:M,kapusNama:r?.nama,kapusNip:r?.nip,bendaharaNama:_?.nama||e.bendahara_nama_snapshot||null,bendaharaNip:_?.nip||e.bendahara_nip_snapshot||null},I=v?.[{st:`surat_tugas`,spd:`spd`,lampiran:`lampiran_spd`,visum:`visum`,rpd:`rpd`,nominatif:`nominatif`}[b]]||null,L=I?.orientasi?I.orientasi===`landscape`:b===`lampiran`||b===`nominatif`,R=b===`st`||b===`spd`||b===`visum`?`0`:b===`rpd`?`12mm 14mm`:`10mm 12mm`;return(0,g.jsxs)(`div`,{className:`print-document-flow min-h-screen bg-slate-200 font-sans text-black`,children:[(0,g.jsx)(n,{title:`Pratinjau ST & SPD - ${T}`}),(0,g.jsx)(`style`,{children:`
        ${c}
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
            size: ${L?`A4 landscape`:`A4 portrait`};
            margin: ${R};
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
      `}),(0,g.jsx)(`div`,{className:`no-print bg-[#0F2C59] text-white p-4 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50`,children:(0,g.jsxs)(`div`,{className:`max-w-5xl mx-auto flex items-center justify-between`,children:[(0,g.jsxs)(t,{href:`/surat-tugas/${e.id}`,className:`inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition`,children:[(0,g.jsx)(a,{className:`w-4 h-4`}),(0,g.jsx)(`span`,{children:`Kembali ke Ruang Kerja`})]}),(0,g.jsx)(`div`,{className:`flex items-center space-x-3`,children:(0,g.jsxs)(`button`,{onClick:()=>window.print(),className:`bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-xl shadow-lg transition flex items-center space-x-2`,children:[(0,g.jsx)(o,{className:`w-4 h-4`}),(0,g.jsx)(`span`,{children:`Cetak Dokumen Ini / Simpan PDF`})]})})]})}),(0,g.jsx)(`div`,{className:`no-print mx-auto mb-4 flex w-full max-w-5xl gap-2 overflow-x-auto border-b border-slate-300 px-4`,children:P.map(e=>(0,g.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":b===e.id,onClick:()=>x(e.id),className:`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${b===e.id?`border-[#0F2C59] bg-[#0F2C59] text-white`:`border-transparent bg-slate-200 text-slate-700 hover:bg-slate-300`}`,children:e.label},e.id))}),(0,g.jsx)(p,{...F,customTemplate:v?.surat_tugas||null,isActive:b===`st`}),(0,g.jsx)(f,{...F,customTemplate:v?.spd||null,isActive:b===`spd`}),(0,g.jsx)(u,{...F,customTemplate:v?.lampiran_spd||null,isActive:b===`lampiran`}),(0,g.jsx)(m,{...F,customTemplate:v?.visum||null,isActive:b===`visum`}),(0,g.jsx)(d,{...F,customTemplate:v?.rpd||null,isActive:b===`rpd`}),(0,g.jsx)(l,{...F,customTemplate:v?.nominatif||null,isActive:b===`nominatif`})]})}export{_ as default};