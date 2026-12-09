import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,r,u as i}from"./app-RFTlJw4h.js";import{t as a}from"./arrow-left-CErYfxLl.js";import{t as o}from"./file-spreadsheet-D_enT1a_.js";import{t as s}from"./file-text-CeAesxcs.js";import{t as c}from"./layers-Cc4kgEkn.js";import{t as l}from"./printer-CddSgZkT.js";import{d as u,f as d,p as f,t as p}from"./templateRenderer-CmPbVOEr.js";import{n as m,r as h,t as g}from"./terbilang-C5zqotJy.js";import _ from"./DaftarNominatifSheet-JDQZMCvT.js";import v from"./LampiranMatriksSheet-Bch6VfV1.js";import y from"./RpdSheet-DRbz8id-.js";import b from"./SpdSheet-Ca84a5CJ.js";import x from"./SuratTugasSheet-Dy1jY_Dv.js";import S from"./VisumRampunganSheet-BXOlsaW7.js";var C=e(i(),1),w=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t+=1){let n=t;for(let e=0;e<8;e+=1)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function T(e){let t=4294967295;for(let n=0;n<e.length;n+=1)t=w[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function E(e){let t=new TextEncoder,n=[],r=[],i=0;for(let a of e){let e=t.encode(a.name),o=a.data instanceof Uint8Array?a.data:t.encode(a.data),s=T(o),c=o.length,l=new Uint8Array(30+e.length),u=new DataView(l.buffer);u.setUint32(0,67324752,!0),u.setUint16(4,20,!0),u.setUint16(6,2048,!0),u.setUint16(8,0,!0),u.setUint16(10,0,!0),u.setUint16(12,0,!0),u.setUint32(14,s,!0),u.setUint32(18,c,!0),u.setUint32(22,c,!0),u.setUint16(26,e.length,!0),u.setUint16(28,0,!0),l.set(e,30),n.push(l,o);let d=new Uint8Array(46+e.length),f=new DataView(d.buffer);f.setUint32(0,33639248,!0),f.setUint16(4,20,!0),f.setUint16(6,20,!0),f.setUint16(8,2048,!0),f.setUint16(10,0,!0),f.setUint16(12,0,!0),f.setUint16(14,0,!0),f.setUint32(16,s,!0),f.setUint32(20,c,!0),f.setUint32(24,c,!0),f.setUint16(28,e.length,!0),f.setUint16(30,0,!0),f.setUint16(32,0,!0),f.setUint16(34,0,!0),f.setUint16(36,0,!0),f.setUint32(38,0,!0),f.setUint32(42,i,!0),d.set(e,46),r.push(d),i+=l.length+c}let a=r.reduce((e,t)=>e+t.length,0),o=new Uint8Array(22),s=new DataView(o.buffer);s.setUint32(0,101010256,!0),s.setUint16(4,0,!0),s.setUint16(6,0,!0),s.setUint16(8,e.length,!0),s.setUint16(10,e.length,!0),s.setUint32(12,a,!0),s.setUint32(16,i,!0),s.setUint16(20,0,!0);let c=i+a+o.length,l=new Uint8Array(c),u=0;for(let e of[...n,...r,o])l.set(e,u),u+=e.length;return l}var D=`/images/kemlu-logo-surat.png?v=3`,O=56.6929,k=36e3,A=new Uint8Array([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,2,0,0,0,144,119,83,222,0,0,0,12,73,68,65,84,8,215,99,172,102,96,0,0,0,184,0,181,179,59,63,210,0,0,0,0,73,69,78,68,174,66,96,130]),j=1;function M(){return j+=1,j}function N(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function P(e){return Math.round(e*O)}function ee(e){if(!e)return`-`;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}function F(e){if(!e)return new Date().toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}function I(e,t){if(!e&&!t)return`-`;let n=e=>{if(!e)return null;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?null:n},r=n(e),i=n(t);if(r&&i){if(r.getMonth()===i.getMonth()&&r.getFullYear()===i.getFullYear()){let e=i.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});return r.getDate()===i.getDate()?`${r.getDate()} ${e}`:`${r.getDate()} - ${i.getDate()} ${e}`}return`${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})} - ${i.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}`}let a=r||i;return a?a.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`-`}function L(e){let t=Number(e.jumlah_satuan)||0,n=e.satuan||`Hari`,r=Number(e.persentase??100),i=Number(e.besaran)||0;if(e.mata_uang===`USD`){let a=Number(e.kurs)||0;return`${t} ${n}  x  ${r}%  x  $ ${m(i)}  x  Kurs ${m(a)}`}return`${t} ${n}  x  ${r}%  x  Rp ${m(i)}`}async function R(){try{let e=new URL(D,window.location.href).href,t=await fetch(e,{credentials:`same-origin`});if(!t.ok)return null;let n=await t.arrayBuffer(),r=new Uint8Array(n),i=new Blob([r],{type:`image/png`}),a=URL.createObjectURL(i),o=await new Promise(e=>{let t=new Image;t.onload=()=>{URL.revokeObjectURL(a),e({width:t.naturalWidth||300,height:t.naturalHeight||200})},t.onerror=()=>{URL.revokeObjectURL(a),e({width:300,height:200})},t.src=a});return{bytes:r,width:o.width,height:o.height}}catch{return null}}function z(e,{b:t=!1,i:n=!1,u:r=!1,sz:i=19,color:a=null}={}){let o=[`<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>`];t&&o.push(`<w:b/>`),n&&o.push(`<w:i/>`),r&&o.push(`<w:u w:val="single"/>`),a&&o.push(`<w:color w:val="${a}"/>`),o.push(`<w:sz w:val="${i}"/><w:szCs w:val="${i}"/>`);let s=String(e??``).split(`
`).map((e,t)=>`${t>0?`<w:br/>`:``}<w:t xml:space="preserve">${N(e)}</w:t>`).join(``);return`<w:r><w:rPr>${o.join(``)}</w:rPr>${s}</w:r>`}function B(e,{align:t=`left`,before:n=0,after:r=0,line:i=260,keepNext:a=!1,borderTop:o=!1,indentLeft:s=0}={}){let c=[];if(a&&c.push(`<w:keepNext/>`),o&&c.push(`<w:pBdr><w:top w:val="single" w:sz="12" w:space="4" w:color="000000"/></w:pBdr>`),c.push(`<w:spacing w:before="${n}" w:after="${r}" w:line="${i}" w:lineRule="auto"/>`),s>0&&c.push(`<w:ind w:left="${s}"/>`),t&&t!==`left`){let e=t===`justify`?`both`:t;c.push(`<w:jc w:val="${e}"/>`)}let l=Array.isArray(e)?e.join(``):e;return`<w:p><w:pPr>${c.join(``)}</w:pPr>${l}</w:p>`}function V(){return`<w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:br w:type="page"/></w:r></w:p>`}function H(e,t){if(!e)return``;let n=Math.round(t*k),r=e.height>0?e.width/e.height:1.5,i=Math.round(n*r),a=M();return`<w:r><w:drawing>
    <wp:inline distT="0" distB="0" distL="0" distR="0">
      <wp:extent cx="${i}" cy="${n}"/>
      <wp:docPr id="${a}" name="Logo Kemlu ${a}"/>
      <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr>
      <a:graphic>
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic>
            <pic:nvPicPr>
              <pic:cNvPr id="${a}" name="logo.png"/>
              <pic:cNvPicPr/>
            </pic:nvPicPr>
            <pic:blipFill>
              <a:blip r:embed="rIdLogo"/>
              <a:stretch><a:fillRect/></a:stretch>
            </pic:blipFill>
            <pic:spPr>
              <a:xfrm><a:off x="0" y="0"/><a:ext cx="${i}" cy="${n}"/></a:xfrm>
              <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            </pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:inline>
  </w:drawing></w:r>`}function U(){let e=Math.round(3.7*k),t=Math.round(61*k),n=M();return`<w:r><w:drawing>
    <wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="1" locked="0" layoutInCell="1" allowOverlap="1">
      <wp:simplePos x="0" y="0"/>
      <wp:positionH relativeFrom="page"><wp:align>right</wp:align></wp:positionH>
      <wp:positionV relativeFrom="page"><wp:align>top</wp:align></wp:positionV>
      <wp:extent cx="${e}" cy="${t}"/>
      <wp:effectExtent l="0" t="0" r="0" b="0"/>
      <wp:wrapNone/>
      <wp:docPr id="${n}" name="Red Kop Mark"/>
      <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="0"/></wp:cNvGraphicFramePr>
      <a:graphic>
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic>
            <pic:nvPicPr>
              <pic:cNvPr id="${n}" name="redbar.png"/>
              <pic:cNvPicPr/>
            </pic:nvPicPr>
            <pic:blipFill>
              <a:blip r:embed="rIdRedBar"/>
              <a:stretch><a:fillRect/></a:stretch>
            </pic:blipFill>
            <pic:spPr>
              <a:xfrm><a:off x="0" y="0"/><a:ext cx="${e}" cy="${t}"/></a:xfrm>
              <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            </pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:anchor>
  </w:drawing></w:r>`}function W(e=`single`,t=6,n=`000000`){return e===`none`?`w:val="none" w:sz="0" w:space="0" w:color="auto"`:`w:val="${e}" w:sz="${t}" w:space="0" w:color="${n}"`}function G(e,{w:t,span:n=1,vMerge:r=null,fill:i=null,vAlign:a=`top`,borders:o=null,pad:s=null}={}){let c=[`<w:tcW w:w="${t}" w:type="dxa"/>`];if(n>1&&c.push(`<w:gridSpan w:val="${n}"/>`),r===`restart`?c.push(`<w:vMerge w:val="restart"/>`):r===`continue`&&c.push(`<w:vMerge/>`),o){let e=[];o.top&&e.push(`<w:top ${o.top}/>`),o.left&&e.push(`<w:left ${o.left}/>`),o.bottom&&e.push(`<w:bottom ${o.bottom}/>`),o.right&&e.push(`<w:right ${o.right}/>`),c.push(`<w:tcBorders>${e.join(``)}</w:tcBorders>`)}i&&c.push(`<w:shd w:val="clear" w:color="auto" w:fill="${i}"/>`),s&&c.push(`<w:tcMar><w:top w:w="${s.t??50}" w:type="dxa"/><w:left w:w="${s.l??80}" w:type="dxa"/><w:bottom w:w="${s.b??50}" w:type="dxa"/><w:right w:w="${s.r??80}" w:type="dxa"/></w:tcMar>`),a&&c.push(`<w:vAlign w:val="${a}"/>`);let l=e&&e.trim()!==``?e:B(``,{line:200});return`<w:tc><w:tcPr>${c.join(``)}</w:tcPr>${l}</w:tc>`}function K(e,{cantSplit:t=!0,tblHeader:n=!1,minHeight:r=null}={}){let i=[];return t&&i.push(`<w:cantSplit/>`),n&&i.push(`<w:tblHeader/>`),r&&i.push(`<w:trHeight w:val="${r}" w:hRule="atLeast"/>`),`<w:tr>${i.length?`<w:trPr>${i.join(``)}</w:trPr>`:``}${e.join(``)}</w:tr>`}function q(e,t,{bordered:n=!0,pad:r={t:55,l:85,b:55,r:85},align:i=`center`}={}){let a=e.reduce((e,t)=>e+t,0),o=n?W(`single`,6,`000000`):W(`none`),s=`<w:tblBorders><w:top ${o}/><w:left ${o}/><w:bottom ${o}/><w:right ${o}/><w:insideH ${o}/><w:insideV ${o}/></w:tblBorders>`,c=e.map(e=>`<w:gridCol w:w="${e}"/>`).join(``);return`<w:tbl>
    <w:tblPr>
      <w:tblW w:w="${a}" w:type="dxa"/>
      <w:jc w:val="${i}"/>
      <w:tblLayout w:type="fixed"/>
      ${s}
      <w:tblCellMar>
        <w:top w:w="${r.t}" w:type="dxa"/>
        <w:left w:w="${r.l}" w:type="dxa"/>
        <w:bottom w:w="${r.b}" w:type="dxa"/>
        <w:right w:w="${r.r}" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    <w:tblGrid>${c}</w:tblGrid>
    ${t.join(``)}
  </w:tbl>`}function J({landscape:e=!1,topMm:t=14,rightMm:n=18,bottomMm:r=14,leftMm:i=18}={}){return`<w:sectPr>
    ${e?`<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>`:`<w:pgSz w:w="11906" w:h="16838"/>`}
    <w:pgMar w:top="${P(t)}" w:right="${P(n)}" w:bottom="${P(r)}" w:left="${P(i)}" w:header="200" w:footer="200" w:gutter="0"/>
  </w:sectPr>`}function Y(e,t){let{suratTugas:n,pegawaiList:r=[],nomorST:i=`-`,tanggalSurat:a=`-`,tanggalBerangkat:o=`-`,tanggalKembali:s=`-`,tahunAnggaran:c=`-`,kapusNama:l=null,kapusNip:d=null}=e,f=n.sumber_asal===`INTERNAL`?`Nota Dinas`:`Undangan`,p=s!==`-`&&s!==o?`${o} s.d. ${s}`:o,m=n.perihal_nota||`-`,h=n.perihal_bawah||n.perihal_nota||`-`,g=[790,3550,2762,2762],_=K([G(B(z(`No`,{b:!0,sz:18}),{align:`center`}),{w:g[0],fill:`CCEBF7`,vAlign:`center`}),G(B(z(`Nama/NIP`,{b:!0,sz:18}),{align:`center`}),{w:g[1],fill:`CCEBF7`,vAlign:`center`}),G(B(z(`Pangkat/Golongan`,{b:!0,sz:18}),{align:`center`}),{w:g[2],fill:`CCEBF7`,vAlign:`center`}),G(B(z(`Jabatan`,{b:!0,sz:18}),{align:`center`}),{w:g[3],fill:`CCEBF7`,vAlign:`center`})],{tblHeader:!0}),v=r.length>0?r.map((e,t)=>K([G(B(z(String(t+1),{sz:18}),{align:`center`}),{w:g[0]}),G(B(z(`${e.nama||`-`}\nNIP. ${e.nip||`-`}`,{sz:18})),{w:g[1]}),G(B(z(`${e.pangkat||`-`} / ${e.golongan||`-`}`,{sz:18})),{w:g[2]}),G(B(z(e.jabatan||`-`,{sz:18})),{w:g[3]})])):[K([G(B(z(`Belum ada data personel.`,{sz:18}),{align:`center`}),{w:g.reduce((e,t)=>e+t,0),span:4})])],y=[5364,4500],b=q(y,[K([G(B(``),{w:y[0]}),G([B(z(`Dikeluarkan di Jakarta`,{sz:19}),{after:20}),B(z(`Pada tanggal ${a}`,{sz:19}),{after:40}),B(z(`Kepala Pusat Pendidikan dan Pelatihan`,{b:!0,sz:19}),{after:880}),B(z(l||`..............................`,{b:!0,u:!0,sz:19}),{after:20}),B(z(`NIP. ${d||`..............................`}`,{sz:18}))].join(``),{w:y[1]})])],{bordered:!1,pad:{t:20,l:0,b:20,r:0}});return{xml:[B([U(),H(t,32)],{align:`center`,after:100}),B(z(`SURAT TUGAS`,{b:!0,u:!0,sz:24}),{align:`center`,after:30}),B(z(`Nomor: ${i}`,{b:!0,sz:19}),{align:`center`,after:180}),B([z(`Dalam rangka `,{sz:19}),z(m,{b:!0,sz:19}),z(`, sesuai ${f} dari `,{sz:19}),z(n.pengirim_nota||`-`,{b:!0,sz:19}),z(` Nomor `,{sz:19}),z(n.nomor_nota||`-`,{b:!0,sz:19}),z(` tanggal ${u(n.tanggal_nota)}, dengan ini kami menugaskan:`,{sz:19})],{align:`justify`,after:140,line:280}),q(g,[_,...v],{bordered:!0,pad:{t:65,l:90,b:65,r:90}}),B([z(`untuk menghadiri `,{sz:19}),z(h,{b:!0,sz:19}),z(` pada tanggal `,{sz:19}),z(p,{b:!0,sz:19}),z(`.`,{sz:19})],{align:`justify`,before:140,after:120,line:280}),B(z(`Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran ${c}.`,{sz:19}),{align:`justify`,after:120,line:280}),B(z(`Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.`,{sz:19}),{align:`justify`,after:120,line:280}),B(z(`Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.`,{sz:19}),{align:`justify`,after:220,line:280}),b,B(z(`Tembusan:`,{sz:18}),{before:160,after:20}),B(z(`1.  Administrator AMS/PMS`,{sz:18}),{indentLeft:200,after:15}),B(z(`2.  Yang bersangkutan`,{sz:18}),{indentLeft:200,after:15}),B(z(`3.  Arsip`,{sz:18}),{indentLeft:200})].join(``),sect:{landscape:!1,topMm:14,rightMm:18,bottomMm:14,leftMm:18}}}function te(e,t){let{suratTugas:n,pegawaiList:r=[],nomorST:i=`-`,nomorSPD:a=`-`,tanggalSurat:o=`-`,tanggalBerangkat:s=`-`,tanggalKembali:c=`-`,tujuanPerjalanan:l=`-`,tahunAnggaran:u=`-`,ppkNama:d=`-`,ppkNip:p=`-`}=e,m=r[0]||{nama:`-`,nip:`-`,pangkat:`-`,golongan:`-`,jabatan:`-`},h=r.length>1,g=r.slice(1),_=g.length>0?g.map((e,t)=>`${t+1}. ${e.nama}`).join(`
`):`1.
2.
3.
4.
5.`,v=`${l}${n.no_setneg?` (Izin Setneg No: ${n.no_setneg})`:``}`,y=[2600,4118,3600],b=q(y,[K([G(B(``),{w:y[0]}),G(B(H(t,23),{align:`center`}),{w:y[1],vAlign:`center`}),G(B(z(`LAMPIRAN I
PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,{sz:11}),{line:210}),{w:y[2]})])],{bordered:!1,pad:{t:0,l:40,b:20,r:0}}),x=[6200,4118],S=q(x,[K([G(B(z(`KEMENTERIAN LUAR NEGERI
(PUSAT PENDIDIKAN DAN PELATIHAN)`,{b:!0,sz:16}),{align:`left`,line:220}),{w:x[0],vAlign:`bottom`}),G(B(z(`Lembar  : 1\nKode      : -\nNomor   : ${a}`,{sz:16}),{align:`left`,line:220}),{w:x[1],vAlign:`bottom`})])],{bordered:!1,pad:{t:40,l:0,b:40,r:0}}),C=[620,3900,2899,2899],w=C[2]+C[3],T=(e,t={})=>G(B(z(e,{sz:16,b:t.b}),{align:t.align||`left`,line:220}),t),E=[K([T(`1`,{w:C[0],b:!0,align:`center`}),T(`Pejabat Pembuat Komitmen`,{w:C[1]}),T(String(d).toUpperCase(),{w,span:2,b:!0})]),K([T(`2`,{w:C[0],b:!0,align:`center`,vMerge:`restart`}),T(`Nama/NIP Pegawai yang melaksanakan perjalanan dinas`,{w:C[1],vMerge:`restart`}),T(h?`${m.nama}, dkk`:m.nama,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(``,{w:C[1],vMerge:`continue`}),T(h?`Terlampir`:`NIP. ${m.nip}`,{w,span:2})]),K([T(`3`,{w:C[0],b:!0,align:`center`,vMerge:`restart`}),T(`a. Pangkat dan Golongan`,{w:C[1]}),T(h?`Terlampir`:`${m.pangkat} (Gol. ${m.golongan})`,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(`b. Jabatan/Instansi`,{w:C[1]}),T(h?`Terlampir`:`${m.jabatan} / Pusat Pendidikan dan Pelatihan`,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(`c. Tingkat Biaya Perjalanan Dinas`,{w:C[1]}),T(h?`Terlampir`:`Tingkat ${n.tingkat_biaya_kode||`-`}`,{w,span:2})]),K([T(`4`,{w:C[0],b:!0,align:`center`}),T(`Maksud Perjalanan Dinas`,{w:C[1]}),T(n.perihal_nota||`-`,{w,span:2})]),K([T(`5`,{w:C[0],b:!0,align:`center`}),T(`Alat angkutan yang dipergunakan`,{w:C[1]}),T(n.jenis_angkutan_nama||`-`,{w,span:2})]),K([T(`6`,{w:C[0],b:!0,align:`center`,vMerge:`restart`}),T(`a. Tempat berangkat`,{w:C[1]}),T(n.tempat_berangkat||`-`,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(`b. Tempat tujuan`,{w:C[1]}),T(v,{w,span:2})]),K([T(`7`,{w:C[0],b:!0,align:`center`,vMerge:`restart`}),T(`a. Lamanya Perjalanan Dinas`,{w:C[1]}),T(`a. ${n.durasi_hari||`-`} (${f(Number(n.durasi_hari))}) hari`,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(`b. Tanggal Berangkat`,{w:C[1]}),T(`b. ${s}`,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(`c. Tanggal harus kembali/tiba di tempat baru *)`,{w:C[1]}),T(`c. ${c}`,{w,span:2})]),K([T(`8`,{w:C[0],b:!0,align:`center`,vMerge:`restart`}),T(`Pengikut: Nama`,{w:C[1]}),T(`Tanggal Lahir`,{w:C[2],align:`center`}),T(`Keterangan`,{w:C[3],align:`center`})]),K([T(``,{w:C[0],vMerge:`continue`}),T(_,{w:C[1]}),T(``,{w:C[2]}),T(``,{w:C[3]})],{minHeight:720}),K([T(`9`,{w:C[0],b:!0,align:`center`,vMerge:`restart`}),T(`Pembebanan Anggaran`,{w:C[1]}),T(``,{w,span:2})]),K([T(``,{w:C[0],vMerge:`continue`}),T(`a. Instansi
b. Akun`,{w:C[1]}),T(`a. Pusat Pendidikan dan Pelatihan\nb. DIPA Pusdiklat Kemlu Tahun Anggaran ${u}`,{w,span:2})]),K([T(`10`,{w:C[0],b:!0,align:`center`}),T(`Keterangan lain-lain`,{w:C[1]}),T(`Surat Tugas No. ${i} tanggal ${o}`,{w,span:2})])],D=[5800,4518],O=q(D,[K([G(B(``),{w:D[0]}),G([B(z(`Dikeluarkan di: Jakarta`,{sz:16}),{after:15}),B(z(`Pada Tanggal: ${o}`,{sz:16}),{after:25}),B(z(`PEJABAT PEMBUAT KOMITMEN`,{b:!0,sz:16}),{after:680}),B(z(String(d).toUpperCase(),{b:!0,u:!0,sz:16}),{after:15}),B(z(`NIP. ${p}`,{sz:16}))].join(``),{w:D[1]})])],{bordered:!1,pad:{t:40,l:0,b:0,r:0}});return{xml:[b,S,B(z(`SURAT PERJALANAN DINAS`,{b:!0,sz:21}),{align:`center`,before:60,after:100}),q(C,E,{bordered:!0,pad:{t:40,l:75,b:40,r:75}}),B(z(`*)coret yang tidak perlu`,{i:!0,sz:14,color:`334155`}),{before:40,after:100}),O].join(``),sect:{landscape:!1,topMm:10,rightMm:14,bottomMm:10,leftMm:14}}}function ne(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,nomorSPD:i=`-`,tanggalSurat:a=`-`,tanggalSuratRaw:o=null,tanggalBerangkat:s=`-`,tanggalKembali:c=`-`,tujuanPerjalanan:l=`-`,ppkNama:u=`-`,ppkNip:f=`-`}=e,p=c!==`-`&&c!==s?`${s} s.d ${c}`:s,m=[10100,5490],h=q(m,[K([G(B(z(`Lampiran SPD`,{b:!0,sz:19}),{before:120}),{w:m[0]}),G(B(z(`LAMPIRAN IV
PERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2011 TENTANG KETENTUAN LEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP`,{sz:11}),{line:210}),{w:m[1]})])],{bordered:!1,pad:{t:0,l:0,b:40,r:0}}),g=[3300,220,12070],_=q(g,[[`Nomor`,i],[`Tanggal`,a],[`DAFTAR PESERTA KEGIATAN`,t.perihal_nota||`-`],[`TANGGAL PENYELENGGARAAN`,p],[`KOTA TEMPAT PENYELENGGARAAN`,l],[`SATUAN KERJA`,`Pusat Pendidikan dan Pelatihan`],[`KEMENTERIAN NEGARA/LEMBAGA`,`Kementerian Luar Negeri`]].map(([e,t])=>K([G(B(z(e,{sz:16})),{w:g[0]}),G(B(z(`:`,{sz:16})),{w:g[1]}),G(B(z(t,{sz:16})),{w:g[2]})])),{bordered:!1,pad:{t:15,l:0,b:15,r:0}}),v=[650,3400,1400,1050,1250,2200,1100,1250,1250,1140,900],y=(e,t={})=>G(B(z(e,{b:!0,sz:15}),{align:`center`,line:210}),{vAlign:`center`,...t}),b=(e,t={})=>G(B(z(e,{sz:15}),{align:t.align||`center`,line:215}),{vAlign:`center`,...t}),x=K([y(`No`,{w:v[0],vMerge:`restart`}),y(`Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan`,{w:v[1],vMerge:`restart`}),y(`Tempat Kedudukan Asal`,{w:v[2],vMerge:`restart`}),y(`Tingkat Biaya Perjalanan Dinas`,{w:v[3],vMerge:`restart`}),y(`Alat Angkutan yang digunakan`,{w:v[4],vMerge:`restart`}),y(`Surat Tugas`,{w:v[5]+v[6],span:2}),y(`Tanggal`,{w:v[7]+v[8],span:2}),y(`Lama dinas (hari)`,{w:v[9],vMerge:`restart`}),y(`Ket`,{w:v[10],vMerge:`restart`})],{tblHeader:!0}),S=K([y(``,{w:v[0],vMerge:`continue`}),y(``,{w:v[1],vMerge:`continue`}),y(``,{w:v[2],vMerge:`continue`}),y(``,{w:v[3],vMerge:`continue`}),y(``,{w:v[4],vMerge:`continue`}),y(`Nomor`,{w:v[5]}),y(`Tanggal`,{w:v[6]}),y(`Berangkat`,{w:v[7]}),y(`Kembali`,{w:v[8]}),y(``,{w:v[9],vMerge:`continue`}),y(``,{w:v[10],vMerge:`continue`})],{tblHeader:!0}),C=n.map((e,n)=>{let i=n===0,s=r.toLowerCase().startsWith(`surat tugas`)?`${r} tanggal ${a}`:`Surat Tugas No. ${r} tanggal ${a}`,c=e.pangkat&&e.golongan?`${e.pangkat} / ${e.golongan}`:e.pangkat||e.golongan||`-`;return K([b(String(n+1),{w:v[0]}),b(`${e.nama||`-`}\nNIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${c}`,{w:v[1],align:`left`}),b(i?t.tempat_berangkat||`-`:`idem`,{w:v[2]}),b(i?t.tingkat_biaya_kode||`-`:`idem`,{w:v[3]}),b(i?t.jenis_angkutan_nama||`-`:`idem`,{w:v[4]}),b(i?s:`idem`,{w:v[5]}),b(i?d(o):`idem`,{w:v[6]}),b(d(t.tanggal_berangkat),{w:v[7]}),b(d(t.tanggal_kembali),{w:v[8]}),b(`${t.durasi_hari||`-`} Hari`,{w:v[9]}),b(``,{w:v[10]})])}),w=[11e3,4590],T=q(w,[K([G(B(``),{w:w[0]}),G([B(z(`Jakarta, ${a}`,{sz:16}),{align:`center`,after:15}),B(z(`Mengetahui/Menyetujui:`,{sz:16}),{align:`center`,after:15}),B(z(`Pejabat Pembuat Komitmen`,{sz:16}),{align:`center`,after:680}),B(z(String(u).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),B(z(`NIP. ${f}`,{sz:16}),{align:`center`})].join(``),{w:w[1]})])],{bordered:!1,pad:{t:160,l:0,b:0,r:0}});return{xml:[h,_,B(``,{after:80}),q(v,[x,S,...C],{bordered:!0,pad:{t:45,l:60,b:45,r:60}}),T].join(``),sect:{landscape:!0,topMm:10,rightMm:11,bottomMm:10,leftMm:11}}}function re(e,t){let{suratTugas:n,pegawaiList:r=[],tanggalBerangkat:i=`-`,tanggalKembali:a=`-`,tujuanPerjalanan:o=`-`,ppkNama:s=`-`,ppkNip:c=`-`}=e,l=r.length>0?r:[null],d=n.is_multi_trip&&Array.isArray(n.rute_perjalanan)&&n.rute_perjalanan.length>0?n.rute_perjalanan:null,f=n.tempat_berangkat||`-`,p=d&&d[0]?.tujuan||o,m=d&&d[0]?.tanggal_berangkat?u(d[0].tanggal_berangkat):i,h=[620,4849,4849];return{xml:l.map(e=>{let n=[`II`,`III`,`IV`,`V`].map((e,t)=>{let n=d?d[t]:t===0?{tujuan:o,tanggal_berangkat:null,tanggal_kembali:null}:null,r=d?d[t+1]:null,s=n?n.tujuan||o:`____________________`,c=n?d?u(n.tanggal_berangkat):i:`______________`,l=n?n.tujuan||o:`______________`,p=n?r&&r.tujuan||f:`_____________________`,m=n?d?u(r?.tanggal_berangkat||n.tanggal_kembali):a:`______________`;return K([G(B(z(e,{b:!0,sz:15}),{align:`center`}),{w:h[0]}),G([B(z(`Tiba di           : ${s}\nPada tanggal : ${c}\nKepala          : ____________________`,{sz:15}),{line:215,after:300}),B(z(`(                                    )
NIP. ____________________`,{sz:15}),{align:`center`,line:215})].join(``),{w:h[1]}),G([B(z(`Berangkat dari : ${l}\nKe                   : ${p}\nPada tanggal   : ${m}\nKepala             : ____________________`,{sz:15}),{line:215,after:200}),B(z(`(                                    )
NIP. ____________________`,{sz:15}),{align:`center`,line:215})].join(``),{w:h[2]})],{minHeight:1550})}),r=[K([G(B(z(e?.nama||``,{b:!0,sz:16}),{align:`center`}),{w:h[0]+h[1],span:2,vAlign:`center`}),G([B(z(`I. Berangkat dari : ${f}\nKe                     : ${p}\nPada tanggal      : ${m}`,{sz:15}),{line:215,after:80}),B(z(`Pejabat Pembuat Komitmen`,{sz:15}),{align:`center`,after:360}),B(z(s,{b:!0,u:!0,sz:15}),{align:`center`}),B(z(`NIP. ${c}`,{sz:15}),{align:`center`})].join(``),{w:h[2]})],{minHeight:1650}),...n,K([G(B(z(`VI`,{b:!0,sz:15}),{align:`center`}),{w:h[0]}),G([B(z(`Tiba di           : ${f}\nPada tanggal : ${a}`,{sz:15}),{line:215,after:120}),B(z(`Pejabat Pembuat Komitmen`,{sz:15}),{align:`center`,after:360}),B(z(s,{b:!0,u:!0,sz:15}),{align:`center`}),B(z(`NIP. ${c}`,{sz:15}),{align:`center`})].join(``),{w:h[1]}),G([B(z(`Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.`,{sz:15}),{line:215,after:80}),B(z(`Pejabat Pembuat Komitmen`,{sz:15}),{align:`center`,after:340}),B(z(s,{b:!0,u:!0,sz:15}),{align:`center`}),B(z(`NIP. ${c}`,{sz:15}),{align:`center`})].join(``),{w:h[2]})],{minHeight:1650}),K([G(B(z(`VII`,{b:!0,sz:15}),{align:`center`}),{w:h[0]}),G(B(z(`Catatan Lain-lain:`,{sz:15})),{w:h[1]+h[2],span:2})]),K([G(B(z(`VIII`,{b:!0,sz:15}),{align:`center`}),{w:h[0]}),G(B(z(`PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.`,{sz:14}),{line:210}),{w:h[1]+h[2],span:2})])];return[B(H(t,22),{align:`center`,after:30}),B(z(`- 2 -`,{b:!0,sz:16}),{align:`center`,after:80}),q(h,r,{bordered:!0,pad:{t:45,l:70,b:45,r:70}})].join(``)}).join(V()),sect:{landscape:!1,topMm:9,rightMm:14,bottomMm:9,leftMm:14}}}function ie(e,t,n=null){let{suratTugas:r,pegawaiList:i=[],nomorSPD:a=`-`,ppkNama:o=`-`,ppkNip:s=`-`,bendaharaNama:c=null,bendaharaNip:l=null}=e,u=n===`ALL`?i:Array.isArray(n)&&n.length>0?i.filter(e=>n.includes(String(e.id))):i.slice(0,1),d=u.length>0?u:i.slice(0,1),f=r.tanggal_rpd||r.tanggal_surat||r.tanggal_berangkat,p={top:W(`none`),bottom:W(`none`),left:W(`single`,6,`000000`),right:W(`single`,6,`000000`)},_={top:W(`none`),bottom:W(`none`),left:W(`single`,6,`000000`),right:W(`none`)},v={top:W(`none`),bottom:W(`none`),left:W(`none`),right:W(`single`,6,`000000`)},y={top:W(`single`,6,`000000`),bottom:W(`single`,6,`000000`),left:W(`single`,6,`000000`),right:W(`none`)},b={top:W(`single`,6,`000000`),bottom:W(`single`,6,`000000`),left:W(`none`),right:W(`single`,6,`000000`)};return{xml:d.map(e=>{let n=Array.isArray(e.rpd_items)?e.rpd_items:[],r=n.length>0?n.reduce((e,t)=>e+(Number(t.jumlah)||g(t)),0):Number(e.rpd_total)||0,i=e.rpd_telah_dibayar!==null&&e.rpd_telah_dibayar!==void 0?Number(e.rpd_telah_dibayar):r,u=r-i,d=[2500,3818,4e3],x=q(d,[K([G(B(``),{w:d[0]}),G(B(H(t,21),{align:`center`}),{w:d[1],vAlign:`center`}),G(B([z(`LAMPIRAN II
`,{b:!0,sz:11}),z(`PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,
PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,{sz:11})],{line:205}),{w:d[2]})])],{bordered:!1,pad:{t:0,l:20,b:20,r:0}}),S=[560,2400,200,7158],C=q(S,[K([G(B(``),{w:S[0]}),G(B(z(`Lampiran SPD Nomor`,{sz:16})),{w:S[1]}),G(B(z(`:`,{sz:16})),{w:S[2]}),G(B(z(a||`[Belum diisi TU]`,{b:!0,sz:16})),{w:S[3]})]),K([G(B(``),{w:S[0]}),G(B(z(`Tanggal`,{sz:16})),{w:S[1]}),G(B(z(`:`,{sz:16})),{w:S[2]}),G(B(z(ee(f),{sz:16})),{w:S[3]})])],{bordered:!1,pad:{t:10,l:0,b:10,r:0}}),w=[560,4640,3260,420,1438],T=K([G(B(z(`No.`,{b:!0,sz:17}),{align:`center`}),{w:w[0],vAlign:`center`}),G(B(z(`Uraian/Keterangan`,{b:!0,sz:17}),{align:`center`}),{w:w[1],vAlign:`center`}),G(B(z(`Perincian Biaya`,{b:!0,sz:17}),{align:`center`}),{w:w[2],vAlign:`center`}),G(B(z(`Jumlah`,{b:!0,sz:17}),{align:`center`}),{w:w[3]+w[4],span:2,vAlign:`center`})],{tblHeader:!0}),E=n.length===0?[K([G(B(z(`Belum ada rincian komponen biaya untuk pegawai ini.`,{i:!0,sz:16,color:`64748B`}),{align:`center`}),{w:w.reduce((e,t)=>e+t,0),span:5})])]:n.map((e,t)=>{let n=Number(e.jumlah)||g(e);return K([G(B(z(String(t+1),{sz:16}),{align:`center`}),{w:w[0],borders:p}),G(B(z(e.uraian||e.jenis||`-`,{sz:16})),{w:w[1],borders:p}),G(B(z(L(e),{sz:16})),{w:w[2],borders:p}),G(B(z(`Rp`,{sz:16})),{w:w[3],borders:_,pad:{t:40,l:60,b:40,r:0}}),G(B(z(m(n),{sz:16}),{align:`right`}),{w:w[4],borders:v,pad:{t:40,l:0,b:40,r:60}})])}),D=K([G(B(``),{w:w[0],borders:p}),G(B(``),{w:w[1],borders:p}),G(B(``),{w:w[2],borders:p}),G(B(``),{w:w[3],borders:_}),G(B(``),{w:w[4],borders:v})],{minHeight:220}),O=K([G(B(z(`Jumlah`,{b:!0,sz:17}),{align:`right`}),{w:w[0]+w[1]+w[2],span:3}),G(B(z(`Rp`,{b:!0,sz:17})),{w:w[3],borders:y,pad:{t:45,l:60,b:45,r:0}}),G(B(z(m(r),{b:!0,sz:17}),{align:`right`}),{w:w[4],borders:b,pad:{t:45,l:0,b:45,r:60}})]),k=K([G(B([z(`Terbilang : `,{b:!0,sz:16}),z(h(r),{b:!0,i:!0,sz:16})],{align:`center`}),{w:w.reduce((e,t)=>e+t,0),span:5})]),A=[5e3,318,5e3],j=q(A,[K([G([B(z(` `,{sz:16}),{after:15}),B(z(`Telah dibayar sejumlah`,{sz:16}),{indentLeft:300,after:15}),B(z(`Rp${m(i)}`,{b:!0,sz:16}),{indentLeft:300,after:120}),B(z(`Bendahara Pengeluaran`,{sz:16}),{align:`center`,after:620}),B(z(c||`........................................`,{b:!0,u:!0,sz:16}),{align:`center`,after:15}),B(z(`NIP. ${l||`-`}`,{sz:16}),{align:`center`})].join(``),{w:A[0]}),G(B(``),{w:A[1]}),G([B(z(`Jakarta,                         ${F(f)}`,{sz:16}),{indentLeft:200,after:15}),B(z(`Telah menerima jumlah uang sebesar`,{sz:16}),{indentLeft:200,after:15}),B(z(`Rp${m(r)}`,{b:!0,sz:16}),{indentLeft:200,after:120}),B(z(`Yang Menerima`,{sz:16}),{align:`center`,after:620}),B(z(e.nama||`-`,{b:!0,u:!0,sz:16}),{align:`center`,after:15}),B(z(`NIP. ${e.nip||`-`}`,{sz:16}),{align:`center`})].join(``),{w:A[2]})])],{bordered:!1,pad:{t:80,l:0,b:80,r:0}}),M=[2500,200,420,1700,5498],N=q(M,[K([G(B(z(`Ditetapkan sejumlah`,{sz:16})),{w:M[0]}),G(B(z(`:`,{sz:16})),{w:M[1]}),G(B(z(`Rp.`,{sz:16})),{w:M[2]}),G(B(z(m(r),{b:!0,sz:16}),{align:`right`}),{w:M[3]}),G(B(``),{w:M[4]})]),K([G(B(z(`Yang telah dibayar`,{sz:16})),{w:M[0]}),G(B(z(`:`,{sz:16})),{w:M[1]}),G(B(z(`Rp.`,{sz:16})),{w:M[2]}),G(B(z(m(i),{b:!0,sz:16}),{align:`right`}),{w:M[3]}),G(B(``),{w:M[4]})]),K([G(B(z(`Sisa kurang/lebih`,{sz:16})),{w:M[0]}),G(B(z(`:`,{sz:16})),{w:M[1]}),G(B(z(`Rp.`,{sz:16})),{w:M[2]}),G(B(z(m(u),{b:!0,sz:16}),{align:`right`}),{w:M[3]}),G(B(``),{w:M[4]})])],{bordered:!1,pad:{t:15,l:0,b:15,r:0}}),P=[5600,4718],I=q(P,[K([G(B(``),{w:P[0]}),G([B(z(`Pejabat Pembuat Komitmen`,{sz:16}),{align:`center`,after:620}),B(z(String(o||`-`).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),B(z(`NIP. ${s||`-`}`,{sz:16}),{align:`center`})].join(``),{w:P[1]})])],{bordered:!1,pad:{t:40,l:0,b:0,r:0}});return[x,B(z(`RINCIAN BIAYA PERJALANAN DINAS`,{b:!0,sz:20}),{align:`center`,before:40,after:80}),C,B(``,{after:40}),q(w,[T,...E,D,O,k],{bordered:!0,pad:{t:40,l:70,b:40,r:70}}),j,B(z(`PERHITUNGAN SPD RAMPUNG`,{b:!0,sz:17}),{align:`center`,before:80,after:80,borderTop:!0}),N,I].join(``)}).join(V()),sect:{landscape:!1,topMm:10,rightMm:14,bottomMm:10,leftMm:14}}}function ae(e){let{suratTugas:t,pegawaiList:n=[],tujuanPerjalanan:r=`-`,ppkNama:i=`-`,ppkNip:a=`-`,bendaharaNama:o=null,bendaharaNip:s=null}=e,c=t.tanggal_rpd||t.tanggal_surat||t.tanggal_berangkat,l=n.map(e=>{let t=(Array.isArray(e.rpd_items)&&e.rpd_items.length>0?e.rpd_items:[{jenis:`-`,jumlah_satuan:``,besaran:0,jumlah:0,persentase:100}]).map(e=>{let t=Number(e.jumlah)||g(e),n=e.mata_uang===`USD`?Math.round((Number(e.besaran)||0)*(Number(e.kurs)||1)):Number(e.besaran)||0;return{...e,besaran_idr:n,jumlah_idr:t}});return{peg:e,items:t,total:t.reduce((e,t)=>e+t.jumlah_idr,0)}}),u=l.reduce((e,t)=>e+t.total,0),d=[3400,12190],f=q(d,[K([G(B(z(`Pusat Pendidikan dan Pelatihan
Kementerian Luar Negeri`,{sz:15}),{align:`center`,line:215}),{w:d[0],borders:{top:W(`none`),left:W(`none`),right:W(`none`),bottom:W(`single`,6,`000000`)}}),G(B(``),{w:d[1]})])],{bordered:!1,pad:{t:0,l:0,b:30,r:0}}),p=[580,3250,2300,620,1720,1720,1100,1900,2400],h=(e,t={})=>G(B(z(e,{b:!0,sz:15}),{align:`center`,line:210}),{fill:`E2E8F0`,vAlign:`center`,...t}),_=K([h(`No.`,{w:p[0],vMerge:`restart`}),h(`Nama/NIP/Jabatan/Golongan`,{w:p[1],vMerge:`restart`}),h(`Penerimaan`,{w:p[2]+p[3]+p[4]+p[5]+p[6]+p[7],span:6}),h(`Data Rekening`,{w:p[8],vMerge:`restart`})],{tblHeader:!0}),v=K([h(``,{w:p[0],vMerge:`continue`}),h(``,{w:p[1],vMerge:`continue`}),h(`Jenis`,{w:p[2]}),h(`hr`,{w:p[3]}),h(`Besaran`,{w:p[4]}),h(`Jumlah`,{w:p[5]}),h(`Persentase`,{w:p[6]}),h(`Total`,{w:p[7]}),h(``,{w:p[8],vMerge:`continue`})],{tblHeader:!0}),y=[];l.forEach(({peg:e,items:t,total:n},r)=>{t.forEach((i,a)=>{let o=a===0,s=a===t.length-1,c={top:W(`none`),bottom:s?W(`single`,6,`000000`):W(`none`),left:W(`single`,6,`000000`),right:W(`single`,6,`000000`)};y.push(K([G(B(z(o?String(r+1):``,{sz:15}),{align:`center`}),{w:p[0],vMerge:o?`restart`:`continue`,vAlign:`center`}),G(o?B([z(`${e.nama}\n`,{b:!0,sz:15}),z(`NIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${[e.pangkat,e.golongan].filter(Boolean).join(`/ `)||`-`}`,{sz:15})],{line:215}):B(``),{w:p[1],vMerge:o?`restart`:`continue`}),G(B(z(i.jenis||i.uraian||`-`,{sz:15}),{line:210}),{w:p[2],borders:c}),G(B(z(i.jumlah_satuan?String(i.jumlah_satuan):``,{sz:15}),{align:`center`}),{w:p[3],borders:c}),G(B(z(i.besaran_idr>0?`Rp ${m(i.besaran_idr)}`:``,{sz:15}),{align:`right`}),{w:p[4],borders:c}),G(B(z(i.jumlah_idr>0?`Rp ${m(i.jumlah_idr)}`:``,{sz:15}),{align:`right`}),{w:p[5],borders:c}),G(B(z(i.jumlah_idr>0?`${i.persentase??100}%`:``,{sz:15}),{align:`center`}),{w:p[6],borders:c}),G(B(z(o?`Rp ${m(n)}`:``,{b:!0,sz:15}),{align:`right`}),{w:p[7],vMerge:o?`restart`:`continue`,vAlign:`center`}),G(o?B([z(`${e.nama_rekening||e.nama}\n`,{b:!0,sz:15}),z(`${e.no_rekening||`-`}\n${String(e.kode_bank||`-`).toUpperCase()}`,{sz:15})],{align:`center`,line:215}):B(``),{w:p[8],vMerge:o?`restart`:`continue`})]))})});let b=K([G(B(z(`TOTAL`,{b:!0,sz:16}),{align:`center`}),{w:p[0]+p[1]+p[2]+p[3]+p[4]+p[5]+p[6],span:7,fill:`E2E8F0`,vAlign:`center`}),G(B(z(`Rp ${m(u)}`,{b:!0,sz:16}),{align:`right`}),{w:p[7],fill:`E2E8F0`,vAlign:`center`}),G(B(``),{w:p[8],fill:`E2E8F0`})]),x=[5800,3990,5800],S=q(x,[K([G([B(z(`Mengetahui/Menyetujui,`,{sz:16}),{align:`center`,after:15}),B(z(`Pejabat Pembuat Komitmen`,{sz:16}),{align:`center`,after:640}),B(z(String(i||`-`).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),B(z(`NIP. ${a||`-`}`,{sz:16}),{align:`center`})].join(``),{w:x[0]}),G(B(``),{w:x[1]}),G([B(z(`Jakarta, ${F(c)}`,{sz:16}),{align:`center`,after:15}),B(z(`Yang membayarkan,`,{sz:16}),{align:`center`,after:15}),B(z(`Bendahara Pengeluaran`,{sz:16}),{align:`center`,after:560}),B(z(String(o||`........................................`).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),B(z(`NIP. ${s||`-`}`,{sz:16}),{align:`center`})].join(``),{w:x[2]})])],{bordered:!1,pad:{t:140,l:0,b:0,r:0}});return{xml:[f,B(z(`DAFTAR NOMINATIF BIAYA PERJALANAN DINAS`,{b:!0,sz:20}),{align:`center`,before:80,after:30}),B(z(`Dalam rangka ${t.perihal_nota||`-`}, di ${r||`-`} pada tanggal ${I(t.tanggal_berangkat,t.tanggal_kembali)}`,{b:!0,sz:16}),{align:`center`,after:120}),q(p,[_,v,...y,b],{bordered:!0,pad:{t:35,l:60,b:35,r:60}}),S].join(``),sect:{landscape:!0,topMm:10,rightMm:11,bottomMm:10,leftMm:11}}}function oe(e,t){let n=[];e.forEach((t,r)=>{n.push(t.xml),r<e.length-1&&n.push(`<w:p><w:pPr>${J(t.sect)}</w:pPr></w:p>`)});let r=e[e.length-1]?.sect||{},i=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
  xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${n.join(`
`)}
    ${J(r)}
  </w:body>
</w:document>`,a=[`<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,`<Relationship Id="rIdRedBar" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/redbar.png"/>`],o=[{name:`word/media/redbar.png`,data:A}];return t&&(a.push(`<Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>`),o.push({name:`word/media/logo.png`,data:t.bytes})),o.push({name:`[Content_Types].xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`},{name:`_rels/.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`},{name:`word/_rels/document.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${a.join(`
  `)}
</Relationships>`},{name:`word/styles.xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:docDefaults>
    <w:rPrDefault>
      <w:rPr>
        <w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>
        <w:sz w:val="19"/>
        <w:szCs w:val="19"/>
      </w:rPr>
    </w:rPrDefault>
    <w:pPrDefault>
      <w:pPr>
        <w:spacing w:before="0" w:after="0" w:line="240" w:lineRule="auto"/>
      </w:pPr>
    </w:pPrDefault>
  </w:docDefaults>
</w:styles>`},{name:`word/document.xml`,data:i}),E(o)}function se(e,t){let n=new Blob([e],{type:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=t,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1500)}async function ce({activeDocument:e,commonProps:t,visibleRpdPegawaiIds:n=null}){j=1;let r=e===`st`||e===`spd`||e===`visum`||e===`rpd`?await R():null,i={st:()=>Y(t,r),spd:()=>te(t,r),lampiran:()=>ne(t),visum:()=>re(t,r),rpd:()=>ie(t,r,n),nominatif:()=>ae(t)};se(oe([(i[e]||i.st)()],r),`surat-tugas-${e}-${String(t.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.docx`)}async function le({commonProps:e}){j=1;let t=await R();se(oe([Y(e,t),te(e,t),ne(e),re(e,t),ie(e,t,`ALL`),ae(e)],t),`paket-lengkap-surat-tugas-${String(e.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.docx`)}var ue=`/images/kemlu-logo-surat.png?v=3`;function X(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function de(e){let t=e,n=``;for(;t>0;){let e=(t-1)%26;n=String.fromCharCode(65+e)+n,t=Math.floor((t-1)/26)}return n}function fe(e){if(!e)return`-`;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}function pe(e){if(!e)return new Date().toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}function me(e,t){if(!e&&!t)return`-`;let n=e=>{if(!e)return null;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?null:n},r=n(e),i=n(t);if(r&&i){if(r.getMonth()===i.getMonth()&&r.getFullYear()===i.getFullYear()){let e=i.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});return r.getDate()===i.getDate()?`${r.getDate()} ${e}`:`${r.getDate()} - ${i.getDate()} ${e}`}return`${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})} - ${i.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}`}let a=r||i;return a?a.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`-`}function he(e){let t=Number(e.jumlah_satuan)||0,n=e.satuan||`Hari`,r=Number(e.persentase??100),i=Number(e.besaran)||0;if(e.mata_uang===`USD`){let a=Number(e.kurs)||0;return`${t} ${n}  x  ${r}%  x  $ ${m(i)}  x  Kurs ${m(a)}`}return`${t} ${n}  x  ${r}%  x  Rp ${m(i)}`}async function ge(){try{let e=new URL(ue,window.location.href).href,t=await fetch(e,{credentials:`same-origin`});if(!t.ok)return null;let n=await t.arrayBuffer(),r=new Uint8Array(n),i=new Blob([r],{type:`image/png`}),a=URL.createObjectURL(i),o=await new Promise(e=>{let t=new Image;t.onload=()=>{URL.revokeObjectURL(a),e({width:t.naturalWidth||300,height:t.naturalHeight||200})},t.onerror=()=>{URL.revokeObjectURL(a),e({width:300,height:200})},t.src=a});return{bytes:r,width:o.width,height:o.height}}catch{return null}}var Z={BODY:0,BODY_BOLD:1,BODY_UNDERLINE_BOLD:2,BODY_ITALIC_SM:3,BODY_SM:4,TITLE:5,TITLE_UNDERLINE:6,SUBTITLE:7,PARA_JUSTIFY:8,CENTER:9,CENTER_BOLD:10,CENTER_BOLD_UNDERLINE:11,RED_MARK:12,TH_BLUE:13,TH_GRAY:14,TH_GRAY_MONEY:15,TD:16,TD_BOLD:17,TD_CENTER:18,TD_CENTER_BOLD:19,TD_RIGHT_BOLD:20,TD_MONEY:21,TD_MONEY_BOLD:22,TD_TERBILANG:23,TD_SIDE:24,TD_SIDE_CENTER:25,TD_SIDE_RP:26,TD_SIDE_NUM:27,TD_SUM_RP:28,TD_SUM_NUM:29,TOP_THICK_CENTER_BOLD:30,BOTTOM_THIN_CENTER:31,NUM_BOLD_RIGHT:32,BODY_TINY:33,TD_RP_MONEY:34,TD_RP_MONEY_BOLD:35,TH_WHITE:36,BODY_TINY_RIGHT_BLOCK:37,BODY_INDENT:38,BODY_BOLD_INDENT:39,BODY_UL_BOLD_INDENT:40};function _e(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
  <numFmts count="2">
    <numFmt numFmtId="164" formatCode="#,##0"/>
    <numFmt numFmtId="165" formatCode="&quot;Rp &quot;#,##0"/>
  </numFmts>
  <fonts count="10">
    <font><sz val="9.5"/><name val="Arial"/></font>
    <font><b/><sz val="9.5"/><name val="Arial"/></font>
    <font><b/><u/><sz val="9.5"/><name val="Arial"/></font>
    <font><i/><sz val="8"/><color rgb="FF334155"/><name val="Arial"/></font>
    <font><sz val="8.5"/><name val="Arial"/></font>
    <font><b/><sz val="11.5"/><name val="Arial"/></font>
    <font><b/><u/><sz val="12"/><name val="Arial"/></font>
    <font><b/><i/><sz val="9"/><name val="Arial"/></font>
    <font><sz val="6.5"/><name val="Arial"/></font>
    <font><b/><sz val="8.5"/><name val="Arial"/></font>
  </fonts>
  <fills count="5">
    <fill><patternFill patternType="none"/></fill>
    <fill><patternFill patternType="gray125"/></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFB40000"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFCCEBF7"/><bgColor indexed="64"/></patternFill></fill>
    <fill><patternFill patternType="solid"><fgColor rgb="FFE2E8F0"/><bgColor indexed="64"/></patternFill></fill>
  </fills>
  <borders count="8">
    <border><left/><right/><top/><bottom/><diagonal/></border>
    <border>
      <left style="thin"><color rgb="FF000000"/></left>
      <right style="thin"><color rgb="FF000000"/></right>
      <top style="thin"><color rgb="FF000000"/></top>
      <bottom style="thin"><color rgb="FF000000"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF000000"/></left>
      <right style="thin"><color rgb="FF000000"/></right>
      <top/><bottom/><diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF000000"/></left>
      <right/><top/><bottom/><diagonal/>
    </border>
    <border>
      <left/>
      <right style="thin"><color rgb="FF000000"/></right>
      <top/><bottom/><diagonal/>
    </border>
    <border>
      <left style="thin"><color rgb="FF000000"/></left>
      <right/>
      <top style="thin"><color rgb="FF000000"/></top>
      <bottom style="thin"><color rgb="FF000000"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left/>
      <right style="thin"><color rgb="FF000000"/></right>
      <top style="thin"><color rgb="FF000000"/></top>
      <bottom style="thin"><color rgb="FF000000"/></bottom>
      <diagonal/>
    </border>
    <border>
      <left/><right/>
      <top style="medium"><color rgb="FF000000"/></top>
      <bottom/><diagonal/>
    </border>
  </borders>
  <cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
  <cellXfs count="41">
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="5" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="6" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="justify" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="2" borderId="0" xfId="0" applyFill="1"/>
    <xf numFmtId="0" fontId="1" fillId="3" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="4" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="165" fontId="9" fillId="4" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="164" fontId="4" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="top"/></xf>
    <xf numFmtId="164" fontId="9" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="7" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="2" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="2" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="3" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="top"/></xf>
    <xf numFmtId="164" fontId="4" fillId="0" borderId="4" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="top"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="5" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="left" vertical="center"/></xf>
    <xf numFmtId="164" fontId="9" fillId="0" borderId="6" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="7" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center"/></xf>
    <xf numFmtId="0" fontId="4" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="164" fontId="9" fillId="0" borderId="0" xfId="0" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="top"/></xf>
    <xf numFmtId="0" fontId="8" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" wrapText="1"/></xf>
    <xf numFmtId="165" fontId="4" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="top"/></xf>
    <xf numFmtId="165" fontId="9" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="right" vertical="center"/></xf>
    <xf numFmtId="0" fontId="9" fillId="0" borderId="1" xfId="0" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="8" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="6" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="5" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="5" wrapText="1"/></xf>
    <xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment horizontal="left" vertical="top" indent="5" wrapText="1"/></xf>
  </cellXfs>
</styleSheet>`}function Q(e,t,{landscape:n=!1}={}){let r=[],i=[],a=[],o=[];function s(){r.length>0&&o.push(r.length)}function c(e,t){let n=r.length+1,a=new Map;for(let e of t){let t=e.c,r=e.c2??t,o=e.r2?n+e.r2:n,s=e.s??Z.BODY;if(a.set(t,{val:e.v??``,rich:e.rich??null,num:e.num??!1,s}),r>t||o>n){i.push({r1:n,c1:t,r2:o,c2:r,s});for(let e=t+1;e<=r;e+=1)a.has(e)||a.set(e,{val:``,rich:null,num:!1,s})}}return r.push({rowNum:n,height:e,cellMap:a}),n}function l({col:e,colOffPx:t=0,row:n,rowOffPx:r=0,heightPx:i=96}){a.push({col:e,colOffPx:t,row:n,rowOffPx:r,heightPx:i})}function u({isFirst:e=!1,hasDrawing:a=!1}={}){for(let e of i)if(e.r2>e.r1)for(let t=e.r1+1;t<=e.r2;t+=1){let n=r[t-1];if(n)for(let t=e.c1;t<=e.c2;t+=1)n.cellMap.has(t)||n.cellMap.set(t,{val:``,rich:null,num:!1,s:e.s})}let s=t.map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${e}" customWidth="1"/>`).join(``),c=r.map(({rowNum:e,height:t,cellMap:n})=>{let r=Array.from(n.keys()).sort((e,t)=>e-t).map(t=>{let r=n.get(t),i=`${de(t)}${e}`;if(r.rich&&Array.isArray(r.rich)){let e=r.rich.map(e=>{let t=[`<sz val="`+(e.sz||9.5)+`"/>`,`<rFont val="Arial"/>`];return e.b&&t.unshift(`<b/>`),e.i&&t.unshift(`<i/>`),e.u&&t.unshift(`<u/>`),`<r><rPr>${t.join(``)}</rPr><t xml:space="preserve">${X(e.t)}</t></r>`}).join(``);return`<c r="${i}" s="${r.s}" t="inlineStr"><is>${e}</is></c>`}return r.num&&r.val!==``&&r.val!==null&&r.val!==void 0?`<c r="${i}" s="${r.s}"><v>${Number(r.val)||0}</v></c>`:r.val===``||r.val===null||r.val===void 0?`<c r="${i}" s="${r.s}"/>`:`<c r="${i}" s="${r.s}" t="inlineStr"><is><t xml:space="preserve">${X(r.val)}</t></is></c>`}).join(``);return`<row r="${e}"${t?` ht="${t}" customHeight="1"`:``}>${r}</row>`}).join(``),l=i.length>0?`<mergeCells count="${i.length}">${i.map(e=>`<mergeCell ref="${de(e.c1)}${e.r1}:${de(e.c2)}${e.r2}"/>`).join(``)}</mergeCells>`:``,u=o.length>0?`<rowBreaks count="${o.length}" manualBreakCount="${o.length}">${o.map(e=>`<brk id="${e}" max="16383" man="1"/>`).join(``)}</rowBreaks>`:``;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <sheetViews><sheetView${e?` tabSelected="1"`:``} showGridLines="0" workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  <cols>${s}</cols>
  <sheetData>${c}</sheetData>
  ${l}
  <pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.2" footer="0.2"/>
  <pageSetup paperSize="9" orientation="${n?`landscape`:`portrait`}" fitToWidth="1" fitToHeight="0"/>
  ${u}
  ${a?`<drawing r:id="rId1"/>`:``}
</worksheet>`}return{name:e.slice(0,31),addRow:c,addLogo:l,addPageBreak:s,drawings:a,toXml:u}}function ve(e,t){let n=9525,r=t.height>0?t.width/t.height:1.5;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
${e.map((e,t)=>{let i=Math.round(e.heightPx*n),a=Math.round(e.heightPx*r*n),o=Math.round(e.colOffPx*n),s=Math.round(e.rowOffPx*n);return`
  <xdr:oneCellAnchor>
    <xdr:from>
      <xdr:col>${e.col}</xdr:col>
      <xdr:colOff>${o}</xdr:colOff>
      <xdr:row>${e.row}</xdr:row>
      <xdr:rowOff>${s}</xdr:rowOff>
    </xdr:from>
    <xdr:ext cx="${a}" cy="${i}"/>
    <xdr:pic>
      <xdr:nvPicPr>
        <xdr:cNvPr id="${t+2}" name="Logo Kemlu ${t+1}"/>
        <xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr>
      </xdr:nvPicPr>
      <xdr:blipFill>
        <a:blip r:embed="rId1"/>
        <a:stretch><a:fillRect/></a:stretch>
      </xdr:blipFill>
      <xdr:spPr>
        <a:xfrm><a:off x="0" y="0"/><a:ext cx="${a}" cy="${i}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
      </xdr:spPr>
    </xdr:pic>
    <xdr:clientData/>
  </xdr:oneCellAnchor>`}).join(``)}
</xdr:wsDr>`}function ye(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,tanggalSurat:i=`-`,tanggalBerangkat:a=`-`,tanggalKembali:o=`-`,tahunAnggaran:s=`-`,kapusNama:c=null,kapusNip:l=null}=e,d=t.sumber_asal===`INTERNAL`?`Nota Dinas`:`Undangan`,f=o!==`-`&&o!==a?`${a} s.d. ${o}`:a,p=t.perihal_nota||`-`,m=t.perihal_bawah||t.perihal_nota||`-`,h=Q(`1. Surat Tugas`,[7,33,25,26,2.2],{landscape:!1});return h.addLogo({col:1,colOffPx:195,row:0,rowOffPx:6,heightPx:108}),h.addRow(92,[{c:1,c2:4,v:``,s:Z.CENTER},{c:5,r2:2,v:``,s:Z.RED_MARK}]),h.addRow(20,[{c:1,c2:4,v:`SURAT TUGAS`,s:Z.TITLE_UNDERLINE}]),h.addRow(18,[{c:1,c2:4,v:`Nomor: ${r}`,s:Z.SUBTITLE}]),h.addRow(10,[]),h.addRow(48,[{c:1,c2:4,s:Z.PARA_JUSTIFY,rich:[{t:`Dalam rangka `},{t:p,b:!0},{t:`, sesuai ${d} dari `},{t:t.pengirim_nota||`-`,b:!0},{t:` Nomor `},{t:t.nomor_nota||`-`,b:!0},{t:` tanggal ${u(t.tanggal_nota)}, dengan ini kami menugaskan:`}]}]),h.addRow(8,[]),h.addRow(24,[{c:1,v:`No`,s:Z.TH_BLUE},{c:2,v:`Nama/NIP`,s:Z.TH_BLUE},{c:3,v:`Pangkat/Golongan`,s:Z.TH_BLUE},{c:4,v:`Jabatan`,s:Z.TH_BLUE}]),n.length>0?n.forEach((e,t)=>{h.addRow(32,[{c:1,v:t+1,num:!0,s:Z.TD_CENTER},{c:2,v:`${e.nama||`-`}\nNIP. ${e.nip||`-`}`,s:Z.TD},{c:3,v:`${e.pangkat||`-`} / ${e.golongan||`-`}`,s:Z.TD},{c:4,v:e.jabatan||`-`,s:Z.TD}])}):h.addRow(22,[{c:1,c2:4,v:`Belum ada data personel.`,s:Z.TD_CENTER}]),h.addRow(10,[]),h.addRow(32,[{c:1,c2:4,s:Z.PARA_JUSTIFY,rich:[{t:`untuk menghadiri `},{t:m,b:!0},{t:` pada tanggal `},{t:f,b:!0},{t:`.`}]}]),h.addRow(34,[{c:1,c2:4,v:`Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran ${s}.`,s:Z.PARA_JUSTIFY}]),h.addRow(30,[{c:1,c2:4,v:`Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.`,s:Z.PARA_JUSTIFY}]),h.addRow(20,[{c:1,c2:4,v:`Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.`,s:Z.PARA_JUSTIFY}]),h.addRow(16,[]),h.addRow(16,[{c:3,c2:4,v:`Dikeluarkan di Jakarta`,s:Z.BODY_INDENT}]),h.addRow(16,[{c:3,c2:4,v:`Pada tanggal ${i}`,s:Z.BODY_INDENT}]),h.addRow(18,[{c:3,c2:4,v:`Kepala Pusat Pendidikan dan Pelatihan`,s:Z.BODY_BOLD_INDENT}]),h.addRow(48,[]),h.addRow(16,[{c:3,c2:4,v:c||`..............................`,s:Z.BODY_UL_BOLD_INDENT}]),h.addRow(16,[{c:3,c2:4,v:`NIP. ${l||`..............................`}`,s:Z.BODY_INDENT}]),h.addRow(14,[]),h.addRow(15,[{c:1,c2:4,v:`Tembusan:`,s:Z.BODY_SM}]),h.addRow(15,[{c:1,c2:4,v:`  1. Administrator AMS/PMS`,s:Z.BODY_SM}]),h.addRow(15,[{c:1,c2:4,v:`  2. Yang bersangkutan`,s:Z.BODY_SM}]),h.addRow(15,[{c:1,c2:4,v:`  3. Arsip`,s:Z.BODY_SM}]),h}function be(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,nomorSPD:i=`-`,tanggalSurat:a=`-`,tanggalBerangkat:o=`-`,tanggalKembali:s=`-`,tujuanPerjalanan:c=`-`,tahunAnggaran:l=`-`,ppkNama:u=`-`,ppkNip:d=`-`}=e,p=n[0]||{nama:`-`,nip:`-`,pangkat:`-`,golongan:`-`,jabatan:`-`},m=n.length>1,h=n.slice(1),g=h.length>0?h.map((e,t)=>`${t+1}. ${e.nama}`).join(`
`):`1.
2.
3.
4.
5.`,_=`${c}${t.no_setneg?` (Izin Setneg No: ${t.no_setneg})`:``}`,v=Q(`2. SPD Lembar 1`,[6,36,26,28],{landscape:!1});return v.addLogo({col:1,colOffPx:205,row:0,rowOffPx:4,heightPx:88}),v.addRow(76,[{c:1,c2:3,v:``,s:Z.BODY},{c:4,v:`LAMPIRAN I
PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,s:Z.BODY_TINY}]),v.addRow(34,[{c:1,c2:2,v:`KEMENTERIAN LUAR NEGERI
(PUSAT PENDIDIKAN DAN PELATIHAN)`,s:Z.CENTER_BOLD},{c:4,v:`Lembar : 1\nKode    : -\nNomor  : ${i}`,s:Z.BODY_SM}]),v.addRow(24,[{c:1,c2:4,v:`SURAT PERJALANAN DINAS`,s:Z.TITLE}]),v.addRow(20,[{c:1,v:1,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Pejabat Pembuat Komitmen`,s:Z.TD},{c:3,c2:4,v:String(u).toUpperCase(),s:Z.TD_BOLD}]),v.addRow(20,[{c:1,r2:1,v:2,num:!0,s:Z.TD_CENTER_BOLD},{c:2,r2:1,v:`Nama/NIP Pegawai yang melaksanakan perjalanan dinas`,s:Z.TD},{c:3,c2:4,v:m?`${p.nama}, dkk`:p.nama,s:Z.TD}]),v.addRow(20,[{c:3,c2:4,v:m?`Terlampir`:`NIP. ${p.nip}`,s:Z.TD}]),v.addRow(20,[{c:1,r2:2,v:3,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`a. Pangkat dan Golongan`,s:Z.TD},{c:3,c2:4,v:m?`Terlampir`:`${p.pangkat} (Gol. ${p.golongan})`,s:Z.TD}]),v.addRow(20,[{c:2,v:`b. Jabatan/Instansi`,s:Z.TD},{c:3,c2:4,v:m?`Terlampir`:`${p.jabatan} / Pusat Pendidikan dan Pelatihan`,s:Z.TD}]),v.addRow(20,[{c:2,v:`c. Tingkat Biaya Perjalanan Dinas`,s:Z.TD},{c:3,c2:4,v:m?`Terlampir`:`Tingkat ${t.tingkat_biaya_kode||`-`}`,s:Z.TD}]),v.addRow(34,[{c:1,v:4,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Maksud Perjalanan Dinas`,s:Z.TD},{c:3,c2:4,v:t.perihal_nota||`-`,s:Z.TD}]),v.addRow(20,[{c:1,v:5,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Alat angkutan yang dipergunakan`,s:Z.TD},{c:3,c2:4,v:t.jenis_angkutan_nama||`-`,s:Z.TD}]),v.addRow(20,[{c:1,r2:1,v:6,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`a. Tempat berangkat`,s:Z.TD},{c:3,c2:4,v:t.tempat_berangkat||`-`,s:Z.TD}]),v.addRow(20,[{c:2,v:`b. Tempat tujuan`,s:Z.TD},{c:3,c2:4,v:_,s:Z.TD}]),v.addRow(20,[{c:1,r2:2,v:7,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`a. Lamanya Perjalanan Dinas`,s:Z.TD},{c:3,c2:4,v:`a. ${t.durasi_hari||`-`} (${f(Number(t.durasi_hari))}) hari`,s:Z.TD}]),v.addRow(20,[{c:2,v:`b. Tanggal Berangkat`,s:Z.TD},{c:3,c2:4,v:`b. ${o}`,s:Z.TD}]),v.addRow(20,[{c:2,v:`c. Tanggal harus kembali/tiba di tempat baru *)`,s:Z.TD},{c:3,c2:4,v:`c. ${s}`,s:Z.TD}]),v.addRow(20,[{c:1,r2:1,v:8,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Pengikut: Nama`,s:Z.TD},{c:3,v:`Tanggal Lahir`,s:Z.TD_CENTER},{c:4,v:`Keterangan`,s:Z.TD_CENTER}]),v.addRow(54,[{c:2,v:g,s:Z.TD},{c:3,v:``,s:Z.TD},{c:4,v:``,s:Z.TD}]),v.addRow(20,[{c:1,r2:1,v:9,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Pembebanan Anggaran`,s:Z.TD},{c:3,c2:4,v:``,s:Z.TD}]),v.addRow(28,[{c:2,v:`a. Instansi
b. Akun`,s:Z.TD},{c:3,c2:4,v:`a. Pusat Pendidikan dan Pelatihan\nb. DIPA Pusdiklat Kemlu Tahun Anggaran ${l}`,s:Z.TD}]),v.addRow(22,[{c:1,v:10,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Keterangan lain-lain`,s:Z.TD},{c:3,c2:4,v:`Surat Tugas No. ${r} tanggal ${a}`,s:Z.TD}]),v.addRow(16,[{c:1,c2:4,v:`*)coret yang tidak perlu`,s:Z.BODY_ITALIC_SM}]),v.addRow(10,[]),v.addRow(15,[{c:3,c2:4,v:`Dikeluarkan di: Jakarta`,s:Z.BODY_INDENT}]),v.addRow(15,[{c:3,c2:4,v:`Pada Tanggal: ${a}`,s:Z.BODY_INDENT}]),v.addRow(16,[{c:3,c2:4,v:`PEJABAT PEMBUAT KOMITMEN`,s:Z.BODY_BOLD_INDENT}]),v.addRow(40,[]),v.addRow(15,[{c:3,c2:4,v:String(u).toUpperCase(),s:Z.BODY_UL_BOLD_INDENT}]),v.addRow(15,[{c:3,c2:4,v:`NIP. ${d}`,s:Z.BODY_INDENT}]),v}function xe(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,nomorSPD:i=`-`,tanggalSurat:a=`-`,tanggalSuratRaw:o=null,tanggalBerangkat:s=`-`,tanggalKembali:c=`-`,tujuanPerjalanan:l=`-`,ppkNama:u=`-`,ppkNip:f=`-`}=e,p=c!==`-`&&c!==s?`${s} s.d ${c}`:s,m=Q(`3. Lampiran SPD`,[5,28,12,9,11,20,10,11,11,9,7],{landscape:!0});return m.addRow(40,[{c:1,c2:7,v:`Lampiran SPD`,s:Z.BODY_BOLD},{c:8,c2:11,v:`LAMPIRAN IV
PERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2011 TENTANG KETENTUAN LEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP`,s:Z.BODY_TINY}]),m.addRow(15,[{c:1,c2:2,v:`Nomor`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${i}`,s:Z.BODY_SM}]),m.addRow(18,[{c:1,c2:2,v:`Tanggal`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${a}`,s:Z.BODY_SM}]),m.addRow(16,[{c:1,c2:2,v:`DAFTAR PESERTA KEGIATAN`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${t.perihal_nota||`-`}`,s:Z.BODY_SM}]),m.addRow(16,[{c:1,c2:2,v:`TANGGAL PENYELENGGARAAN`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${p}`,s:Z.BODY_SM}]),m.addRow(16,[{c:1,c2:2,v:`KOTA TEMPAT PENYELENGGARAAN`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${l}`,s:Z.BODY_SM}]),m.addRow(16,[{c:1,c2:2,v:`SATUAN KERJA`,s:Z.BODY_SM},{c:3,c2:11,v:`: Pusat Pendidikan dan Pelatihan`,s:Z.BODY_SM}]),m.addRow(18,[{c:1,c2:2,v:`KEMENTERIAN NEGARA/LEMBAGA`,s:Z.BODY_SM},{c:3,c2:11,v:`: Kementerian Luar Negeri`,s:Z.BODY_SM}]),m.addRow(8,[]),m.addRow(22,[{c:1,r2:1,v:`No`,s:Z.TH_WHITE},{c:2,r2:1,v:`Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan`,s:Z.TH_WHITE},{c:3,r2:1,v:`Tempat Kedudukan Asal`,s:Z.TH_WHITE},{c:4,r2:1,v:`Tingkat Biaya`,s:Z.TH_WHITE},{c:5,r2:1,v:`Alat Angkutan`,s:Z.TH_WHITE},{c:6,c2:7,v:`Surat Tugas`,s:Z.TH_WHITE},{c:8,c2:9,v:`Tanggal`,s:Z.TH_WHITE},{c:10,r2:1,v:`Lama dinas (hari)`,s:Z.TH_WHITE},{c:11,r2:1,v:`Ket`,s:Z.TH_WHITE}]),m.addRow(20,[{c:6,v:`Nomor`,s:Z.TH_WHITE},{c:7,v:`Tanggal`,s:Z.TH_WHITE},{c:8,v:`Berangkat`,s:Z.TH_WHITE},{c:9,v:`Kembali`,s:Z.TH_WHITE}]),n.forEach((e,n)=>{let i=n===0,s=r.toLowerCase().startsWith(`surat tugas`)?`${r} tanggal ${a}`:`Surat Tugas No. ${r} tanggal ${a}`,c=e.pangkat&&e.golongan?`${e.pangkat} / ${e.golongan}`:e.pangkat||e.golongan||`-`;m.addRow(48,[{c:1,v:n+1,num:!0,s:Z.TD_CENTER},{c:2,v:`${e.nama||`-`}\nNIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${c}`,s:Z.TD},{c:3,v:i?t.tempat_berangkat||`-`:`idem`,s:Z.TD_CENTER},{c:4,v:i?t.tingkat_biaya_kode||`-`:`idem`,s:Z.TD_CENTER},{c:5,v:i?t.jenis_angkutan_nama||`-`:`idem`,s:Z.TD_CENTER},{c:6,v:i?s:`idem`,s:Z.TD_CENTER},{c:7,v:i?d(o):`idem`,s:Z.TD_CENTER},{c:8,v:d(t.tanggal_berangkat),s:Z.TD_CENTER},{c:9,v:d(t.tanggal_kembali),s:Z.TD_CENTER},{c:10,v:`${t.durasi_hari||`-`} Hari`,s:Z.TD_CENTER},{c:11,v:``,s:Z.TD_CENTER}])}),m.addRow(16,[]),m.addRow(15,[{c:9,c2:11,v:`Jakarta, ${a}`,s:Z.CENTER}]),m.addRow(15,[{c:9,c2:11,v:`Mengetahui/Menyetujui:`,s:Z.CENTER}]),m.addRow(15,[{c:9,c2:11,v:`Pejabat Pembuat Komitmen`,s:Z.CENTER}]),m.addRow(40,[]),m.addRow(15,[{c:9,c2:11,v:String(u).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE}]),m.addRow(15,[{c:9,c2:11,v:`NIP. ${f}`,s:Z.CENTER}]),m}function Se(e){let{suratTugas:t,pegawaiList:n=[],tanggalBerangkat:r=`-`,tanggalKembali:i=`-`,tujuanPerjalanan:a=`-`,ppkNama:o=`-`,ppkNip:s=`-`}=e,c=n.length>0?n:[null],l=t.is_multi_trip&&Array.isArray(t.rute_perjalanan)&&t.rute_perjalanan.length>0?t.rute_perjalanan:null,d=t.tempat_berangkat||`-`,f=l&&l[0]?.tujuan||a,p=l&&l[0]?.tanggal_berangkat?u(l[0].tanggal_berangkat):r,m=Q(`4. Visum Rampungan`,[6,44,44],{landscape:!1});return c.forEach((e,t)=>{t>0&&m.addPageBreak();let n=m.addRow(76,[{c:1,c2:3,v:``,s:Z.CENTER}])-1;m.addLogo({col:1,colOffPx:220,row:n,rowOffPx:4,heightPx:88}),m.addRow(18,[{c:1,c2:3,v:`- 2 -`,s:Z.SUBTITLE}]),m.addRow(102,[{c:1,c2:2,v:e?.nama||``,s:Z.TD_CENTER_BOLD},{c:3,v:`I. Berangkat dari : ${d}\nKe                   : ${f}\nPada tanggal    : ${p}\n\n         Pejabat Pembuat Komitmen\n\n\n         ${o}\n         NIP. ${s}`,s:Z.TD}]),[`II`,`III`,`IV`,`V`].forEach((e,t)=>{let n=l?l[t]:t===0?{tujuan:a,tanggal_berangkat:null,tanggal_kembali:null}:null,o=l?l[t+1]:null,s=n?n.tujuan||a:`____________________`,c=n?l?u(n.tanggal_berangkat):r:`______________`,f=n?n.tujuan||a:`______________`,p=n?o&&o.tujuan||d:`_____________________`,h=n?l?u(o?.tanggal_berangkat||n.tanggal_kembali):i:`______________`;m.addRow(92,[{c:1,v:e,s:Z.TD_CENTER_BOLD},{c:2,v:`Tiba di          : ${s}\nPada tanggal : ${c}\nKepala          : ____________________\n\n\n       (                      )\n       NIP. ____________________`,s:Z.TD},{c:3,v:`Berangkat dari : ${f}\nKe                   : ${p}\nPada tanggal   : ${h}\nKepala             : ____________________\n\n       (                      )\n       NIP. ____________________`,s:Z.TD}])}),m.addRow(102,[{c:1,v:`VI`,s:Z.TD_CENTER_BOLD},{c:2,v:`Tiba di          : ${d}\nPada tanggal : ${i}\n\n         Pejabat Pembuat Komitmen\n\n\n         ${o}\n         NIP. ${s}`,s:Z.TD},{c:3,v:`Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.\n\n         Pejabat Pembuat Komitmen\n\n\n         ${o}\n         NIP. ${s}`,s:Z.TD}]),m.addRow(22,[{c:1,v:`VII`,s:Z.TD_CENTER_BOLD},{c:2,c2:3,v:`Catatan Lain-lain:`,s:Z.TD}]),m.addRow(46,[{c:1,v:`VIII`,s:Z.TD_CENTER_BOLD},{c:2,c2:3,v:`PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.`,s:Z.TD}])}),m}function Ce(e,t=null){let{suratTugas:n,pegawaiList:r=[],nomorSPD:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`,bendaharaNama:s=null,bendaharaNip:c=null}=e,l=Array.isArray(t)&&t.length>0?r.filter(e=>t.includes(String(e.id))):r,u=l.length>0?l:r,d=n.tanggal_rpd||n.tanggal_surat||n.tanggal_berangkat,f=Q(`5. RPD`,[5.5,42,30,4.2,14],{landscape:!1});return u.forEach((e,t)=>{t>0&&f.addPageBreak();let n=Array.isArray(e.rpd_items)?e.rpd_items:[],r=n.length>0?n.reduce((e,t)=>e+(Number(t.jumlah)||g(t)),0):Number(e.rpd_total)||0,l=e.rpd_telah_dibayar!==null&&e.rpd_telah_dibayar!==void 0?Number(e.rpd_telah_dibayar):r,u=r-l,p=f.addRow(74,[{c:1,c2:2,v:``,s:Z.BODY},{c:3,c2:5,v:`LAMPIRAN II
PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,
PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,s:Z.BODY_TINY_RIGHT_BLOCK}])-1;f.addLogo({col:1,colOffPx:195,row:p,rowOffPx:4,heightPx:84}),f.addRow(22,[{c:1,c2:5,v:`RINCIAN BIAYA PERJALANAN DINAS`,s:Z.TITLE}]),f.addRow(16,[{c:2,c2:5,s:Z.BODY_SM,rich:[{t:`Lampiran SPD Nomor    : `,sz:8.5},{t:i||`[Belum diisi TU]`,b:!0,sz:8.5}]}]),f.addRow(18,[{c:2,c2:5,v:`Tanggal                        : ${fe(d)}`,s:Z.BODY_SM}]),f.addRow(24,[{c:1,v:`No.`,s:Z.TH_WHITE},{c:2,v:`Uraian/Keterangan`,s:Z.TH_WHITE},{c:3,v:`Perincian Biaya`,s:Z.TH_WHITE},{c:4,c2:5,v:`Jumlah`,s:Z.TH_WHITE}]),n.length===0?f.addRow(24,[{c:1,c2:5,v:`Belum ada rincian komponen biaya untuk pegawai ini.`,s:Z.TD_CENTER}]):n.forEach((e,t)=>{let n=Number(e.jumlah)||g(e);f.addRow(21,[{c:1,v:t+1,num:!0,s:Z.TD_SIDE_CENTER},{c:2,v:e.uraian||e.jenis||`-`,s:Z.TD_SIDE},{c:3,v:he(e),s:Z.TD_SIDE},{c:4,v:`Rp`,s:Z.TD_SIDE_RP},{c:5,v:n,num:!0,s:Z.TD_SIDE_NUM}])}),f.addRow(16,[{c:1,v:``,s:Z.TD_SIDE},{c:2,v:``,s:Z.TD_SIDE},{c:3,v:``,s:Z.TD_SIDE},{c:4,v:``,s:Z.TD_SIDE_RP},{c:5,v:``,s:Z.TD_SIDE_NUM}]),f.addRow(22,[{c:1,c2:3,v:`Jumlah`,s:Z.TD_RIGHT_BOLD},{c:4,v:`Rp`,s:Z.TD_SUM_RP},{c:5,v:r,num:!0,s:Z.TD_SUM_NUM}]),f.addRow(22,[{c:1,c2:5,v:`Terbilang : ${h(r)}`,s:Z.TD_TERBILANG}]),f.addRow(12,[]),f.addRow(15,[{c:3,c2:5,v:`Jakarta,                     ${pe(d)}`,s:Z.BODY_SM}]),f.addRow(15,[{c:2,v:`Telah dibayar sejumlah`,s:Z.BODY_SM},{c:3,c2:5,v:`Telah menerima jumlah uang sebesar`,s:Z.BODY_SM}]),f.addRow(18,[{c:2,v:`Rp${m(l)}`,s:Z.BODY_BOLD},{c:3,c2:5,v:`Rp${m(r)}`,s:Z.BODY_BOLD}]),f.addRow(18,[{c:1,c2:2,v:`Bendahara Pengeluaran`,s:Z.CENTER},{c:3,c2:5,v:`Yang Menerima`,s:Z.CENTER}]),f.addRow(40,[]),f.addRow(15,[{c:1,c2:2,v:s||`........................................`,s:Z.CENTER_BOLD_UNDERLINE},{c:3,c2:5,v:e.nama||`-`,s:Z.CENTER_BOLD_UNDERLINE}]),f.addRow(18,[{c:1,c2:2,v:`NIP. ${c||`-`}`,s:Z.CENTER},{c:3,c2:5,v:`NIP. ${e.nip||`-`}`,s:Z.CENTER}]),f.addRow(12,[]),f.addRow(24,[{c:1,c2:5,v:`PERHITUNGAN SPD RAMPUNG`,s:Z.TOP_THICK_CENTER_BOLD}]),f.addRow(16,[{c:1,c2:3,s:Z.BODY_SM,rich:[{t:`Ditetapkan sejumlah      :   Rp.   `,sz:8.5},{t:m(r),b:!0,sz:8.5}]}]),f.addRow(16,[{c:1,c2:3,s:Z.BODY_SM,rich:[{t:`Yang telah dibayar       :   Rp.   `,sz:8.5},{t:m(l),b:!0,sz:8.5}]}]),f.addRow(18,[{c:1,c2:3,s:Z.BODY_SM,rich:[{t:`Sisa kurang/lebih          :   Rp.   `,sz:8.5},{t:m(u),b:!0,sz:8.5}]}]),f.addRow(16,[{c:3,c2:5,v:`Pejabat Pembuat Komitmen`,s:Z.CENTER}]),f.addRow(40,[]),f.addRow(15,[{c:3,c2:5,v:String(a||`-`).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE}]),f.addRow(15,[{c:3,c2:5,v:`NIP. ${o||`-`}`,s:Z.CENTER}])}),f}function we(e){let{suratTugas:t,pegawaiList:n=[],tujuanPerjalanan:r=`-`,ppkNama:i=`-`,ppkNip:a=`-`,bendaharaNama:o=null,bendaharaNip:s=null}=e,c=t.tanggal_rpd||t.tanggal_surat||t.tanggal_berangkat,l=n.map(e=>{let t=(Array.isArray(e.rpd_items)&&e.rpd_items.length>0?e.rpd_items:[{jenis:`-`,jumlah_satuan:``,besaran:0,jumlah:0,persentase:100}]).map(e=>{let t=Number(e.jumlah)||g(e),n=e.mata_uang===`USD`?Math.round((Number(e.besaran)||0)*(Number(e.kurs)||1)):Number(e.besaran)||0;return{...e,besaran_idr:n,jumlah_idr:t}});return{peg:e,items:t,total:t.reduce((e,t)=>e+t.jumlah_idr,0)}}),u=l.reduce((e,t)=>e+t.total,0),d=Q(`6. Daftar Nominatif`,[5,28,19,5.5,14,14,9,15,21],{landscape:!0});return d.addRow(28,[{c:1,c2:2,v:`Pusat Pendidikan dan Pelatihan
Kementerian Luar Negeri`,s:Z.CENTER}]),d.addRow(8,[]),d.addRow(20,[{c:1,c2:9,v:`DAFTAR NOMINATIF BIAYA PERJALANAN DINAS`,s:Z.TITLE}]),d.addRow(22,[{c:1,c2:9,v:`Dalam rangka ${t.perihal_nota||`-`}, di ${r||`-`} pada tanggal ${me(t.tanggal_berangkat,t.tanggal_kembali)}`,s:Z.SUBTITLE}]),d.addRow(8,[]),d.addRow(20,[{c:1,r2:1,v:`No.`,s:Z.TH_GRAY},{c:2,r2:1,v:`Nama/NIP/Jabatan/Golongan`,s:Z.TH_GRAY},{c:3,c2:8,v:`Penerimaan`,s:Z.TH_GRAY},{c:9,r2:1,v:`Data Rekening`,s:Z.TH_GRAY}]),d.addRow(20,[{c:3,v:`Jenis`,s:Z.TH_GRAY},{c:4,v:`hr`,s:Z.TH_GRAY},{c:5,v:`Besaran`,s:Z.TH_GRAY},{c:6,v:`Jumlah`,s:Z.TH_GRAY},{c:7,v:`Persentase`,s:Z.TH_GRAY},{c:8,v:`Total`,s:Z.TH_GRAY}]),l.forEach(({peg:e,items:t,total:n},r)=>{t.forEach((i,a)=>{let o=[];a===0&&o.push({c:1,r2:t.length-1,v:r+1,num:!0,s:Z.TD_CENTER},{c:2,r2:t.length-1,v:`${e.nama}\nNIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${[e.pangkat,e.golongan].filter(Boolean).join(`/ `)||`-`}`,s:Z.TD}),o.push({c:3,v:i.jenis||i.uraian||`-`,s:Z.TD},{c:4,v:i.jumlah_satuan?Number(i.jumlah_satuan):``,num:!!i.jumlah_satuan,s:Z.TD_CENTER},{c:5,v:i.besaran_idr>0?i.besaran_idr:``,num:i.besaran_idr>0,s:Z.TD_RP_MONEY},{c:6,v:i.jumlah_idr>0?i.jumlah_idr:``,num:i.jumlah_idr>0,s:Z.TD_RP_MONEY},{c:7,v:i.jumlah_idr>0?`${i.persentase??100}%`:``,s:Z.TD_CENTER}),a===0&&o.push({c:8,r2:t.length-1,v:n,num:!0,s:Z.TD_RP_MONEY_BOLD},{c:9,r2:t.length-1,v:`${e.nama_rekening||e.nama}\n${e.no_rekening||`-`}\n${String(e.kode_bank||`-`).toUpperCase()}`,s:Z.TD_CENTER}),d.addRow(a===0&&t.length===1?52:22,o)})}),d.addRow(22,[{c:1,c2:7,v:`TOTAL`,s:Z.TH_GRAY},{c:8,v:u,num:!0,s:Z.TH_GRAY_MONEY},{c:9,v:``,s:Z.TH_GRAY}]),d.addRow(18,[]),d.addRow(15,[{c:1,c2:3,v:`Mengetahui/Menyetujui,`,s:Z.CENTER},{c:7,c2:9,v:`Jakarta, ${pe(c)}`,s:Z.CENTER}]),d.addRow(15,[{c:1,c2:3,v:`Pejabat Pembuat Komitmen`,s:Z.CENTER},{c:7,c2:9,v:`Yang membayarkan,`,s:Z.CENTER}]),d.addRow(15,[{c:7,c2:9,v:`Bendahara Pengeluaran`,s:Z.CENTER}]),d.addRow(38,[]),d.addRow(15,[{c:1,c2:3,v:String(i||`-`).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE},{c:7,c2:9,v:String(o||`........................................`).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE}]),d.addRow(15,[{c:1,c2:3,v:`NIP. ${a||`-`}`,s:Z.CENTER},{c:7,c2:9,v:`NIP. ${s||`-`}`,s:Z.CENTER}]),d}function Te(e,t){let n=[],r=[`<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>`,`<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>`],i=[`<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`],a=[],o=0,s=!1;return e.forEach((e,c)=>{let l=c+1,u=!!(t&&e.drawings.length>0);u&&(s=!0,o+=1),a.push(`<sheet name="${X(e.name)}" sheetId="${l}" r:id="rId${l}"/>`),i.push(`<Relationship Id="rId${l}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${l}.xml"/>`),r.push(`<Override PartName="/xl/worksheets/sheet${l}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`),n.push({name:`xl/worksheets/sheet${l}.xml`,data:e.toXml({isFirst:c===0,hasDrawing:u})}),u&&(r.push(`<Override PartName="/xl/drawings/drawing${o}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`),n.push({name:`xl/worksheets/_rels/sheet${l}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${o}.xml"/>
</Relationships>`}),n.push({name:`xl/drawings/drawing${o}.xml`,data:ve(e.drawings,t)}),n.push({name:`xl/drawings/_rels/drawing${o}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/logo.png"/>
</Relationships>`}))}),s&&t&&n.push({name:`xl/media/logo.png`,data:t.bytes}),n.push({name:`[Content_Types].xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  ${r.join(`
  `)}
</Types>`},{name:`_rels/.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`},{name:`xl/workbook.xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>${a.join(``)}</sheets>
</workbook>`},{name:`xl/_rels/workbook.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${i.join(`
  `)}
</Relationships>`},{name:`xl/styles.xml`,data:_e()}),E(n)}function Ee(e,t){let n=new Blob([e],{type:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=t,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1500)}async function De({activeDocument:e,commonProps:t,visibleRpdPegawaiIds:n=null}){let r=e===`st`||e===`spd`||e===`visum`||e===`rpd`?await ge():null,i={st:()=>ye(t),spd:()=>be(t),lampiran:()=>xe(t),visum:()=>Se(t),rpd:()=>Ce(t,n),nominatif:()=>we(t)};Ee(Te([(i[e]||i.st)()],r),`surat-tugas-${e}-${String(t.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.xlsx`)}async function Oe({commonProps:e}){let t=await ge();Ee(Te([ye(e),be(e),xe(e),Se(e),Ce(e,null),we(e)],t),`paket-lengkap-surat-tugas-${String(e.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.xlsx`)}var $=r();function ke({suratTugas:e,kapus:r={},ppk:i={},bendahara:d={},activeTemplates:f={}}){let m=(()=>{if(typeof window>`u`)return`st`;let e=new URLSearchParams(window.location.search).get(`doc`);return[`st`,`spd`,`lampiran`,`visum`,`rpd`,`nominatif`].includes(e)?e:`st`})(),[h,g]=(0,C.useState)(m),w=Array.isArray(e.pegawai_list)?e.pegawai_list:[],T=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,E=e.draft_data?.tu||{},D=e.nomor_st||E.nomor_st||`-`,O=e.nomor_spd||E.nomor_spd||`-`,k=e.tanggal_surat||E.tanggal_surat,A=u(k),j=u(e.tanggal_berangkat),M=u(e.tanggal_kembali),N=i?.nama||e.ppk_nama_snapshot||`-`,P=i?.nip||e.ppk_nip_snapshot||`-`,ee=k?.slice(0,4)||e.tanggal_berangkat?.slice(0,4)||`-`,F=[{id:`st`,label:`1. Surat Tugas (ST)`},{id:`spd`,label:`2. SPD Lembar 1`},{id:`lampiran`,label:`3. Lampiran Matriks SPD`},{id:`visum`,label:`4. Lembar Visum Rampungan`},{id:`rpd`,label:`5. RPD (Rincian Biaya)`},{id:`nominatif`,label:`6. Daftar Nominatif`}],I={suratTugas:e,pegawaiList:w,nomorST:D,nomorSPD:O,tanggalSurat:A,tanggalSuratRaw:k,tanggalBerangkat:j,tanggalKembali:M,tujuanPerjalanan:T,tahunAnggaran:ee,ppkNama:N,ppkNip:P,kapusNama:r?.nama,kapusNip:r?.nip,bendaharaNama:d?.nama||e.bendahara_nama_snapshot||null,bendaharaNip:d?.nip||e.bendahara_nip_snapshot||null},L=f?.[{st:`surat_tugas`,spd:`spd`,lampiran:`lampiran_spd`,visum:`visum`,rpd:`rpd`,nominatif:`nominatif`}[h]]||null,R=L?.orientasi?L.orientasi===`landscape`:h===`lampiran`||h===`nominatif`,[z,B]=(0,C.useState)(!1),[V,H]=(0,C.useState)(!1),[U,W]=(0,C.useState)(!1),[G,K]=(0,C.useState)(!1),[q,J]=(0,C.useState)(!1);(0,C.useEffect)(()=>{if(!q)return;let e=()=>J(!1);window.addEventListener(`afterprint`,e);let t=window.setTimeout(()=>{window.print()},150);return()=>{window.clearTimeout(t),window.removeEventListener(`afterprint`,e)}},[q]);let Y=()=>h===`rpd`?Array.from(document.querySelectorAll(`.print-sheet-rpd[data-pegawai-id]`)).map(e=>e.getAttribute(`data-pegawai-id`)).filter(Boolean):null;return(0,$.jsxs)(`div`,{className:`print-document-flow min-h-screen bg-slate-200 font-sans text-black`,children:[(0,$.jsx)(n,{title:`Pratinjau ST & SPD - ${D}`}),(0,$.jsx)(`style`,{children:`
        ${p}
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
            size: ${h===`st`?R?`landscape`:`portrait`:R?`A4 landscape`:`A4 portrait`};
            margin: ${h===`nominatif`?`10mm`:h===`rpd`?`12mm 14mm`:`0`};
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
      `}),(0,$.jsx)(`div`,{className:`no-print bg-[#0F2C59] text-white px-4 py-3 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50`,children:(0,$.jsxs)(`div`,{className:`max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3`,children:[(0,$.jsxs)(t,{href:`/surat-tugas/${e.id}`,className:`inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition`,children:[(0,$.jsx)(a,{className:`w-4 h-4`}),(0,$.jsx)(`span`,{children:`Kembali ke Ruang Kerja`})]}),(0,$.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,$.jsxs)(`div`,{className:`flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 border border-white/15`,children:[(0,$.jsx)(`span`,{className:`text-[10px] font-bold uppercase tracking-wider text-slate-200 pr-1`,children:`Dokumen Ini:`}),(0,$.jsxs)(`button`,{type:`button`,onClick:()=>window.print(),className:`bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow transition flex items-center gap-1.5`,title:`Buka tampilan cetak (Print) untuk dokumen aktif`,children:[(0,$.jsx)(l,{className:`w-3.5 h-3.5`}),(0,$.jsx)(`span`,{children:`Print`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!z){B(!0);try{await ce({activeDocument:h,isLandscapeDoc:R,activeCustomTemplate:L,commonProps:I,visibleRpdPegawaiIds:Y()})}catch{window.alert(`Gagal menyiapkan file Word. Silakan coba lagi.`)}finally{B(!1)}}},disabled:z,className:`flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-sky-400 disabled:opacity-60`,title:`Unduh dokumen aktif sebagai file Word`,children:[(0,$.jsx)(s,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:z?`Word...`:`Word`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!U){W(!0);try{await De({activeDocument:h,commonProps:I,visibleRpdPegawaiIds:Y()})}catch{window.alert(`Gagal menyiapkan file Excel. Silakan coba lagi.`)}finally{W(!1)}}},disabled:U,className:`flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-emerald-400 disabled:opacity-60`,title:`Unduh dokumen aktif sebagai file Excel`,children:[(0,$.jsx)(o,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:U?`Excel...`:`Excel`})]})]}),(0,$.jsxs)(`div`,{className:`flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-2.5 py-1.5 border border-amber-400/40`,children:[(0,$.jsxs)(`span`,{className:`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 pr-1`,children:[(0,$.jsx)(c,{className:`w-3 h-3`}),`Semua Surat:`]}),(0,$.jsxs)(`button`,{type:`button`,onClick:()=>{J(!0)},className:`bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow transition flex items-center gap-1.5`,title:`Buka tampilan cetak (Print) untuk keseluruhan 6 dokumen sekaligus`,children:[(0,$.jsx)(l,{className:`w-3.5 h-3.5`}),(0,$.jsx)(`span`,{children:`Print`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!V){H(!0);try{await le({activeTemplates:f,commonProps:I})}catch{window.alert(`Gagal menyiapkan paket Word lengkap. Silakan coba lagi.`)}finally{H(!1)}}},disabled:V,className:`flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-sky-500 disabled:opacity-60`,title:`Unduh keseluruhan 6 dokumen dalam satu file Word`,children:[(0,$.jsx)(s,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:V?`Word...`:`Word`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!G){K(!0);try{await Oe({commonProps:I})}catch{window.alert(`Gagal menyiapkan paket Excel lengkap. Silakan coba lagi.`)}finally{K(!1)}}},disabled:G,className:`flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60`,title:`Unduh keseluruhan 6 dokumen sebagai workbook Excel (6 sheets)`,children:[(0,$.jsx)(o,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:G?`Excel...`:`Excel`})]})]})]})]})}),(0,$.jsx)(`div`,{className:`no-print mx-auto mb-4 flex w-full max-w-5xl gap-2 overflow-x-auto border-b border-slate-300 px-4`,children:F.map(e=>(0,$.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":h===e.id,onClick:()=>g(e.id),className:`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${h===e.id?`border-[#0F2C59] bg-[#0F2C59] text-white`:`border-transparent bg-slate-200 text-slate-700 hover:bg-slate-300`}`,children:e.label},e.id))}),(0,$.jsx)(x,{...I,customTemplate:f?.surat_tugas||null,isActive:q||h===`st`}),(0,$.jsx)(b,{...I,customTemplate:f?.spd||null,isActive:q||h===`spd`}),(0,$.jsx)(v,{...I,customTemplate:f?.lampiran_spd||null,isActive:q||h===`lampiran`}),(0,$.jsx)(S,{...I,customTemplate:f?.visum||null,isActive:q||h===`visum`}),(0,$.jsx)(y,{...I,customTemplate:f?.rpd||null,isActive:q||h===`rpd`,forceShowAll:q}),(0,$.jsx)(_,{...I,customTemplate:f?.nominatif||null,isActive:q||h===`nominatif`})]})}export{ke as default};