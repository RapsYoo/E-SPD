import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,r,u as i}from"./app-WSxkVP-h.js";import{t as a}from"./arrow-left-CvahuEnJ.js";import{t as o}from"./file-text-n49N6MS5.js";import{t as s}from"./printer-Lh8M6ytA.js";import{d as c,t as l}from"./templateRenderer-D0MGmGFZ.js";import u from"./DaftarNominatifSheet-BYm83A2x.js";import d from"./LampiranMatriksSheet-DGpG6SZM.js";import f from"./RpdSheet-BcBnHq5f.js";import p from"./SpdSheet-B5dttOlI.js";import m from"./SuratTugasSheet-D-Hze0P8.js";import h from"./VisumRampunganSheet-BJNnKzM_.js";var g=e(i(),1),_=r();function v({suratTugas:e,kapus:r={},ppk:i={},bendahara:v={},activeTemplates:y={}}){let b=(()=>{if(typeof window>`u`)return`st`;let e=new URLSearchParams(window.location.search).get(`doc`);return[`st`,`spd`,`lampiran`,`visum`,`rpd`,`nominatif`].includes(e)?e:`st`})(),[x,S]=(0,g.useState)(b),C=Array.isArray(e.pegawai_list)?e.pegawai_list:[],w=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,T=e.draft_data?.tu||{},E=e.nomor_st||T.nomor_st||`-`,D=e.nomor_spd||T.nomor_spd||`-`,O=e.tanggal_surat||T.tanggal_surat,k=c(O),A=c(e.tanggal_berangkat),j=c(e.tanggal_kembali),M=i?.nama||e.ppk_nama_snapshot||`-`,N=i?.nip||e.ppk_nip_snapshot||`-`,P=O?.slice(0,4)||e.tanggal_berangkat?.slice(0,4)||`-`,F=[{id:`st`,label:`1. Surat Tugas (ST)`},{id:`spd`,label:`2. SPD Lembar 1`},{id:`lampiran`,label:`3. Lampiran Matriks SPD`},{id:`visum`,label:`4. Lembar Visum Rampungan`},{id:`rpd`,label:`5. RPD (Rincian Biaya)`},{id:`nominatif`,label:`6. Daftar Nominatif`}],I={suratTugas:e,pegawaiList:C,nomorST:E,nomorSPD:D,tanggalSurat:k,tanggalSuratRaw:O,tanggalBerangkat:A,tanggalKembali:j,tujuanPerjalanan:w,tahunAnggaran:P,ppkNama:M,ppkNip:N,kapusNama:r?.nama,kapusNip:r?.nip,bendaharaNama:v?.nama||e.bendahara_nama_snapshot||null,bendaharaNip:v?.nip||e.bendahara_nip_snapshot||null},L=y?.[{st:`surat_tugas`,spd:`spd`,lampiran:`lampiran_spd`,visum:`visum`,rpd:`rpd`,nominatif:`nominatif`}[x]]||null,R=L?.orientasi?L.orientasi===`landscape`:x===`lampiran`||x===`nominatif`;return(0,_.jsxs)(`div`,{className:`print-document-flow min-h-screen bg-slate-200 font-sans text-black`,children:[(0,_.jsx)(n,{title:`Pratinjau ST & SPD - ${E}`}),(0,_.jsx)(`style`,{children:`
        ${l}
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
            size: ${x===`st`?R?`landscape`:`portrait`:R?`A4 landscape`:`A4 portrait`};
            margin: ${x===`nominatif`?`10mm`:x===`rpd`?`12mm 14mm`:`0`};
          }
          @page surat-tugas { size: ${R?`landscape`:`portrait`}; margin: 0; }
          @page spd { size: ${R?`A4 landscape`:`A4 portrait`}; margin: 0; }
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
      `}),(0,_.jsx)(`div`,{className:`no-print bg-[#0F2C59] text-white p-4 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50`,children:(0,_.jsxs)(`div`,{className:`max-w-5xl mx-auto flex items-center justify-between`,children:[(0,_.jsxs)(t,{href:`/surat-tugas/${e.id}`,className:`inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition`,children:[(0,_.jsx)(a,{className:`w-4 h-4`}),(0,_.jsx)(`span`,{children:`Kembali ke Ruang Kerja`})]}),(0,_.jsxs)(`div`,{className:`flex items-center space-x-3`,children:[(0,_.jsxs)(`button`,{type:`button`,onClick:()=>{let e=Array.from(document.querySelectorAll({st:`.print-sheet-st`,spd:`.print-sheet-spd`,lampiran:`.print-sheet-lampiran`,visum:`.print-sheet-visum`,rpd:`.print-sheet-rpd`,nominatif:`.print-sheet-lampiran`}[x])).filter(e=>!e.classList.contains(`hidden`)&&e.getClientRects().length>0);if(e.length===0){window.alert(`Dokumen yang dipilih belum tersedia untuk diunduh.`);return}let t=`background-color.border-collapse.border-spacing.border-top.border-right.border-bottom.border-left.color.font-family.font-size.font-style.font-weight.letter-spacing.line-height.list-style-type.margin-bottom.margin-left.margin-right.margin-top.padding-bottom.padding-left.padding-right.padding-top.text-align.text-decoration.text-indent.text-transform.vertical-align.white-space`.split(`.`),n=e=>e.replace(/(-?\d*\.?\d+)px/g,(e,t)=>`${Number(t)*.75}pt`),r=e.map(e=>{let r=e.cloneNode(!0),i=[e,...e.querySelectorAll(`*`)],a=[r,...r.querySelectorAll(`*`)];i.forEach((e,r)=>{let i=window.getComputedStyle(e),o=a[r];if(t.forEach(e=>{let t=i.getPropertyValue(e);t&&o.style.setProperty(e,n(t))}),e instanceof HTMLImageElement){let t=e.getBoundingClientRect();o.style.width=`${(t.width/96).toFixed(2)}in`,o.style.height=`${(t.height/96).toFixed(2)}in`}}),r.querySelectorAll(`.no-print, .surat-tugas-right-mark`).forEach(e=>e.remove()),r.style.margin=`0`,r.style.padding=x===`st`?`15mm 20mm`:`0.58in`,r.style.width=`auto`,r.style.maxWidth=`none`,r.style.boxSizing=`border-box`,r.style.boxShadow=`none`,r.style.border=`0`;let o=r.querySelector(`.surat-tugas-signature`),s=o?.firstElementChild;if(o&&s){let t=e.querySelector(`.surat-tugas-signature [class~="h-24"]`),n=s.querySelector(`[class~="h-24"]`),r=t?.getBoundingClientRect().height||0;if(n&&r>0){let e=`${(r/96).toFixed(2)}in`;n.innerHTML=`&nbsp;`,n.style.height=e,n.style.minHeight=e,n.style.lineHeight=e,n.style.fontSize=`1pt`,n.style.setProperty(`mso-line-height-rule`,`exactly`)}let i=document.createElement(`table`),a=i.insertRow().insertCell(),c=document.createElement(`table`),l=c.insertRow().insertCell();i.setAttribute(`role`,`presentation`),i.setAttribute(`width`,`85%`),i.setAttribute(`align`,`center`),i.style.width=`85%`,i.style.marginLeft=`auto`,i.style.marginRight=`auto`,i.style.borderCollapse=`collapse`,i.style.border=`0`,a.setAttribute(`align`,`right`),a.style.padding=`0`,a.style.border=`0`,c.setAttribute(`width`,`288`),c.setAttribute(`align`,`right`),c.setAttribute(`cellpadding`,`0`),c.setAttribute(`cellspacing`,`0`),c.setAttribute(`border`,`0`),c.style.width=`76.2mm`,c.style.borderCollapse=`collapse`,l.setAttribute(`align`,`left`),l.style.padding=`0`,l.style.border=`0`,s.style.width=`100%`,s.style.margin=`0`,s.style.textAlign=`left`,l.appendChild(s),a.appendChild(c),o.replaceChildren(i),o.style.display=`block`,o.style.width=`100%`}r.querySelectorAll(`img`).forEach(e=>{e.src=new URL(e.getAttribute(`src`),window.location.href).href});let c=Array.from(e.querySelectorAll(`table`)),l=Array.from(r.querySelectorAll(`table`));return c.forEach((e,t)=>{let n=l[t],r=e.rows[0],i=n?.rows[0],a=e.getBoundingClientRect().width;if(n&&(n.style.width=`100%`,n.setAttribute(`width`,`100%`),n.style.maxWidth=`100%`,n.style.tableLayout=`fixed`,n.style.borderCollapse=`collapse`,n.style.wordWrap=`break-word`,e.classList.contains(`surat-tugas-personnel-table`)&&(n.style.width=`85%`,n.setAttribute(`width`,`85%`),n.setAttribute(`align`,`center`),n.style.marginLeft=`auto`,n.style.marginRight=`auto`),r&&i&&a>0)){let e=Array.from(r.cells);if(e.every(e=>e.colSpan===1)){let t=e.map(e=>{let t=e.getBoundingClientRect().width;return t>0?t/a*100:0});if(t.every(e=>e>0)){let e=n.querySelector(`colgroup`)||document.createElement(`colgroup`);e.replaceChildren(...t.map(e=>{let t=document.createElement(`col`),n=`${e.toFixed(2)}%`;return t.setAttribute(`width`,n),t.style.width=n,t})),n.insertBefore(e,n.firstChild)}}}}),r.querySelectorAll(`.surat-tugas-word-indented`).forEach(e=>{e.style.marginLeft=`7.5%`,e.style.marginRight=`7.5%`}),r.querySelectorAll(`ol.surat-tugas-word-indented`).forEach(e=>{let t=document.createElement(`table`),n=Array.from(e.children).filter(e=>e.tagName===`LI`),r=[`color`,`font-family`,`font-size`,`font-style`,`font-weight`,`letter-spacing`,`line-height`,`text-align`,`text-decoration`,`text-transform`,`white-space`];t.setAttribute(`role`,`presentation`),t.setAttribute(`width`,`85%`),t.setAttribute(`align`,`center`),t.setAttribute(`cellpadding`,`0`),t.setAttribute(`cellspacing`,`0`),t.setAttribute(`border`,`0`),t.style.width=`85%`,t.style.marginLeft=`auto`,t.style.marginRight=`auto`,t.style.borderCollapse=`collapse`,r.forEach(n=>{let r=e.style.getPropertyValue(n);r&&t.style.setProperty(n,r)}),n.forEach((e,n)=>{let i=t.insertRow(),a=i.insertCell(),o=i.insertCell();for(r.forEach(t=>{let n=e.style.getPropertyValue(t);n&&(a.style.setProperty(t,n),o.style.setProperty(t,n))}),a.setAttribute(`width`,`30`),a.style.width=`8mm`,a.style.padding=`0 1mm 0 2mm`,a.style.verticalAlign=`top`,a.style.whiteSpace=`nowrap`,a.textContent=`${n+1}.`,o.style.padding=`0`,o.style.verticalAlign=`top`;e.firstChild;)o.appendChild(e.firstChild)}),e.replaceWith(t)}),r.outerHTML}).join(`<br style="page-break-before: always; mso-break-type: page;" />`),i=`<!DOCTYPE html>
      <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40">
        <head>
          <meta charset="utf-8" />
          <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
          <style>
            @page WordSection1 { size: ${R?`11.69in 8.27in`:`8.27in 11.69in`}; margin: 0; mso-page-orientation: ${R?`landscape`:`portrait`}; }
            div.WordSection1 { page: WordSection1; }
            body { margin: 0; padding: 0; font-family: Arial, sans-serif; color: #111827; }
            table { border-collapse: collapse; }
          </style>
        </head>
        <body><div class="WordSection1">${r}</div></body>
      </html>`,a=new Blob([`﻿`,i],{type:`application/msword;charset=utf-8`}),o=URL.createObjectURL(a),s=document.createElement(`a`),c=String(E||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`);s.href=o,s.download=`surat-tugas-${x}-${c}.doc`,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)},className:`flex items-center space-x-2 rounded-xl bg-emerald-500 px-5 py-2 text-xs font-bold text-white shadow-lg transition hover:bg-emerald-400`,title:`Unduh dokumen aktif sebagai file Word`,"aria-label":`Unduh dokumen aktif sebagai Word`,children:[(0,_.jsx)(o,{className:`h-4 w-4`}),(0,_.jsx)(`span`,{children:`Unduh Word`})]}),(0,_.jsxs)(`button`,{onClick:()=>window.print(),className:`bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-5 py-2 rounded-xl shadow-lg transition flex items-center space-x-2`,children:[(0,_.jsx)(s,{className:`w-4 h-4`}),(0,_.jsx)(`span`,{children:`Cetak Dokumen Ini / Simpan PDF`})]})]})]})}),(0,_.jsx)(`div`,{className:`no-print mx-auto mb-4 flex w-full max-w-5xl gap-2 overflow-x-auto border-b border-slate-300 px-4`,children:F.map(e=>(0,_.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":x===e.id,onClick:()=>S(e.id),className:`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${x===e.id?`border-[#0F2C59] bg-[#0F2C59] text-white`:`border-transparent bg-slate-200 text-slate-700 hover:bg-slate-300`}`,children:e.label},e.id))}),(0,_.jsx)(m,{...I,customTemplate:y?.surat_tugas||null,isActive:x===`st`}),(0,_.jsx)(p,{...I,customTemplate:y?.spd||null,isActive:x===`spd`}),(0,_.jsx)(d,{...I,customTemplate:y?.lampiran_spd||null,isActive:x===`lampiran`}),(0,_.jsx)(h,{...I,customTemplate:y?.visum||null,isActive:x===`visum`}),(0,_.jsx)(f,{...I,customTemplate:y?.rpd||null,isActive:x===`rpd`}),(0,_.jsx)(u,{...I,customTemplate:y?.nominatif||null,isActive:x===`nominatif`})]})}export{v as default};