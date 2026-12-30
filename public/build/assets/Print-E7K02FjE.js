import{o as e}from"./rolldown-runtime-BCiCTKAo.js";import{a as t,i as n,r,u as i}from"./app-Tc_gZ8th.js";import{t as a}from"./arrow-left-BnjRJ6B2.js";import{t as o}from"./file-spreadsheet-C6CQuZi5.js";import{t as s}from"./file-text-BhSyZjI2.js";import{t as c}from"./layers-C3_DElLC.js";import{t as l}from"./printer-BD2X7Lgu.js";import{_ as u,d,f,g as p,h as m,m as h,p as g,t as _}from"./templateRenderer-D8szOI_X.js";import{n as v,r as y,t as b}from"./terbilang-C5zqotJy.js";import x from"./DaftarNominatifSheet-BMQaJ-6B.js";import S from"./LampiranMatriksSheet-C_YJZUob.js";import C from"./RpdSheet-Drw1EB4L.js";import w from"./SpdSheet-BAPsm2FX.js";import T from"./SuratTugasSheet-Bn08o_18.js";import E from"./VisumRampunganSheet-Cp_Zio_y.js";var D=e(i(),1),O=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t+=1){let n=t;for(let e=0;e<8;e+=1)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function k(e){let t=4294967295;for(let n=0;n<e.length;n+=1)t=O[(t^e[n])&255]^t>>>8;return(t^4294967295)>>>0}function A(e){let t=new TextEncoder,n=[],r=[],i=0;for(let a of e){let e=t.encode(a.name),o=a.data instanceof Uint8Array?a.data:t.encode(a.data),s=k(o),c=o.length,l=new Uint8Array(30+e.length),u=new DataView(l.buffer);u.setUint32(0,67324752,!0),u.setUint16(4,20,!0),u.setUint16(6,2048,!0),u.setUint16(8,0,!0),u.setUint16(10,0,!0),u.setUint16(12,0,!0),u.setUint32(14,s,!0),u.setUint32(18,c,!0),u.setUint32(22,c,!0),u.setUint16(26,e.length,!0),u.setUint16(28,0,!0),l.set(e,30),n.push(l,o);let d=new Uint8Array(46+e.length),f=new DataView(d.buffer);f.setUint32(0,33639248,!0),f.setUint16(4,20,!0),f.setUint16(6,20,!0),f.setUint16(8,2048,!0),f.setUint16(10,0,!0),f.setUint16(12,0,!0),f.setUint16(14,0,!0),f.setUint32(16,s,!0),f.setUint32(20,c,!0),f.setUint32(24,c,!0),f.setUint16(28,e.length,!0),f.setUint16(30,0,!0),f.setUint16(32,0,!0),f.setUint16(34,0,!0),f.setUint16(36,0,!0),f.setUint32(38,0,!0),f.setUint32(42,i,!0),d.set(e,46),r.push(d),i+=l.length+c}let a=r.reduce((e,t)=>e+t.length,0),o=new Uint8Array(22),s=new DataView(o.buffer);s.setUint32(0,101010256,!0),s.setUint16(4,0,!0),s.setUint16(6,0,!0),s.setUint16(8,e.length,!0),s.setUint16(10,e.length,!0),s.setUint32(12,a,!0),s.setUint32(16,i,!0),s.setUint16(20,0,!0);let c=i+a+o.length,l=new Uint8Array(c),u=0;for(let e of[...n,...r,o])l.set(e,u),u+=e.length;return l}var j=`/images/kemlu-logo-surat.png?v=3`,M=56.6929,N=36e3,ee=new Uint8Array([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,2,0,0,0,144,119,83,222,0,0,0,12,73,68,65,84,120,156,99,216,194,192,0,0,2,32,0,181,243,41,56,109,0,0,0,0,73,69,78,68,174,66,96,130]),P=1;function F(){return P+=1,P}function I(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function L(e){return Math.round(e*M)}function R(e){if(!e)return`-`;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}function z(e){if(!e)return new Date().toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}function te(e,t){if(!e&&!t)return`-`;let n=e=>{if(!e)return null;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?null:n},r=n(e),i=n(t);if(r&&i){if(r.getMonth()===i.getMonth()&&r.getFullYear()===i.getFullYear()){let e=i.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});return r.getDate()===i.getDate()?`${r.getDate()} ${e}`:`${r.getDate()} - ${i.getDate()} ${e}`}return`${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})} - ${i.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}`}let a=r||i;return a?a.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`-`}function B(e){let t=Number(e.jumlah_satuan)||0,n=e.satuan||`Hari`,r=Number(e.persentase??100),i=Number(e.besaran)||0;if(e.mata_uang===`USD`){let a=Number(e.kurs)||0;return`${t} ${n}  x  ${r}%  x  $ ${v(i)}  x  Kurs ${v(a)}`}return`${t} ${n}  x  ${r}%  x  Rp ${v(i)}`}async function V(){try{let e=new URL(j,window.location.href).href,t=await fetch(e,{credentials:`same-origin`});if(!t.ok)return null;let n=await t.arrayBuffer(),r=new Uint8Array(n),i=new Blob([r],{type:`image/png`}),a=URL.createObjectURL(i),o=await new Promise(e=>{let t=new Image;t.onload=()=>{URL.revokeObjectURL(a),e({width:t.naturalWidth||300,height:t.naturalHeight||200})},t.onerror=()=>{URL.revokeObjectURL(a),e({width:300,height:200})},t.src=a});return{bytes:r,width:o.width,height:o.height}}catch{return null}}function H(e,{b:t=!1,i:n=!1,u:r=!1,sz:i=19,color:a=null}={}){let o=[`<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>`];t&&o.push(`<w:b/>`),n&&o.push(`<w:i/>`),r&&o.push(`<w:u w:val="single"/>`),a&&o.push(`<w:color w:val="${a}"/>`),o.push(`<w:sz w:val="${i}"/><w:szCs w:val="${i}"/>`);let s=String(e??``).split(`
`).map((e,t)=>`${t>0?`<w:br/>`:``}<w:t xml:space="preserve">${I(e)}</w:t>`).join(``);return`<w:r><w:rPr>${o.join(``)}</w:rPr>${s}</w:r>`}function U(e,{align:t=`left`,before:n=0,after:r=0,line:i=360,keepNext:a=!1,borderTop:o=!1,indentLeft:s=0}={}){let c=[];if(a&&c.push(`<w:keepNext/>`),o&&c.push(`<w:pBdr><w:top w:val="single" w:sz="12" w:space="4" w:color="000000"/></w:pBdr>`),c.push(`<w:spacing w:before="${n}" w:after="${r}" w:line="${i}" w:lineRule="auto"/>`),s>0&&c.push(`<w:ind w:left="${s}"/>`),t&&t!==`left`){let e=t===`justify`?`both`:t;c.push(`<w:jc w:val="${e}"/>`)}let l=Array.isArray(e)?e.join(``):e;return`<w:p><w:pPr>${c.join(``)}</w:pPr>${l}</w:p>`}function W(e){return(t,n={})=>U(t,{line:e,...n})}function G(){return`<w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:br w:type="page"/></w:r></w:p>`}function K(e,t){if(!e)return``;let n=Math.round(t*N),r=e.height>0?e.width/e.height:1.5,i=Math.round(n*r),a=F();return`<w:r><w:drawing>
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
  </w:drawing></w:r>`}function ne({landscape:e=!1}={}){let t=Math.round(3.7*N),n=Math.round(61*N),r=e?297:210,i=Math.round(7*N),a=Math.round(r*N)-t-i,o=F();return`<w:r><w:drawing>
    <wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="1" locked="0" layoutInCell="1" allowOverlap="1">
      <wp:simplePos x="0" y="0"/>
      <wp:positionH relativeFrom="page"><wp:posOffset>${a}</wp:posOffset></wp:positionH>
      <wp:positionV relativeFrom="page"><wp:posOffset>${i}</wp:posOffset></wp:positionV>
      <wp:extent cx="${t}" cy="${n}"/>
      <wp:effectExtent l="0" t="0" r="0" b="0"/>
      <wp:wrapNone/>
      <wp:docPr id="${o}" name="Red Kop Mark"/>
      <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="0"/></wp:cNvGraphicFramePr>
      <a:graphic>
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic>
            <pic:nvPicPr>
              <pic:cNvPr id="${o}" name="redbar.png"/>
              <pic:cNvPicPr/>
            </pic:nvPicPr>
            <pic:blipFill>
              <a:blip r:embed="rIdRedBar"/>
              <a:stretch><a:fillRect/></a:stretch>
            </pic:blipFill>
            <pic:spPr>
              <a:xfrm><a:off x="0" y="0"/><a:ext cx="${t}" cy="${n}"/></a:xfrm>
              <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            </pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:anchor>
  </w:drawing></w:r>`}function q(e=`single`,t=6,n=`000000`){return e===`none`?`w:val="none" w:sz="0" w:space="0" w:color="auto"`:`w:val="${e}" w:sz="${t}" w:space="0" w:color="${n}"`}function J(e,{w:t,span:n=1,vMerge:r=null,fill:i=null,vAlign:a=`top`,borders:o=null,pad:s=null}={}){let c=[`<w:tcW w:w="${t}" w:type="dxa"/>`];if(n>1&&c.push(`<w:gridSpan w:val="${n}"/>`),r===`restart`?c.push(`<w:vMerge w:val="restart"/>`):r===`continue`&&c.push(`<w:vMerge/>`),o){let e=[];o.top&&e.push(`<w:top ${o.top}/>`),o.left&&e.push(`<w:left ${o.left}/>`),o.bottom&&e.push(`<w:bottom ${o.bottom}/>`),o.right&&e.push(`<w:right ${o.right}/>`),c.push(`<w:tcBorders>${e.join(``)}</w:tcBorders>`)}i&&c.push(`<w:shd w:val="clear" w:color="auto" w:fill="${i}"/>`),s&&c.push(`<w:tcMar><w:top w:w="${s.t??50}" w:type="dxa"/><w:left w:w="${s.l??80}" w:type="dxa"/><w:bottom w:w="${s.b??50}" w:type="dxa"/><w:right w:w="${s.r??80}" w:type="dxa"/></w:tcMar>`),a&&c.push(`<w:vAlign w:val="${a}"/>`);let l=e&&e.trim()!==``?e:U(``,{line:200});return`<w:tc><w:tcPr>${c.join(``)}</w:tcPr>${l}</w:tc>`}function Y(e,{cantSplit:t=!0,tblHeader:n=!1,minHeight:r=null}={}){let i=[];return t&&i.push(`<w:cantSplit/>`),n&&i.push(`<w:tblHeader/>`),r&&i.push(`<w:trHeight w:val="${r}" w:hRule="atLeast"/>`),`<w:tr>${i.length?`<w:trPr>${i.join(``)}</w:trPr>`:``}${e.join(``)}</w:tr>`}function X(e,t,{bordered:n=!0,pad:r={t:55,l:85,b:55,r:85},align:i=`center`}={}){let a=e.reduce((e,t)=>e+t,0),o=n?q(`single`,6,`000000`):q(`none`),s=`<w:tblBorders><w:top ${o}/><w:left ${o}/><w:bottom ${o}/><w:right ${o}/><w:insideH ${o}/><w:insideV ${o}/></w:tblBorders>`,c=e.map(e=>`<w:gridCol w:w="${e}"/>`).join(``);return`<w:tbl>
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
  </w:tbl>`}function re({landscape:e=!1,topMm:t=14,rightMm:n=18,bottomMm:r=14,leftMm:i=18}={}){return`<w:sectPr>
    ${e?`<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>`:`<w:pgSz w:w="11906" w:h="16838"/>`}
    <w:pgMar w:top="${L(t)}" w:right="${L(n)}" w:bottom="${L(r)}" w:left="${L(i)}" w:header="200" w:footer="200" w:gutter="0"/>
  </w:sectPr>`}function ie(e,t,n={}){let{suratTugas:r,pegawaiList:i=[],nomorST:a=`-`,tanggalSurat:o=`-`,tanggalBerangkat:s=`-`,tanggalKembali:c=`-`,tahunAnggaran:l=`-`,kapusNama:u=null,kapusNip:f=null}=e,p=r.sumber_asal===`INTERNAL`?`Nota Dinas`:`Undangan`,h=c!==`-`&&c!==s?`${s} s.d. ${c}`:s,_=r.perihal_nota||`-`,v=m(r),y=[790,3550,2762,2762],b=Y([J(U(H(`No`,{b:!0,sz:18}),{align:`center`}),{w:y[0],fill:`CCEBF7`,vAlign:`center`}),J(U(H(`Nama/NIP`,{b:!0,sz:18}),{align:`center`}),{w:y[1],fill:`CCEBF7`,vAlign:`center`}),J(U(H(`Pangkat/Golongan`,{b:!0,sz:18}),{align:`center`}),{w:y[2],fill:`CCEBF7`,vAlign:`center`}),J(U(H(`Jabatan`,{b:!0,sz:18}),{align:`center`}),{w:y[3],fill:`CCEBF7`,vAlign:`center`})],{tblHeader:!0}),x=i.length>0?i.map((e,t)=>Y([J(U(H(String(t+1),{sz:18}),{align:`center`}),{w:y[0]}),J(U(H(`${e.nama||`-`}\nNIP. ${e.nip||`-`}`,{sz:18})),{w:y[1]}),J(U(H(g(e.pangkat,e.golongan),{sz:18})),{w:y[2]}),J(U(H(e.jabatan||`-`,{sz:18})),{w:y[3]})])):[Y([J(U(H(`Belum ada data personel.`,{sz:18}),{align:`center`}),{w:y.reduce((e,t)=>e+t,0),span:4})])],S=[5364,4500],C=X(S,[Y([J(U(``),{w:S[0]}),J([U(H(`Dikeluarkan di Jakarta`,{sz:19}),{after:20,line:330}),U(H(`Pada tanggal ${o}`,{sz:19}),{after:40,line:330}),U(H(`Kepala Pusat Pendidikan dan Pelatihan`,{sz:19}),{after:880,line:330}),U(H(u||`..............................`,{b:!0,u:!0,sz:19}),{after:20}),U(H(`NIP. ${f||`..............................`}`,{sz:18}))].join(``),{w:S[1]})])],{bordered:!1,pad:{t:20,l:0,b:20,r:0}});return{xml:[U([ne({landscape:n.landscape===!0}),K(t,32)],{align:`center`,after:100}),U(H(`SURAT TUGAS`,{b:!0,u:!0,sz:24}),{align:`center`,after:0,line:240}),U(H(`Nomor: ${a}`,{b:!0,sz:24}),{align:`center`,before:0,after:180,line:240}),U([H(`Dalam rangka `,{sz:19}),H(_,{sz:19}),H(`, sesuai ${p} dari `,{sz:19}),H(r.pengirim_nota||`-`,{sz:19}),H(` Nomor `,{sz:19}),H(r.nomor_nota||`-`,{sz:19}),H(` tanggal ${d(r.tanggal_nota)}, dengan ini kami menugaskan:`,{sz:19})],{align:`justify`,after:140,line:380}),X(y,[b,...x],{bordered:!0,pad:{t:65,l:90,b:65,r:90}}),U([H(`untuk menghadiri `,{sz:19}),H(v,{sz:19}),H(` pada tanggal `,{sz:19}),H(h,{sz:19}),H(`.`,{sz:19})],{align:`justify`,before:140,after:120,line:380}),U(H(`Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran ${l}.`,{sz:19}),{align:`justify`,after:120,line:380}),U(H(`Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.`,{sz:19}),{align:`justify`,after:120,line:380}),U(H(`Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.`,{sz:19}),{align:`justify`,after:220,line:380}),C,U(H(`Tembusan:`,{sz:18}),{before:160,after:20}),U(H(`1.  Administrator AMS/PMS`,{sz:18}),{indentLeft:200,after:15}),U(H(`2.  Yang bersangkutan`,{sz:18}),{indentLeft:200,after:15}),U(H(`3.  Arsip`,{sz:18}),{indentLeft:200})].join(``),sect:{landscape:!1,topMm:14,rightMm:18,bottomMm:14,leftMm:18}}}function ae(e,t){let n=W(240),{suratTugas:r,pegawaiList:i=[],nomorST:a=`-`,nomorSPD:o=`-`,tanggalSurat:s=`-`,tanggalBerangkat:c=`-`,tanggalKembali:l=`-`,tujuanPerjalanan:d=`-`,tahunAnggaran:f=`-`,ppkNama:p=`-`,ppkNip:g=`-`}=e,_=i[0]||{nama:`-`,nip:`-`,pangkat:`-`,golongan:`-`,jabatan:`-`},v=i.length>1,y=r.tampilkan_pengikut_spd?i.slice(1):[],b=y.length>0?y.map((e,t)=>`${t+1}. ${e.nama}`).join(`
`):`1.
2.
3.
4.
5.`,x=`${d}${r.no_setneg?` (Izin Setneg No: ${r.no_setneg})`:``}`,S=[2600,4118,3600],C=X(S,[Y([J(n(``),{w:S[0]}),J(n(K(t,23),{align:`center`}),{w:S[1],vAlign:`center`}),J(n(H(`LAMPIRAN I
PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,{sz:11}),{line:260}),{w:S[2]})])],{bordered:!1,pad:{t:0,l:40,b:20,r:0}}),w=[6200,4118],T=X(w,[Y([J(n(H(`KEMENTERIAN LUAR NEGERI
(PUSAT PENDIDIKAN DAN PELATIHAN)`,{b:!0,sz:16}),{align:`left`,line:240}),{w:w[0],vAlign:`bottom`}),J(n(H(`Lembar  : 1\nKode      : -\nNomor   : ${o}`,{sz:16}),{align:`left`,line:240}),{w:w[1],vAlign:`bottom`})])],{bordered:!1,pad:{t:40,l:0,b:40,r:0}}),E=[600,3780,2810,2810],D=E[2]+E[3],O=(e,t={})=>J(n(H(e,{sz:16,b:t.b}),{align:t.align||`left`,line:240}),t),k=(e,t={})=>Y(e,{minHeight:420,...t}),A=[k([O(`1`,{w:E[0],b:!0,align:`center`}),O(`Pejabat Pembuat Komitmen`,{w:E[1]}),O(String(p).toUpperCase(),{w:D,span:2,b:!0})]),k([O(`2`,{w:E[0],b:!0,align:`center`,vMerge:`restart`}),O(`Nama/NIP Pegawai yang melaksanakan perjalanan dinas`,{w:E[1],vMerge:`restart`}),O(v?`${_.nama}, dkk`:_.nama,{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(``,{w:E[1],vMerge:`continue`}),O(v?`Terlampir`:`NIP. ${_.nip}`,{w:D,span:2})]),k([O(`3`,{w:E[0],b:!0,align:`center`,vMerge:`restart`}),O(`a. Pangkat dan Golongan`,{w:E[1]}),O(v?`Terlampir`:h(_.pangkat,_.golongan),{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(`b. Jabatan/Instansi`,{w:E[1]}),O(v?`Terlampir`:`${_.jabatan} / Pusat Pendidikan dan Pelatihan`,{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(`c. Tingkat Biaya Perjalanan Dinas`,{w:E[1]}),O(v?`Terlampir`:`Tingkat ${r.tingkat_biaya_kode||`-`}`,{w:D,span:2})]),k([O(`4`,{w:E[0],b:!0,align:`center`}),O(`Maksud Perjalanan Dinas`,{w:E[1]}),O(m(r),{w:D,span:2})]),k([O(`5`,{w:E[0],b:!0,align:`center`}),O(`Alat angkutan yang dipergunakan`,{w:E[1]}),O(r.jenis_angkutan_nama||`-`,{w:D,span:2})]),k([O(`6`,{w:E[0],b:!0,align:`center`,vMerge:`restart`}),O(`a. Tempat berangkat`,{w:E[1]}),O(r.tempat_berangkat||`-`,{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(`b. Tempat tujuan`,{w:E[1]}),O(x,{w:D,span:2})]),k([O(`7`,{w:E[0],b:!0,align:`center`,vMerge:`restart`}),O(`a. Lamanya Perjalanan Dinas`,{w:E[1]}),O(`a. ${r.durasi_hari||`-`} (${u(Number(r.durasi_hari))}) hari`,{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(`b. Tanggal Berangkat`,{w:E[1]}),O(`b. ${c}`,{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(`c. Tanggal harus kembali/tiba di tempat baru *)`,{w:E[1]}),O(`c. ${l}`,{w:D,span:2})]),k([O(`8`,{w:E[0],b:!0,align:`center`,vMerge:`restart`}),O(`Pengikut: Nama`,{w:E[1]}),O(`Tanggal Lahir`,{w:E[2],align:`center`}),O(`Keterangan`,{w:E[3],align:`center`})]),k([O(``,{w:E[0],vMerge:`continue`}),O(b,{w:E[1]}),O(``,{w:E[2]}),O(``,{w:E[3]})],{minHeight:640}),k([O(`9`,{w:E[0],b:!0,align:`center`,vMerge:`restart`}),O(`Pembebanan Anggaran`,{w:E[1]}),O(``,{w:D,span:2})]),k([O(``,{w:E[0],vMerge:`continue`}),O(`a. Instansi
b. Akun`,{w:E[1]}),O(`a. Pusat Pendidikan dan Pelatihan
b.`,{w:D,span:2})]),k([O(`10`,{w:E[0],b:!0,align:`center`}),O(`Keterangan lain-lain`,{w:E[1]}),O(`Surat Tugas No. ${a} tanggal ${s}`,{w:D,span:2})])],j=[5800,4518],M=X(j,[Y([J(n(``),{w:j[0]}),J([n(H(`Dikeluarkan di: Jakarta`,{sz:16}),{after:15}),n(H(`Pada Tanggal: ${s}`,{sz:16}),{after:25}),n(H(`PEJABAT PEMBUAT KOMITMEN`,{b:!0,sz:16}),{after:680}),n(H(String(p).toUpperCase(),{b:!0,u:!0,sz:16}),{after:15}),n(H(`NIP. ${g}`,{sz:16}))].join(``),{w:j[1]})])],{bordered:!1,pad:{t:40,l:0,b:0,r:0}});return{xml:[C,T,n(H(`SURAT PERJALANAN DINAS`,{b:!0,sz:22}),{align:`center`,before:260,after:450}),X(E,A,{bordered:!0,pad:{t:40,l:75,b:40,r:75}}),n(H(`*)coret yang tidak perlu`,{i:!0,sz:14,color:`334155`}),{before:40,after:100}),M].join(``),sect:{landscape:!1,topMm:10,rightMm:14,bottomMm:10,leftMm:14}}}function oe(e){let t=W(330),{suratTugas:n,pegawaiList:r=[],nomorST:i=`-`,nomorSPD:a=`-`,tanggalSurat:o=`-`,tanggalSuratRaw:s=null,tanggalBerangkat:c=`-`,tanggalKembali:l=`-`,tujuanPerjalanan:u=`-`,ppkNama:d=`-`,ppkNip:m=`-`}=e,h=l!==`-`&&l!==c?`${c} s.d ${l}`:c,_=[9790,5800],v=X(_,[Y([J(t(H(`Lampiran SPD`,{b:!0,sz:19}),{before:120}),{w:_[0]}),J(t(H(`LAMPIRAN IV
PERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2013 TENTANG KETENTUAN
LEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,
PEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP`,{sz:10}),{line:300}),{w:_[1]})])],{bordered:!1,pad:{t:0,l:0,b:40,r:0}}),y=[3300,220,12070],b=X(y,[[`Nomor`,a],[`Tanggal`,o],[`DAFTAR PESERTA KEGIATAN`,f(n,u,c,l)],[`TANGGAL PENYELENGGARAAN`,h],[`KOTA TEMPAT PENYELENGGARAAN`,u],[`SATUAN KERJA`,`Pusat Pendidikan dan Pelatihan`],[`KEMENTERIAN NEGARA/LEMBAGA`,`Kementerian Luar Negeri`]].map(([e,n])=>Y([J(t(H(e,{sz:15})),{w:y[0]}),J(t(H(`:`,{sz:15})),{w:y[1]}),J(t(H(n,{sz:15})),{w:y[2]})])),{bordered:!1,pad:{t:15,l:0,b:15,r:0}}),x=[650,3400,1400,1050,1250,2200,1100,1250,1250,1140,900],S=(e,n={})=>J(t(H(e,{b:!0,sz:13}),{align:`center`,line:300}),{vAlign:`center`,...n}),C=(e,n={})=>J(t(H(e,{sz:13}),{align:n.align||`center`,line:300}),{vAlign:`center`,...n}),w=Y([S(`No`,{w:x[0],vMerge:`restart`}),S(`Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan`,{w:x[1],vMerge:`restart`}),S(`Tempat Kedudukan Asal`,{w:x[2],vMerge:`restart`}),S(`Tingkat Biaya Perjalanan Dinas`,{w:x[3],vMerge:`restart`}),S(`Alat Angkutan yang digunakan`,{w:x[4],vMerge:`restart`}),S(`Surat Tugas`,{w:x[5]+x[6],span:2}),S(`Tanggal`,{w:x[7]+x[8],span:2}),S(`Lama dinas (hari)`,{w:x[9],vMerge:`restart`}),S(`Ket`,{w:x[10],vMerge:`restart`})],{tblHeader:!0}),T=Y([S(``,{w:x[0],vMerge:`continue`}),S(``,{w:x[1],vMerge:`continue`}),S(``,{w:x[2],vMerge:`continue`}),S(``,{w:x[3],vMerge:`continue`}),S(``,{w:x[4],vMerge:`continue`}),S(`Nomor`,{w:x[5]}),S(`Tanggal`,{w:x[6]}),S(`Berangkat`,{w:x[7]}),S(`Kembali`,{w:x[8]}),S(``,{w:x[9],vMerge:`continue`}),S(``,{w:x[10],vMerge:`continue`})],{tblHeader:!0}),E=r.some(e=>!!e.tingkat_biaya_kode),D=r.map((e,t)=>{let r=t===0,a=i.toLowerCase().startsWith(`surat tugas`)?`${i} tanggal ${o}`:`Surat Tugas No. ${i} tanggal ${o}`,c=g(e.pangkat,e.golongan),l=E?e.tingkat_biaya_kode||n.tingkat_biaya_kode||`-`:r?n.tingkat_biaya_kode||`-`:`idem`;return Y([C(String(t+1),{w:x[0]}),C(`${e.nama||`-`}\nNIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${c}`,{w:x[1],align:`left`}),C(r?n.tempat_berangkat||`-`:`idem`,{w:x[2]}),C(l,{w:x[3]}),C(r?n.jenis_angkutan_nama||`-`:`idem`,{w:x[4]}),C(r?a:`idem`,{w:x[5]}),C(r?p(s):`idem`,{w:x[6]}),C(p(n.tanggal_berangkat),{w:x[7]}),C(p(n.tanggal_kembali),{w:x[8]}),C(`${n.durasi_hari||`-`} Hari`,{w:x[9]}),C(``,{w:x[10]})])}),O=[11e3,4590],k=X(O,[Y([J(t(``),{w:O[0]}),J([t(H(`Jakarta, ${o}`,{sz:15}),{align:`center`,after:15}),t(H(`Mengetahui/Menyetujui:`,{sz:15}),{align:`center`,after:15}),t(H(`Pejabat Pembuat Komitmen`,{sz:15}),{align:`center`,after:680}),t(H(String(d).toUpperCase(),{b:!0,u:!0,sz:15}),{align:`center`,after:15}),t(H(`NIP. ${m}`,{sz:15}),{align:`center`})].join(``),{w:O[1]})])],{bordered:!1,pad:{t:160,l:0,b:0,r:0}});return{xml:[v,b,t(``,{after:80}),X(x,[w,T,...D],{bordered:!0,pad:{t:45,l:60,b:45,r:60}}),k].join(``),sect:{landscape:!0,topMm:10,rightMm:11,bottomMm:10,leftMm:11}}}function se(e,t){let n=W(330),{suratTugas:r,pegawaiList:i=[],tanggalBerangkat:a=`-`,tanggalKembali:o=`-`,tujuanPerjalanan:s=`-`,ppkNama:c=`-`,ppkNip:l=`-`}=e,u=i.length>0?i:[null],f=r.is_multi_trip&&Array.isArray(r.rute_perjalanan)&&r.rute_perjalanan.length>0?r.rute_perjalanan:null,p=r.tempat_berangkat||`-`,m=f&&f[0]?.tujuan||s,h=f&&f[0]?.tanggal_berangkat?d(f[0].tanggal_berangkat):a,g=[620,4849,4849];return{xml:u.map(e=>{let r=[`II`,`III`,`IV`,`V`].map((e,t)=>{let r=f?f[t]:t===0?{tujuan:s,tanggal_berangkat:null,tanggal_kembali:null}:null,i=f?f[t+1]:null,c=r?r.tujuan||s:`____________________`,l=r?f?d(r.tanggal_berangkat):a:`______________`,u=r?r.tujuan||s:`______________`,m=r?i&&i.tujuan||p:`_____________________`,h=r?f?d(i?.tanggal_berangkat||r.tanggal_kembali):o:`______________`;return Y([J(n(H(e,{b:!0,sz:15}),{align:`center`}),{w:g[0]}),J([n(H(`Tiba di           : ${c}\nPada tanggal : ${l}\nKepala          : ____________________`,{sz:14}),{line:330,after:300}),n(H(`(                                    )
NIP. ____________________`,{sz:14}),{align:`center`,line:330})].join(``),{w:g[1]}),J([n(H(`Berangkat dari : ${u}\nKe                   : ${m}\nPada tanggal   : ${h}\nKepala             : ____________________`,{sz:14}),{line:330,after:200}),n(H(`(                                    )
NIP. ____________________`,{sz:14}),{align:`center`,line:330})].join(``),{w:g[2]})],{minHeight:1550})}),i=[Y([J(n(H(e?.nama||``,{b:!0,sz:16}),{align:`center`}),{w:g[0]+g[1],span:2,vAlign:`center`}),J([n(H(`I. Berangkat dari : ${p}\nKe                     : ${m}\nPada tanggal      : ${h}`,{sz:14}),{line:330,after:80}),n(H(`Pejabat Pembuat Komitmen`,{sz:14}),{align:`center`,after:360}),n(H(c,{b:!0,u:!0,sz:14}),{align:`center`}),n(H(`NIP. ${l}`,{sz:14}),{align:`center`})].join(``),{w:g[2]})],{minHeight:1650}),...r,Y([J(n(H(`VI`,{b:!0,sz:15}),{align:`center`}),{w:g[0]}),J([n(H(`Tiba di           : ${p}\nPada tanggal : ${o}`,{sz:14}),{line:330,after:120}),n(H(`Pejabat Pembuat Komitmen`,{sz:14}),{align:`center`,after:360}),n(H(c,{b:!0,u:!0,sz:14}),{align:`center`}),n(H(`NIP. ${l}`,{sz:14}),{align:`center`})].join(``),{w:g[1]}),J([n(H(`Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.`,{sz:14}),{line:280,after:80}),n(H(`Pejabat Pembuat Komitmen`,{sz:14}),{align:`center`,after:340}),n(H(c,{b:!0,u:!0,sz:14}),{align:`center`}),n(H(`NIP. ${l}`,{sz:14}),{align:`center`})].join(``),{w:g[2]})],{minHeight:1650}),Y([J(n(H(`VII`,{b:!0,sz:15}),{align:`center`}),{w:g[0]}),J(n(H(`Catatan Lain-lain:`,{sz:15})),{w:g[1]+g[2],span:2})]),Y([J(n(H(`VIII`,{b:!0,sz:15}),{align:`center`}),{w:g[0]}),J(n(H(`PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.`,{sz:13}),{line:280}),{w:g[1]+g[2],span:2})])];return[n(K(t,22),{align:`center`,after:30}),n(H(`- 2 -`,{b:!0,sz:16}),{align:`center`,after:80}),X(g,i,{bordered:!0,pad:{t:45,l:70,b:45,r:70}})].join(``)}).join(G()),sect:{landscape:!1,topMm:9,rightMm:14,bottomMm:9,leftMm:14}}}function ce(e,t,n=null){let r=W(330),{suratTugas:i,pegawaiList:a=[],nomorSPD:o=`-`,ppkNama:s=`-`,ppkNip:c=`-`,bendaharaNama:l=null,bendaharaNip:u=null}=e,d=n===`ALL`?a:Array.isArray(n)&&n.length>0?a.filter(e=>n.includes(String(e.id))):a.slice(0,1),f=d.length>0?d:a.slice(0,1),p=i.tanggal_rpd||i.tanggal_surat||i.tanggal_berangkat,m={top:q(`none`),bottom:q(`none`),left:q(`single`,6,`000000`),right:q(`single`,6,`000000`)},h={top:q(`none`),bottom:q(`none`),left:q(`single`,6,`000000`),right:q(`none`)},g={top:q(`none`),bottom:q(`none`),left:q(`none`),right:q(`single`,6,`000000`)},_={top:q(`single`,6,`000000`),bottom:q(`single`,6,`000000`),left:q(`single`,6,`000000`),right:q(`none`)},x={top:q(`single`,6,`000000`),bottom:q(`single`,6,`000000`),left:q(`none`),right:q(`single`,6,`000000`)};return{xml:f.map(e=>{let n=Array.isArray(e.rpd_items)?e.rpd_items:[],i=n.length>0?n.reduce((e,t)=>e+(Number(t.jumlah)||b(t)),0):Number(e.rpd_total)||0,a=e.rpd_telah_dibayar!==null&&e.rpd_telah_dibayar!==void 0?Number(e.rpd_telah_dibayar):i,d=i-a,f=[2500,3818,4e3],S=X(f,[Y([J(r(``),{w:f[0]}),J(r(K(t,21),{align:`center`}),{w:f[1],vAlign:`center`}),J(r([H(`LAMPIRAN II
`,{b:!0,sz:11}),H(`PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,
PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,{sz:11})],{line:205}),{w:f[2]})])],{bordered:!1,pad:{t:0,l:20,b:20,r:0}}),C=[560,2400,200,7158],w=X(C,[Y([J(r(``),{w:C[0]}),J(r(H(`Lampiran SPD Nomor`,{sz:16})),{w:C[1]}),J(r(H(`:`,{sz:16})),{w:C[2]}),J(r(H(o||`[Belum diisi TU]`,{b:!0,sz:16})),{w:C[3]})]),Y([J(r(``),{w:C[0]}),J(r(H(`Tanggal`,{sz:16})),{w:C[1]}),J(r(H(`:`,{sz:16})),{w:C[2]}),J(r(H(R(p),{sz:16})),{w:C[3]})])],{bordered:!1,pad:{t:10,l:0,b:10,r:0}}),T=[560,4640,3260,420,1438],E=Y([J(r(H(`No.`,{b:!0,sz:20}),{align:`center`}),{w:T[0],vAlign:`center`}),J(r(H(`Uraian/Keterangan`,{b:!0,sz:20}),{align:`center`}),{w:T[1],vAlign:`center`}),J(r(H(`Perincian Biaya`,{b:!0,sz:20}),{align:`center`}),{w:T[2],vAlign:`center`}),J(r(H(`Jumlah`,{b:!0,sz:20}),{align:`center`}),{w:T[3]+T[4],span:2,vAlign:`center`})],{tblHeader:!0}),D=n.length===0?[Y([J(r(H(`Belum ada rincian komponen biaya untuk pegawai ini.`,{i:!0,sz:20,color:`64748B`}),{align:`center`}),{w:T.reduce((e,t)=>e+t,0),span:5})])]:n.map((e,t)=>{let n=Number(e.jumlah)||b(e);return Y([J(r(H(String(t+1),{sz:20}),{align:`center`}),{w:T[0],borders:m}),J(r(H(e.uraian||e.jenis||`-`,{sz:20})),{w:T[1],borders:m}),J(r(H(B(e),{sz:20})),{w:T[2],borders:m}),J(r(H(`Rp`,{sz:20})),{w:T[3],borders:h,pad:{t:40,l:60,b:40,r:0}}),J(r(H(v(n),{sz:20}),{align:`right`}),{w:T[4],borders:g,pad:{t:40,l:0,b:40,r:60}})])}),O=Y([J(r(``),{w:T[0],borders:m}),J(r(``),{w:T[1],borders:m}),J(r(``),{w:T[2],borders:m}),J(r(``),{w:T[3],borders:h}),J(r(``),{w:T[4],borders:g})],{minHeight:220}),k=Y([J(r(H(`Jumlah`,{b:!0,sz:20}),{align:`right`}),{w:T[0]+T[1]+T[2],span:3}),J(r(H(`Rp`,{b:!0,sz:20})),{w:T[3],borders:_,pad:{t:45,l:60,b:45,r:0}}),J(r(H(v(i),{b:!0,sz:20}),{align:`right`}),{w:T[4],borders:x,pad:{t:45,l:0,b:45,r:60}})]),A=Y([J(r([H(`Terbilang : `,{b:!0,sz:20}),H(y(i),{i:!0,sz:20})],{align:`center`}),{w:T.reduce((e,t)=>e+t,0),span:5})]),j=[5e3,318,5e3],M=X(j,[Y([J([r(H(` `,{sz:16}),{after:15}),r(H(`Telah dibayar sejumlah`,{sz:16}),{indentLeft:300,after:15}),r(H(`Rp${v(a)}`,{b:!0,sz:16}),{indentLeft:300,after:120}),r(H(`Bendahara Pengeluaran`,{sz:16}),{align:`center`,after:620}),r(H(l||`........................................`,{b:!0,u:!0,sz:16}),{align:`center`,after:15}),r(H(`NIP. ${u||`-`}`,{sz:16}),{align:`center`})].join(``),{w:j[0]}),J(r(``),{w:j[1]}),J([r(H(`Jakarta,                         ${z(p)}`,{sz:16}),{indentLeft:200,after:15}),r(H(`Telah menerima jumlah uang sebesar`,{sz:16}),{indentLeft:200,after:15}),r(H(`Rp${v(i)}`,{b:!0,sz:16}),{indentLeft:200,after:120}),r(H(`Yang Menerima`,{sz:16}),{align:`center`,after:620}),r(H(e.nama||`-`,{b:!0,u:!0,sz:16}),{align:`center`,after:15}),r(H(`NIP. ${e.nip||`-`}`,{sz:16}),{align:`center`})].join(``),{w:j[2]})])],{bordered:!1,pad:{t:80,l:0,b:80,r:0}}),N=[2500,200,420,1700,5498],ee=X(N,[Y([J(r(H(`Ditetapkan sejumlah`,{sz:16})),{w:N[0]}),J(r(H(`:`,{sz:16})),{w:N[1]}),J(r(H(`Rp.`,{sz:16})),{w:N[2]}),J(r(H(v(i),{b:!0,sz:16}),{align:`right`}),{w:N[3]}),J(r(``),{w:N[4]})]),Y([J(r(H(`Yang telah dibayar`,{sz:16})),{w:N[0]}),J(r(H(`:`,{sz:16})),{w:N[1]}),J(r(H(`Rp.`,{sz:16})),{w:N[2]}),J(r(H(v(a),{b:!0,sz:16}),{align:`right`}),{w:N[3]}),J(r(``),{w:N[4]})]),Y([J(r(H(`Sisa kurang/lebih`,{sz:16})),{w:N[0]}),J(r(H(`:`,{sz:16})),{w:N[1]}),J(r(H(`Rp.`,{sz:16})),{w:N[2]}),J(r(H(v(d),{b:!0,sz:16}),{align:`right`}),{w:N[3]}),J(r(``),{w:N[4]})])],{bordered:!1,pad:{t:15,l:0,b:15,r:0}}),P=[5600,4718],F=X(P,[Y([J(r(``),{w:P[0]}),J([r(H(`Pejabat Pembuat Komitmen`,{sz:16}),{align:`center`,after:620}),r(H(String(s||`-`).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),r(H(`NIP. ${c||`-`}`,{sz:16}),{align:`center`})].join(``),{w:P[1]})])],{bordered:!1,pad:{t:40,l:0,b:0,r:0}});return[S,r(H(`RINCIAN BIAYA PERJALANAN DINAS`,{b:!0,sz:20}),{align:`center`,before:40,after:80}),w,r(``,{after:40}),X(T,[E,...D,O,k,A],{bordered:!0,pad:{t:40,l:70,b:40,r:70}}),M,r(H(`PERHITUNGAN SPD RAMPUNG`,{b:!0,sz:17}),{align:`center`,before:80,after:80,borderTop:!0}),ee,F].join(``)}).join(G()),sect:{landscape:!1,topMm:10,rightMm:14,bottomMm:10,leftMm:14}}}function le(e){let t=W(330),{suratTugas:n,pegawaiList:r=[],tujuanPerjalanan:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`,bendaharaNama:s=null,bendaharaNip:c=null}=e,l=n.tanggal_rpd||n.tanggal_surat||n.tanggal_berangkat,u=r.map(e=>{let t=(Array.isArray(e.rpd_items)&&e.rpd_items.length>0?e.rpd_items:[{jenis:`-`,jumlah_satuan:``,besaran:0,jumlah:0,persentase:100}]).map(e=>{let t=Number(e.jumlah)||b(e),n=e.mata_uang===`USD`?Math.round((Number(e.besaran)||0)*(Number(e.kurs)||1)):Number(e.besaran)||0;return{...e,besaran_idr:n,jumlah_idr:t}});return{peg:e,items:t,total:t.reduce((e,t)=>e+t.jumlah_idr,0)}}),d=u.reduce((e,t)=>e+t.total,0),f=[3400,12190],p=X(f,[Y([J(t(H(`Pusat Pendidikan dan Pelatihan
Kementerian Luar Negeri`,{sz:14}),{align:`center`,line:330}),{w:f[0],borders:{top:q(`none`),left:q(`none`),right:q(`none`),bottom:q(`single`,6,`000000`)}}),J(t(``),{w:f[1]})])],{bordered:!1,pad:{t:0,l:0,b:30,r:0}}),m=[580,3250,2300,620,1720,1720,1100,1900,2400],h=(e,n={})=>J(t(H(e,{b:!0,sz:14}),{align:`center`,line:330}),{fill:`E2E8F0`,vAlign:`center`,...n}),_=Y([h(`No.`,{w:m[0],vMerge:`restart`}),h(`Nama/NIP/Jabatan/Golongan`,{w:m[1],vMerge:`restart`}),h(`Penerimaan`,{w:m[2]+m[3]+m[4]+m[5]+m[6]+m[7],span:6}),h(`Data Rekening`,{w:m[8],vMerge:`restart`})],{tblHeader:!0}),y=Y([h(``,{w:m[0],vMerge:`continue`}),h(``,{w:m[1],vMerge:`continue`}),h(`Jenis`,{w:m[2]}),h(`hr`,{w:m[3]}),h(`Besaran`,{w:m[4]}),h(`Jumlah`,{w:m[5]}),h(`Persentase`,{w:m[6]}),h(`Total`,{w:m[7]}),h(``,{w:m[8],vMerge:`continue`})],{tblHeader:!0}),x=[];u.forEach(({peg:e,items:n,total:r},i)=>{n.forEach((a,o)=>{let s=o===0,c=o===n.length-1,l={top:q(`none`),bottom:c?q(`single`,6,`000000`):q(`none`),left:q(`single`,6,`000000`),right:q(`single`,6,`000000`)};x.push(Y([J(t(H(s?String(i+1):``,{sz:14}),{align:`center`}),{w:m[0],vMerge:s?`restart`:`continue`,vAlign:`center`}),J(s?t([H(`${e.nama}\n`,{b:!0,sz:14}),H(`NIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${g(e.pangkat,e.golongan)}`,{sz:14})],{line:330}):t(``),{w:m[1],vMerge:s?`restart`:`continue`}),J(t(H(a.jenis||a.uraian||`-`,{sz:14}),{line:330}),{w:m[2],borders:l}),J(t(H(a.jumlah_satuan?String(a.jumlah_satuan):``,{sz:14}),{align:`center`}),{w:m[3],borders:l}),J(t(H(a.besaran_idr>0?`Rp ${v(a.besaran_idr)}`:``,{sz:14}),{align:`right`}),{w:m[4],borders:l}),J(t(H(a.jumlah_idr>0?`Rp ${v(a.jumlah_idr)}`:``,{sz:14}),{align:`right`}),{w:m[5],borders:l}),J(t(H(a.jumlah_idr>0?`${a.persentase??100}%`:``,{sz:14}),{align:`center`}),{w:m[6],borders:l}),J(t(H(s?`Rp ${v(r)}`:``,{b:!0,sz:14}),{align:`right`}),{w:m[7],vMerge:s?`restart`:`continue`,vAlign:`center`}),J(s?t([H(`${e.nama_rekening||e.nama}\n`,{b:!0,sz:14}),H(`${e.no_rekening||`-`}\n${String(e.kode_bank||`-`).toUpperCase()}`,{sz:14})],{align:`center`,line:330}):t(``),{w:m[8],vMerge:s?`restart`:`continue`})]))})});let S=Y([J(t(H(`TOTAL`,{b:!0,sz:15}),{align:`center`}),{w:m[0]+m[1]+m[2]+m[3]+m[4]+m[5]+m[6],span:7,fill:`E2E8F0`,vAlign:`center`}),J(t(H(`Rp ${v(d)}`,{b:!0,sz:15}),{align:`right`}),{w:m[7],fill:`E2E8F0`,vAlign:`center`}),J(t(``),{w:m[8],fill:`E2E8F0`})]),C=[5800,3990,5800],w=X(C,[Y([J([t(H(`Mengetahui/Menyetujui,`,{sz:16}),{align:`center`,after:15}),t(H(`Pejabat Pembuat Komitmen`,{sz:16}),{align:`center`,after:640}),t(H(String(a||`-`).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),t(H(`NIP. ${o||`-`}`,{sz:16}),{align:`center`})].join(``),{w:C[0]}),J(t(``),{w:C[1]}),J([t(H(`Jakarta, ${z(l)}`,{sz:16}),{align:`center`,after:15}),t(H(`Yang membayarkan,`,{sz:16}),{align:`center`,after:15}),t(H(`Bendahara Pengeluaran`,{sz:16}),{align:`center`,after:560}),t(H(String(s||`........................................`).toUpperCase(),{b:!0,u:!0,sz:16}),{align:`center`,after:15}),t(H(`NIP. ${c||`-`}`,{sz:16}),{align:`center`})].join(``),{w:C[2]})])],{bordered:!1,pad:{t:140,l:0,b:0,r:0}});return{xml:[p,t(H(`DAFTAR NOMINATIF BIAYA PERJALANAN DINAS`,{b:!0,sz:18}),{align:`center`,before:80,after:30}),t(H(`Dalam rangka ${n.perihal_nota||`-`}, di ${i||`-`} pada tanggal ${te(n.tanggal_berangkat,n.tanggal_kembali)}`,{b:!0,sz:16}),{align:`center`,after:120}),X(m,[_,y,...x,S],{bordered:!0,pad:{t:35,l:60,b:35,r:60}}),w].join(``),sect:{landscape:!0,topMm:10,rightMm:11,bottomMm:10,leftMm:11}}}function ue(e,t){let n=[];e.forEach((t,r)=>{n.push(t.xml),r<e.length-1&&n.push(`<w:p><w:pPr>${re(t.sect)}</w:pPr></w:p>`)});let r=e[e.length-1]?.sect||{},i=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
  xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${n.join(`
`)}
    ${re(r)}
  </w:body>
</w:document>`,a=[`<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`,`<Relationship Id="rIdRedBar" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/redbar.png"/>`],o=[{name:`word/media/redbar.png`,data:ee}];return t&&(a.push(`<Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>`),o.push({name:`word/media/logo.png`,data:t.bytes})),o.push({name:`[Content_Types].xml`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</w:styles>`},{name:`word/document.xml`,data:i}),A(o)}function de(e,t){let n=new Blob([e],{type:`application/vnd.openxmlformats-officedocument.wordprocessingml.document`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=t,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1500)}async function fe({activeDocument:e,commonProps:t,isLandscapeDoc:n=!1,visibleRpdPegawaiIds:r=null}){P=1;let i=e===`st`||e===`spd`||e===`visum`||e===`rpd`?await V():null,a={st:()=>ie(t,i,{landscape:n}),spd:()=>ae(t,i),lampiran:()=>oe(t),visum:()=>se(t,i),rpd:()=>ce(t,i,r),nominatif:()=>le(t)};de(ue([(a[e]||a.st)()],i),`surat-tugas-${e}-${String(t.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.docx`)}async function pe({commonProps:e}){P=1;let t=await V();de(ue([ie(e,t),ae(e,t),oe(e),se(e,t),ce(e,t,`ALL`),le(e)],t),`paket-lengkap-surat-tugas-${String(e.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.docx`)}var me=`/images/kemlu-logo-surat.png?v=3`;function he(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&apos;`)}function ge(e){let t=e,n=``;for(;t>0;){let e=(t-1)%26;n=String.fromCharCode(65+e)+n,t=Math.floor((t-1)/26)}return n}function _e(e){if(!e)return`-`;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}function ve(e){if(!e)return new Date().toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?String(e):n.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`})}function ye(e,t){if(!e&&!t)return`-`;let n=e=>{if(!e)return null;let t=typeof e==`string`&&e.includes(`T`)?e.slice(0,10):e,n=new Date(`${t}T00:00:00`);return Number.isNaN(n.getTime())?null:n},r=n(e),i=n(t);if(r&&i){if(r.getMonth()===i.getMonth()&&r.getFullYear()===i.getFullYear()){let e=i.toLocaleDateString(`id-ID`,{month:`long`,year:`numeric`});return r.getDate()===i.getDate()?`${r.getDate()} ${e}`:`${r.getDate()} - ${i.getDate()} ${e}`}return`${r.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})} - ${i.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`})}`}let a=r||i;return a?a.toLocaleDateString(`id-ID`,{day:`numeric`,month:`long`,year:`numeric`}):`-`}function be(e){let t=Number(e.jumlah_satuan)||0,n=e.satuan||`Hari`,r=Number(e.persentase??100),i=Number(e.besaran)||0;if(e.mata_uang===`USD`){let a=Number(e.kurs)||0;return`${t} ${n}  x  ${r}%  x  $ ${v(i)}  x  Kurs ${v(a)}`}return`${t} ${n}  x  ${r}%  x  Rp ${v(i)}`}async function xe(){try{let e=new URL(me,window.location.href).href,t=await fetch(e,{credentials:`same-origin`});if(!t.ok)return null;let n=await t.arrayBuffer(),r=new Uint8Array(n),i=new Blob([r],{type:`image/png`}),a=URL.createObjectURL(i),o=await new Promise(e=>{let t=new Image;t.onload=()=>{URL.revokeObjectURL(a),e({width:t.naturalWidth||300,height:t.naturalHeight||200})},t.onerror=()=>{URL.revokeObjectURL(a),e({width:300,height:200})},t.src=a});return{bytes:r,width:o.width,height:o.height}}catch{return null}}var Z={BODY:0,BODY_BOLD:1,BODY_UNDERLINE_BOLD:2,BODY_ITALIC_SM:3,BODY_SM:4,TITLE:5,TITLE_UNDERLINE:6,SUBTITLE:7,PARA_JUSTIFY:8,CENTER:9,CENTER_BOLD:10,CENTER_BOLD_UNDERLINE:11,RED_MARK:12,TH_BLUE:13,TH_GRAY:14,TH_GRAY_MONEY:15,TD:16,TD_BOLD:17,TD_CENTER:18,TD_CENTER_BOLD:19,TD_RIGHT_BOLD:20,TD_MONEY:21,TD_MONEY_BOLD:22,TD_TERBILANG:23,TD_SIDE:24,TD_SIDE_CENTER:25,TD_SIDE_RP:26,TD_SIDE_NUM:27,TD_SUM_RP:28,TD_SUM_NUM:29,TOP_THICK_CENTER_BOLD:30,BOTTOM_THIN_CENTER:31,NUM_BOLD_RIGHT:32,BODY_TINY:33,TD_RP_MONEY:34,TD_RP_MONEY_BOLD:35,TH_WHITE:36,BODY_TINY_RIGHT_BLOCK:37,BODY_INDENT:38,BODY_BOLD_INDENT:39,BODY_UL_BOLD_INDENT:40};function Se(){return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`}function Q(e,t,{landscape:n=!1}={}){let r=[],i=[],a=[],o=[];function s(){r.length>0&&o.push(r.length)}function c(e,t){let n=r.length+1,a=new Map;for(let e of t){let t=e.c,r=e.c2??t,o=e.r2?n+e.r2:n,s=e.s??Z.BODY;if(a.set(t,{val:e.v??``,rich:e.rich??null,num:e.num??!1,s}),r>t||o>n){i.push({r1:n,c1:t,r2:o,c2:r,s});for(let e=t+1;e<=r;e+=1)a.has(e)||a.set(e,{val:``,rich:null,num:!1,s})}}return r.push({rowNum:n,height:e,cellMap:a}),n}function l({col:e,colOffPx:t=0,row:n,rowOffPx:r=0,heightPx:i=96}){a.push({col:e,colOffPx:t,row:n,rowOffPx:r,heightPx:i})}function u({isFirst:e=!1,hasDrawing:a=!1}={}){for(let e of i)if(e.r2>e.r1)for(let t=e.r1+1;t<=e.r2;t+=1){let n=r[t-1];if(n)for(let t=e.c1;t<=e.c2;t+=1)n.cellMap.has(t)||n.cellMap.set(t,{val:``,rich:null,num:!1,s:e.s})}let s=t.map((e,t)=>`<col min="${t+1}" max="${t+1}" width="${e}" customWidth="1"/>`).join(``),c=r.map(({rowNum:e,height:t,cellMap:n})=>{let r=Array.from(n.keys()).sort((e,t)=>e-t).map(t=>{let r=n.get(t),i=`${ge(t)}${e}`;if(r.rich&&Array.isArray(r.rich)){let e=r.rich.map(e=>{let t=[`<sz val="`+(e.sz||9.5)+`"/>`,`<rFont val="Arial"/>`];return e.b&&t.unshift(`<b/>`),e.i&&t.unshift(`<i/>`),e.u&&t.unshift(`<u/>`),`<r><rPr>${t.join(``)}</rPr><t xml:space="preserve">${he(e.t)}</t></r>`}).join(``);return`<c r="${i}" s="${r.s}" t="inlineStr"><is>${e}</is></c>`}return r.num&&r.val!==``&&r.val!==null&&r.val!==void 0?`<c r="${i}" s="${r.s}"><v>${Number(r.val)||0}</v></c>`:r.val===``||r.val===null||r.val===void 0?`<c r="${i}" s="${r.s}"/>`:`<c r="${i}" s="${r.s}" t="inlineStr"><is><t xml:space="preserve">${he(r.val)}</t></is></c>`}).join(``);return`<row r="${e}"${t?` ht="${t}" customHeight="1"`:``}>${r}</row>`}).join(``),l=i.length>0?`<mergeCells count="${i.length}">${i.map(e=>`<mergeCell ref="${ge(e.c1)}${e.r1}:${ge(e.c2)}${e.r2}"/>`).join(``)}</mergeCells>`:``,u=o.length>0?`<rowBreaks count="${o.length}" manualBreakCount="${o.length}">${o.map(e=>`<brk id="${e}" max="16383" man="1"/>`).join(``)}</rowBreaks>`:``;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</worksheet>`}return{name:e.slice(0,31),addRow:c,addLogo:l,addPageBreak:s,drawings:a,toXml:u}}function Ce(e,t){let n=9525,r=t.height>0?t.width/t.height:1.5;return`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</xdr:wsDr>`}function we(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,tanggalSurat:i=`-`,tanggalBerangkat:a=`-`,tanggalKembali:o=`-`,tahunAnggaran:s=`-`,kapusNama:c=null,kapusNip:l=null}=e,u=t.sumber_asal===`INTERNAL`?`Nota Dinas`:`Undangan`,f=o!==`-`&&o!==a?`${a} s.d. ${o}`:a,p=t.perihal_nota||`-`,h=m(t),_=Q(`1. Surat Tugas`,[7,33,25,26,2.2],{landscape:!1});return _.addLogo({col:1,colOffPx:195,row:0,rowOffPx:6,heightPx:108}),_.addRow(92,[{c:1,c2:4,v:``,s:Z.CENTER},{c:5,r2:2,v:``,s:Z.RED_MARK}]),_.addRow(17,[{c:1,c2:4,v:`SURAT TUGAS`,s:Z.TITLE_UNDERLINE}]),_.addRow(17,[{c:1,c2:4,v:`Nomor: ${r}`,s:Z.TITLE}]),_.addRow(10,[]),_.addRow(48,[{c:1,c2:4,s:Z.PARA_JUSTIFY,rich:[{t:`Dalam rangka `},{t:p},{t:`, sesuai ${u} dari `},{t:t.pengirim_nota||`-`},{t:` Nomor `},{t:t.nomor_nota||`-`},{t:` tanggal ${d(t.tanggal_nota)}, dengan ini kami menugaskan:`}]}]),_.addRow(8,[]),_.addRow(24,[{c:1,v:`No`,s:Z.TH_BLUE},{c:2,v:`Nama/NIP`,s:Z.TH_BLUE},{c:3,v:`Pangkat/Golongan`,s:Z.TH_BLUE},{c:4,v:`Jabatan`,s:Z.TH_BLUE}]),n.length>0?n.forEach((e,t)=>{_.addRow(32,[{c:1,v:t+1,num:!0,s:Z.TD_CENTER},{c:2,v:`${e.nama||`-`}\nNIP. ${e.nip||`-`}`,s:Z.TD},{c:3,v:g(e.pangkat,e.golongan),s:Z.TD},{c:4,v:e.jabatan||`-`,s:Z.TD}])}):_.addRow(22,[{c:1,c2:4,v:`Belum ada data personel.`,s:Z.TD_CENTER}]),_.addRow(10,[]),_.addRow(32,[{c:1,c2:4,s:Z.PARA_JUSTIFY,rich:[{t:`untuk menghadiri `},{t:h},{t:` pada tanggal `},{t:f},{t:`.`}]}]),_.addRow(34,[{c:1,c2:4,v:`Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran ${s}.`,s:Z.PARA_JUSTIFY}]),_.addRow(30,[{c:1,c2:4,v:`Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.`,s:Z.PARA_JUSTIFY}]),_.addRow(20,[{c:1,c2:4,v:`Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.`,s:Z.PARA_JUSTIFY}]),_.addRow(16,[]),_.addRow(16,[{c:3,c2:4,v:`Dikeluarkan di Jakarta`,s:Z.BODY_INDENT}]),_.addRow(16,[{c:3,c2:4,v:`Pada tanggal ${i}`,s:Z.BODY_INDENT}]),_.addRow(18,[{c:3,c2:4,v:`Kepala Pusat Pendidikan dan Pelatihan`,s:Z.BODY_INDENT}]),_.addRow(48,[]),_.addRow(16,[{c:3,c2:4,v:c||`..............................`,s:Z.BODY_UL_BOLD_INDENT}]),_.addRow(16,[{c:3,c2:4,v:`NIP. ${l||`..............................`}`,s:Z.BODY_INDENT}]),_.addRow(14,[]),_.addRow(15,[{c:1,c2:4,v:`Tembusan:`,s:Z.BODY_SM}]),_.addRow(15,[{c:1,c2:4,v:`  1. Administrator AMS/PMS`,s:Z.BODY_SM}]),_.addRow(15,[{c:1,c2:4,v:`  2. Yang bersangkutan`,s:Z.BODY_SM}]),_.addRow(15,[{c:1,c2:4,v:`  3. Arsip`,s:Z.BODY_SM}]),_}function Te(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,nomorSPD:i=`-`,tanggalSurat:a=`-`,tanggalBerangkat:o=`-`,tanggalKembali:s=`-`,tujuanPerjalanan:c=`-`,tahunAnggaran:l=`-`,ppkNama:d=`-`,ppkNip:f=`-`}=e,p=n[0]||{nama:`-`,nip:`-`,pangkat:`-`,golongan:`-`,jabatan:`-`},g=n.length>1,_=t.tampilkan_pengikut_spd?n.slice(1):[],v=_.length>0?_.map((e,t)=>`${t+1}. ${e.nama}`).join(`
`):`1.
2.
3.
4.
5.`,y=`${c}${t.no_setneg?` (Izin Setneg No: ${t.no_setneg})`:``}`,b=Q(`2. SPD Lembar 1`,[6,36,26,28],{landscape:!1});return b.addLogo({col:1,colOffPx:205,row:0,rowOffPx:4,heightPx:88}),b.addRow(76,[{c:1,c2:3,v:``,s:Z.BODY},{c:4,v:`LAMPIRAN I
PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,s:Z.BODY_TINY}]),b.addRow(34,[{c:1,c2:2,v:`KEMENTERIAN LUAR NEGERI
(PUSAT PENDIDIKAN DAN PELATIHAN)`,s:Z.CENTER_BOLD},{c:4,v:`Lembar : 1\nKode    : -\nNomor  : ${i}`,s:Z.BODY_SM}]),b.addRow(24,[{c:1,c2:4,v:`SURAT PERJALANAN DINAS`,s:Z.TITLE}]),b.addRow(20,[{c:1,v:1,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Pejabat Pembuat Komitmen`,s:Z.TD},{c:3,c2:4,v:String(d).toUpperCase(),s:Z.TD_BOLD}]),b.addRow(20,[{c:1,r2:1,v:2,num:!0,s:Z.TD_CENTER_BOLD},{c:2,r2:1,v:`Nama/NIP Pegawai yang melaksanakan perjalanan dinas`,s:Z.TD},{c:3,c2:4,v:g?`${p.nama}, dkk`:p.nama,s:Z.TD}]),b.addRow(20,[{c:3,c2:4,v:g?`Terlampir`:`NIP. ${p.nip}`,s:Z.TD}]),b.addRow(20,[{c:1,r2:2,v:3,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`a. Pangkat dan Golongan`,s:Z.TD},{c:3,c2:4,v:g?`Terlampir`:h(p.pangkat,p.golongan),s:Z.TD}]),b.addRow(20,[{c:2,v:`b. Jabatan/Instansi`,s:Z.TD},{c:3,c2:4,v:g?`Terlampir`:`${p.jabatan} / Pusat Pendidikan dan Pelatihan`,s:Z.TD}]),b.addRow(20,[{c:2,v:`c. Tingkat Biaya Perjalanan Dinas`,s:Z.TD},{c:3,c2:4,v:g?`Terlampir`:`Tingkat ${t.tingkat_biaya_kode||`-`}`,s:Z.TD}]),b.addRow(34,[{c:1,v:4,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Maksud Perjalanan Dinas`,s:Z.TD},{c:3,c2:4,v:m(t),s:Z.TD}]),b.addRow(20,[{c:1,v:5,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Alat angkutan yang dipergunakan`,s:Z.TD},{c:3,c2:4,v:t.jenis_angkutan_nama||`-`,s:Z.TD}]),b.addRow(20,[{c:1,r2:1,v:6,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`a. Tempat berangkat`,s:Z.TD},{c:3,c2:4,v:t.tempat_berangkat||`-`,s:Z.TD}]),b.addRow(20,[{c:2,v:`b. Tempat tujuan`,s:Z.TD},{c:3,c2:4,v:y,s:Z.TD}]),b.addRow(20,[{c:1,r2:2,v:7,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`a. Lamanya Perjalanan Dinas`,s:Z.TD},{c:3,c2:4,v:`a. ${t.durasi_hari||`-`} (${u(Number(t.durasi_hari))}) hari`,s:Z.TD}]),b.addRow(20,[{c:2,v:`b. Tanggal Berangkat`,s:Z.TD},{c:3,c2:4,v:`b. ${o}`,s:Z.TD}]),b.addRow(20,[{c:2,v:`c. Tanggal harus kembali/tiba di tempat baru *)`,s:Z.TD},{c:3,c2:4,v:`c. ${s}`,s:Z.TD}]),b.addRow(20,[{c:1,r2:1,v:8,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Pengikut: Nama`,s:Z.TD},{c:3,v:`Tanggal Lahir`,s:Z.TD_CENTER},{c:4,v:`Keterangan`,s:Z.TD_CENTER}]),b.addRow(54,[{c:2,v,s:Z.TD},{c:3,v:``,s:Z.TD},{c:4,v:``,s:Z.TD}]),b.addRow(20,[{c:1,r2:1,v:9,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Pembebanan Anggaran`,s:Z.TD},{c:3,c2:4,v:``,s:Z.TD}]),b.addRow(28,[{c:2,v:`a. Instansi
b. Akun`,s:Z.TD},{c:3,c2:4,v:`a. Pusat Pendidikan dan Pelatihan
b.`,s:Z.TD}]),b.addRow(22,[{c:1,v:10,num:!0,s:Z.TD_CENTER_BOLD},{c:2,v:`Keterangan lain-lain`,s:Z.TD},{c:3,c2:4,v:`Surat Tugas No. ${r} tanggal ${a}`,s:Z.TD}]),b.addRow(16,[{c:1,c2:4,v:`*)coret yang tidak perlu`,s:Z.BODY_ITALIC_SM}]),b.addRow(10,[]),b.addRow(15,[{c:3,c2:4,v:`Dikeluarkan di: Jakarta`,s:Z.BODY_INDENT}]),b.addRow(15,[{c:3,c2:4,v:`Pada Tanggal: ${a}`,s:Z.BODY_INDENT}]),b.addRow(16,[{c:3,c2:4,v:`PEJABAT PEMBUAT KOMITMEN`,s:Z.BODY_BOLD_INDENT}]),b.addRow(40,[]),b.addRow(15,[{c:3,c2:4,v:String(d).toUpperCase(),s:Z.BODY_UL_BOLD_INDENT}]),b.addRow(15,[{c:3,c2:4,v:`NIP. ${f}`,s:Z.BODY_INDENT}]),b}function Ee(e){let{suratTugas:t,pegawaiList:n=[],nomorST:r=`-`,nomorSPD:i=`-`,tanggalSurat:a=`-`,tanggalSuratRaw:o=null,tanggalBerangkat:s=`-`,tanggalKembali:c=`-`,tujuanPerjalanan:l=`-`,ppkNama:u=`-`,ppkNip:d=`-`}=e,m=c!==`-`&&c!==s?`${s} s.d ${c}`:s,h=Q(`3. Lampiran SPD`,[5,28,12,9,11,20,10,11,11,9,7],{landscape:!0});h.addRow(44,[{c:1,c2:6,v:`Lampiran SPD`,s:Z.BODY_BOLD},{c:7,c2:11,v:`LAMPIRAN IV
PERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2013 TENTANG KETENTUAN
LEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,
PEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP`,s:Z.BODY_TINY}]),h.addRow(15,[{c:1,c2:2,v:`Nomor`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${i}`,s:Z.BODY_SM}]),h.addRow(18,[{c:1,c2:2,v:`Tanggal`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${a}`,s:Z.BODY_SM}]),h.addRow(18,[{c:1,c2:2,v:`DAFTAR PESERTA KEGIATAN`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${f(t,l,s,c)}`,s:Z.BODY_SM}]),h.addRow(16,[{c:1,c2:2,v:`TANGGAL PENYELENGGARAAN`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${m}`,s:Z.BODY_SM}]),h.addRow(16,[{c:1,c2:2,v:`KOTA TEMPAT PENYELENGGARAAN`,s:Z.BODY_SM},{c:3,c2:11,v:`: ${l}`,s:Z.BODY_SM}]),h.addRow(16,[{c:1,c2:2,v:`SATUAN KERJA`,s:Z.BODY_SM},{c:3,c2:11,v:`: Pusat Pendidikan dan Pelatihan`,s:Z.BODY_SM}]),h.addRow(18,[{c:1,c2:2,v:`KEMENTERIAN NEGARA/LEMBAGA`,s:Z.BODY_SM},{c:3,c2:11,v:`: Kementerian Luar Negeri`,s:Z.BODY_SM}]),h.addRow(8,[]),h.addRow(22,[{c:1,r2:1,v:`No`,s:Z.TH_WHITE},{c:2,r2:1,v:`Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan`,s:Z.TH_WHITE},{c:3,r2:1,v:`Tempat Kedudukan Asal`,s:Z.TH_WHITE},{c:4,r2:1,v:`Tingkat Biaya`,s:Z.TH_WHITE},{c:5,r2:1,v:`Alat Angkutan`,s:Z.TH_WHITE},{c:6,c2:7,v:`Surat Tugas`,s:Z.TH_WHITE},{c:8,c2:9,v:`Tanggal`,s:Z.TH_WHITE},{c:10,r2:1,v:`Lama dinas (hari)`,s:Z.TH_WHITE},{c:11,r2:1,v:`Ket`,s:Z.TH_WHITE}]),h.addRow(20,[{c:6,v:`Nomor`,s:Z.TH_WHITE},{c:7,v:`Tanggal`,s:Z.TH_WHITE},{c:8,v:`Berangkat`,s:Z.TH_WHITE},{c:9,v:`Kembali`,s:Z.TH_WHITE}]);let _=n.some(e=>!!e.tingkat_biaya_kode);return n.forEach((e,n)=>{let i=n===0,s=r.toLowerCase().startsWith(`surat tugas`)?`${r} tanggal ${a}`:`Surat Tugas No. ${r} tanggal ${a}`,c=g(e.pangkat,e.golongan),l=_?e.tingkat_biaya_kode||t.tingkat_biaya_kode||`-`:i?t.tingkat_biaya_kode||`-`:`idem`;h.addRow(48,[{c:1,v:n+1,num:!0,s:Z.TD_CENTER},{c:2,v:`${e.nama||`-`}\nNIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${c}`,s:Z.TD},{c:3,v:i?t.tempat_berangkat||`-`:`idem`,s:Z.TD_CENTER},{c:4,v:l,s:Z.TD_CENTER},{c:5,v:i?t.jenis_angkutan_nama||`-`:`idem`,s:Z.TD_CENTER},{c:6,v:i?s:`idem`,s:Z.TD_CENTER},{c:7,v:i?p(o):`idem`,s:Z.TD_CENTER},{c:8,v:p(t.tanggal_berangkat),s:Z.TD_CENTER},{c:9,v:p(t.tanggal_kembali),s:Z.TD_CENTER},{c:10,v:`${t.durasi_hari||`-`} Hari`,s:Z.TD_CENTER},{c:11,v:``,s:Z.TD_CENTER}])}),h.addRow(16,[]),h.addRow(15,[{c:9,c2:11,v:`Jakarta, ${a}`,s:Z.CENTER}]),h.addRow(15,[{c:9,c2:11,v:`Mengetahui/Menyetujui:`,s:Z.CENTER}]),h.addRow(15,[{c:9,c2:11,v:`Pejabat Pembuat Komitmen`,s:Z.CENTER}]),h.addRow(40,[]),h.addRow(15,[{c:9,c2:11,v:String(u).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE}]),h.addRow(15,[{c:9,c2:11,v:`NIP. ${d}`,s:Z.CENTER}]),h}function De(e){let{suratTugas:t,pegawaiList:n=[],tanggalBerangkat:r=`-`,tanggalKembali:i=`-`,tujuanPerjalanan:a=`-`,ppkNama:o=`-`,ppkNip:s=`-`}=e,c=n.length>0?n:[null],l=t.is_multi_trip&&Array.isArray(t.rute_perjalanan)&&t.rute_perjalanan.length>0?t.rute_perjalanan:null,u=t.tempat_berangkat||`-`,f=l&&l[0]?.tujuan||a,p=l&&l[0]?.tanggal_berangkat?d(l[0].tanggal_berangkat):r,m=Q(`4. Visum Rampungan`,[6,44,44],{landscape:!1});return c.forEach((e,t)=>{t>0&&m.addPageBreak();let n=m.addRow(76,[{c:1,c2:3,v:``,s:Z.CENTER}])-1;m.addLogo({col:1,colOffPx:220,row:n,rowOffPx:4,heightPx:88}),m.addRow(18,[{c:1,c2:3,v:`- 2 -`,s:Z.SUBTITLE}]),m.addRow(102,[{c:1,c2:2,v:e?.nama||``,s:Z.TD_CENTER_BOLD},{c:3,v:`I. Berangkat dari : ${u}\nKe                   : ${f}\nPada tanggal    : ${p}\n\n         Pejabat Pembuat Komitmen\n\n\n         ${o}\n         NIP. ${s}`,s:Z.TD}]),[`II`,`III`,`IV`,`V`].forEach((e,t)=>{let n=l?l[t]:t===0?{tujuan:a,tanggal_berangkat:null,tanggal_kembali:null}:null,o=l?l[t+1]:null,s=n?n.tujuan||a:`____________________`,c=n?l?d(n.tanggal_berangkat):r:`______________`,f=n?n.tujuan||a:`______________`,p=n?o&&o.tujuan||u:`_____________________`,h=n?l?d(o?.tanggal_berangkat||n.tanggal_kembali):i:`______________`;m.addRow(92,[{c:1,v:e,s:Z.TD_CENTER_BOLD},{c:2,v:`Tiba di          : ${s}\nPada tanggal : ${c}\nKepala          : ____________________\n\n\n       (                      )\n       NIP. ____________________`,s:Z.TD},{c:3,v:`Berangkat dari : ${f}\nKe                   : ${p}\nPada tanggal   : ${h}\nKepala             : ____________________\n\n       (                      )\n       NIP. ____________________`,s:Z.TD}])}),m.addRow(102,[{c:1,v:`VI`,s:Z.TD_CENTER_BOLD},{c:2,v:`Tiba di          : ${u}\nPada tanggal : ${i}\n\n         Pejabat Pembuat Komitmen\n\n\n         ${o}\n         NIP. ${s}`,s:Z.TD},{c:3,v:`Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.\n\n         Pejabat Pembuat Komitmen\n\n\n         ${o}\n         NIP. ${s}`,s:Z.TD}]),m.addRow(22,[{c:1,v:`VII`,s:Z.TD_CENTER_BOLD},{c:2,c2:3,v:`Catatan Lain-lain:`,s:Z.TD}]),m.addRow(46,[{c:1,v:`VIII`,s:Z.TD_CENTER_BOLD},{c:2,c2:3,v:`PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.`,s:Z.TD}])}),m}function Oe(e,t=null){let{suratTugas:n,pegawaiList:r=[],nomorSPD:i=`-`,ppkNama:a=`-`,ppkNip:o=`-`,bendaharaNama:s=null,bendaharaNip:c=null}=e,l=Array.isArray(t)&&t.length>0?r.filter(e=>t.includes(String(e.id))):r,u=l.length>0?l:r,d=n.tanggal_rpd||n.tanggal_surat||n.tanggal_berangkat,f=Q(`5. RPD`,[5.5,42,30,4.2,14],{landscape:!1});return u.forEach((e,t)=>{t>0&&f.addPageBreak();let n=Array.isArray(e.rpd_items)?e.rpd_items:[],r=n.length>0?n.reduce((e,t)=>e+(Number(t.jumlah)||b(t)),0):Number(e.rpd_total)||0,l=e.rpd_telah_dibayar!==null&&e.rpd_telah_dibayar!==void 0?Number(e.rpd_telah_dibayar):r,u=r-l,p=f.addRow(74,[{c:1,c2:2,v:``,s:Z.BODY},{c:3,c2:5,v:`LAMPIRAN II
PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA
NOMOR 113/PMK.05/2012
TENTANG
PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,
PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP`,s:Z.BODY_TINY_RIGHT_BLOCK}])-1;f.addLogo({col:1,colOffPx:195,row:p,rowOffPx:4,heightPx:84}),f.addRow(22,[{c:1,c2:5,v:`RINCIAN BIAYA PERJALANAN DINAS`,s:Z.TITLE}]),f.addRow(16,[{c:2,c2:5,s:Z.BODY_SM,rich:[{t:`Lampiran SPD Nomor    : `,sz:8.5},{t:i||`[Belum diisi TU]`,b:!0,sz:8.5}]}]),f.addRow(18,[{c:2,c2:5,v:`Tanggal                        : ${_e(d)}`,s:Z.BODY_SM}]),f.addRow(24,[{c:1,v:`No.`,s:Z.TH_WHITE},{c:2,v:`Uraian/Keterangan`,s:Z.TH_WHITE},{c:3,v:`Perincian Biaya`,s:Z.TH_WHITE},{c:4,c2:5,v:`Jumlah`,s:Z.TH_WHITE}]),n.length===0?f.addRow(24,[{c:1,c2:5,v:`Belum ada rincian komponen biaya untuk pegawai ini.`,s:Z.TD_CENTER}]):n.forEach((e,t)=>{let n=Number(e.jumlah)||b(e);f.addRow(21,[{c:1,v:t+1,num:!0,s:Z.TD_SIDE_CENTER},{c:2,v:e.uraian||e.jenis||`-`,s:Z.TD_SIDE},{c:3,v:be(e),s:Z.TD_SIDE},{c:4,v:`Rp`,s:Z.TD_SIDE_RP},{c:5,v:n,num:!0,s:Z.TD_SIDE_NUM}])}),f.addRow(16,[{c:1,v:``,s:Z.TD_SIDE},{c:2,v:``,s:Z.TD_SIDE},{c:3,v:``,s:Z.TD_SIDE},{c:4,v:``,s:Z.TD_SIDE_RP},{c:5,v:``,s:Z.TD_SIDE_NUM}]),f.addRow(22,[{c:1,c2:3,v:`Jumlah`,s:Z.TD_RIGHT_BOLD},{c:4,v:`Rp`,s:Z.TD_SUM_RP},{c:5,v:r,num:!0,s:Z.TD_SUM_NUM}]),f.addRow(22,[{c:1,c2:5,rich:[{t:`Terbilang : `,b:!0},{t:y(r),i:!0}],s:Z.TD_CENTER}]),f.addRow(12,[]),f.addRow(15,[{c:3,c2:5,v:`Jakarta,                     ${ve(d)}`,s:Z.BODY_SM}]),f.addRow(15,[{c:2,v:`Telah dibayar sejumlah`,s:Z.BODY_SM},{c:3,c2:5,v:`Telah menerima jumlah uang sebesar`,s:Z.BODY_SM}]),f.addRow(18,[{c:2,v:`Rp${v(l)}`,s:Z.BODY_BOLD},{c:3,c2:5,v:`Rp${v(r)}`,s:Z.BODY_BOLD}]),f.addRow(18,[{c:1,c2:2,v:`Bendahara Pengeluaran`,s:Z.CENTER},{c:3,c2:5,v:`Yang Menerima`,s:Z.CENTER}]),f.addRow(40,[]),f.addRow(15,[{c:1,c2:2,v:s||`........................................`,s:Z.CENTER_BOLD_UNDERLINE},{c:3,c2:5,v:e.nama||`-`,s:Z.CENTER_BOLD_UNDERLINE}]),f.addRow(18,[{c:1,c2:2,v:`NIP. ${c||`-`}`,s:Z.CENTER},{c:3,c2:5,v:`NIP. ${e.nip||`-`}`,s:Z.CENTER}]),f.addRow(12,[]),f.addRow(24,[{c:1,c2:5,v:`PERHITUNGAN SPD RAMPUNG`,s:Z.TOP_THICK_CENTER_BOLD}]),f.addRow(16,[{c:1,c2:3,s:Z.BODY_SM,rich:[{t:`Ditetapkan sejumlah      :   Rp.   `,sz:8.5},{t:v(r),b:!0,sz:8.5}]}]),f.addRow(16,[{c:1,c2:3,s:Z.BODY_SM,rich:[{t:`Yang telah dibayar       :   Rp.   `,sz:8.5},{t:v(l),b:!0,sz:8.5}]}]),f.addRow(18,[{c:1,c2:3,s:Z.BODY_SM,rich:[{t:`Sisa kurang/lebih          :   Rp.   `,sz:8.5},{t:v(u),b:!0,sz:8.5}]}]),f.addRow(16,[{c:3,c2:5,v:`Pejabat Pembuat Komitmen`,s:Z.CENTER}]),f.addRow(40,[]),f.addRow(15,[{c:3,c2:5,v:String(a||`-`).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE}]),f.addRow(15,[{c:3,c2:5,v:`NIP. ${o||`-`}`,s:Z.CENTER}])}),f}function ke(e){let{suratTugas:t,pegawaiList:n=[],tujuanPerjalanan:r=`-`,ppkNama:i=`-`,ppkNip:a=`-`,bendaharaNama:o=null,bendaharaNip:s=null}=e,c=t.tanggal_rpd||t.tanggal_surat||t.tanggal_berangkat,l=n.map(e=>{let t=(Array.isArray(e.rpd_items)&&e.rpd_items.length>0?e.rpd_items:[{jenis:`-`,jumlah_satuan:``,besaran:0,jumlah:0,persentase:100}]).map(e=>{let t=Number(e.jumlah)||b(e),n=e.mata_uang===`USD`?Math.round((Number(e.besaran)||0)*(Number(e.kurs)||1)):Number(e.besaran)||0;return{...e,besaran_idr:n,jumlah_idr:t}});return{peg:e,items:t,total:t.reduce((e,t)=>e+t.jumlah_idr,0)}}),u=l.reduce((e,t)=>e+t.total,0),d=Q(`6. Daftar Nominatif`,[5,28,19,5.5,14,14,9,15,21],{landscape:!0});return d.addRow(28,[{c:1,c2:2,v:`Pusat Pendidikan dan Pelatihan
Kementerian Luar Negeri`,s:Z.CENTER}]),d.addRow(8,[]),d.addRow(20,[{c:1,c2:9,v:`DAFTAR NOMINATIF BIAYA PERJALANAN DINAS`,s:Z.TITLE}]),d.addRow(22,[{c:1,c2:9,v:`Dalam rangka ${t.perihal_nota||`-`}, di ${r||`-`} pada tanggal ${ye(t.tanggal_berangkat,t.tanggal_kembali)}`,s:Z.SUBTITLE}]),d.addRow(8,[]),d.addRow(20,[{c:1,r2:1,v:`No.`,s:Z.TH_GRAY},{c:2,r2:1,v:`Nama/NIP/Jabatan/Golongan`,s:Z.TH_GRAY},{c:3,c2:8,v:`Penerimaan`,s:Z.TH_GRAY},{c:9,r2:1,v:`Data Rekening`,s:Z.TH_GRAY}]),d.addRow(20,[{c:3,v:`Jenis`,s:Z.TH_GRAY},{c:4,v:`hr`,s:Z.TH_GRAY},{c:5,v:`Besaran`,s:Z.TH_GRAY},{c:6,v:`Jumlah`,s:Z.TH_GRAY},{c:7,v:`Persentase`,s:Z.TH_GRAY},{c:8,v:`Total`,s:Z.TH_GRAY}]),l.forEach(({peg:e,items:t,total:n},r)=>{t.forEach((i,a)=>{let o=[];a===0&&o.push({c:1,r2:t.length-1,v:r+1,num:!0,s:Z.TD_CENTER},{c:2,r2:t.length-1,v:`${e.nama}\nNIP. ${e.nip||`-`}\n${e.jabatan||`-`}\n${g(e.pangkat,e.golongan)}`,s:Z.TD}),o.push({c:3,v:i.jenis||i.uraian||`-`,s:Z.TD},{c:4,v:i.jumlah_satuan?Number(i.jumlah_satuan):``,num:!!i.jumlah_satuan,s:Z.TD_CENTER},{c:5,v:i.besaran_idr>0?i.besaran_idr:``,num:i.besaran_idr>0,s:Z.TD_RP_MONEY},{c:6,v:i.jumlah_idr>0?i.jumlah_idr:``,num:i.jumlah_idr>0,s:Z.TD_RP_MONEY},{c:7,v:i.jumlah_idr>0?`${i.persentase??100}%`:``,s:Z.TD_CENTER}),a===0&&o.push({c:8,r2:t.length-1,v:n,num:!0,s:Z.TD_RP_MONEY_BOLD},{c:9,r2:t.length-1,v:`${e.nama_rekening||e.nama}\n${e.no_rekening||`-`}\n${String(e.kode_bank||`-`).toUpperCase()}`,s:Z.TD_CENTER}),d.addRow(a===0&&t.length===1?52:22,o)})}),d.addRow(22,[{c:1,c2:7,v:`TOTAL`,s:Z.TH_GRAY},{c:8,v:u,num:!0,s:Z.TH_GRAY_MONEY},{c:9,v:``,s:Z.TH_GRAY}]),d.addRow(18,[]),d.addRow(15,[{c:1,c2:3,v:`Mengetahui/Menyetujui,`,s:Z.CENTER},{c:7,c2:9,v:`Jakarta, ${ve(c)}`,s:Z.CENTER}]),d.addRow(15,[{c:1,c2:3,v:`Pejabat Pembuat Komitmen`,s:Z.CENTER},{c:7,c2:9,v:`Yang membayarkan,`,s:Z.CENTER}]),d.addRow(15,[{c:7,c2:9,v:`Bendahara Pengeluaran`,s:Z.CENTER}]),d.addRow(38,[]),d.addRow(15,[{c:1,c2:3,v:String(i||`-`).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE},{c:7,c2:9,v:String(o||`........................................`).toUpperCase(),s:Z.CENTER_BOLD_UNDERLINE}]),d.addRow(15,[{c:1,c2:3,v:`NIP. ${a||`-`}`,s:Z.CENTER},{c:7,c2:9,v:`NIP. ${s||`-`}`,s:Z.CENTER}]),d}function Ae(e,t){let n=[],r=[`<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>`,`<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>`],i=[`<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`],a=[],o=0,s=!1;return e.forEach((e,c)=>{let l=c+1,u=!!(t&&e.drawings.length>0);u&&(s=!0,o+=1),a.push(`<sheet name="${he(e.name)}" sheetId="${l}" r:id="rId${l}"/>`),i.push(`<Relationship Id="rId${l}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${l}.xml"/>`),r.push(`<Override PartName="/xl/worksheets/sheet${l}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`),n.push({name:`xl/worksheets/sheet${l}.xml`,data:e.toXml({isFirst:c===0,hasDrawing:u})}),u&&(r.push(`<Override PartName="/xl/drawings/drawing${o}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`),n.push({name:`xl/worksheets/_rels/sheet${l}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${o}.xml"/>
</Relationships>`}),n.push({name:`xl/drawings/drawing${o}.xml`,data:Ce(e.drawings,t)}),n.push({name:`xl/drawings/_rels/drawing${o}.xml.rels`,data:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</Relationships>`},{name:`xl/styles.xml`,data:Se()}),A(n)}function je(e,t){let n=new Blob([e],{type:`application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=t,document.body.appendChild(i),i.click(),i.remove(),window.setTimeout(()=>URL.revokeObjectURL(r),1500)}async function Me({activeDocument:e,commonProps:t,visibleRpdPegawaiIds:n=null}){let r=e===`st`||e===`spd`||e===`visum`||e===`rpd`?await xe():null,i={st:()=>we(t),spd:()=>Te(t),lampiran:()=>Ee(t),visum:()=>De(t),rpd:()=>Oe(t,n),nominatif:()=>ke(t)};je(Ae([(i[e]||i.st)()],r),`surat-tugas-${e}-${String(t.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.xlsx`)}async function Ne({commonProps:e}){let t=await xe();je(Ae([we(e),Te(e),Ee(e),De(e),Oe(e,null),ke(e)],t),`paket-lengkap-surat-tugas-${String(e.nomorST||`surat-tugas`).replace(/[<>:"/\\|?*\u0000-\u001F]/g,`-`)}.xlsx`)}var $=r();function Pe({suratTugas:e,kapus:r={},ppk:i={},bendahara:u={},activeTemplates:f={}}){let p=(()=>{if(typeof window>`u`)return`st`;let e=new URLSearchParams(window.location.search).get(`doc`);return[`st`,`spd`,`lampiran`,`visum`,`rpd`,`nominatif`].includes(e)?e:`st`})(),[m,h]=(0,D.useState)(p),g=Array.isArray(e.pegawai_list)?e.pegawai_list:[],v=[e.tempat_tujuan,e.kategori_perjalanan===`LUAR_NEGERI`?e.negara_tujuan:null].filter(Boolean).join(`, `)||`-`,y=e.draft_data?.tu||{},b=e.nomor_st||y.nomor_st||`-`,O=e.nomor_spd||y.nomor_spd||`-`,k=e.tanggal_surat||y.tanggal_surat,A=d(k),j=d(e.tanggal_berangkat),M=d(e.tanggal_kembali),N=i?.nama||e.ppk_nama_snapshot||`-`,ee=i?.nip||e.ppk_nip_snapshot||`-`,P=k?.slice(0,4)||e.tanggal_berangkat?.slice(0,4)||`-`,F=[{id:`st`,label:`1. Surat Tugas (ST)`},{id:`spd`,label:`2. SPD Lembar 1`},{id:`lampiran`,label:`3. Lampiran Matriks SPD`},{id:`visum`,label:`4. Lembar Visum Rampungan`},{id:`rpd`,label:`5. RPD (Rincian Biaya)`},{id:`nominatif`,label:`6. Daftar Nominatif`}],I={suratTugas:e,pegawaiList:g,nomorST:b,nomorSPD:O,tanggalSurat:A,tanggalSuratRaw:k,tanggalBerangkat:j,tanggalKembali:M,tujuanPerjalanan:v,tahunAnggaran:P,ppkNama:N,ppkNip:ee,kapusNama:r?.nama,kapusNip:r?.nip,bendaharaNama:u?.nama||e.bendahara_nama_snapshot||null,bendaharaNip:u?.nip||e.bendahara_nip_snapshot||null},L=f?.[{st:`surat_tugas`,spd:`spd`,lampiran:`lampiran_spd`,visum:`visum`,rpd:`rpd`,nominatif:`nominatif`}[m]]||null,R=L?.orientasi?L.orientasi===`landscape`:m===`lampiran`||m===`nominatif`,[z,te]=(0,D.useState)(!1),[B,V]=(0,D.useState)(!1),[H,U]=(0,D.useState)(!1),[W,G]=(0,D.useState)(!1),[K,ne]=(0,D.useState)(!1);(0,D.useEffect)(()=>{if(!K)return;let e=()=>ne(!1);window.addEventListener(`afterprint`,e);let t=window.setTimeout(()=>{window.print()},150);return()=>{window.clearTimeout(t),window.removeEventListener(`afterprint`,e)}},[K]);let q=()=>m===`rpd`?Array.from(document.querySelectorAll(`.print-sheet-rpd[data-pegawai-id]`)).map(e=>e.getAttribute(`data-pegawai-id`)).filter(Boolean):null;return(0,$.jsxs)(`div`,{className:`print-document-flow min-h-screen bg-slate-200 font-sans text-black`,children:[(0,$.jsx)(n,{title:`Pratinjau ST & SPD - ${b}`}),(0,$.jsx)(`style`,{children:`
        ${_}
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
            size: ${R?`A4 landscape`:`A4 portrait`};
            margin: ${m===`nominatif`?`10mm`:m===`rpd`?`12mm 14mm`:`0`};
          }
          @page surat-tugas { size: ${R?`A4 landscape`:`A4 portrait`}; margin: 0; }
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
      `}),(0,$.jsx)(`div`,{className:`no-print bg-[#0F2C59] text-white px-4 py-3 shadow-lg border-b-4 border-amber-500 sticky top-0 z-50`,children:(0,$.jsxs)(`div`,{className:`max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3`,children:[(0,$.jsxs)(t,{href:`/surat-tugas/${e.id}`,className:`inline-flex items-center space-x-1.5 text-xs font-bold text-amber-400 hover:text-white transition`,children:[(0,$.jsx)(a,{className:`w-4 h-4`}),(0,$.jsx)(`span`,{children:`Kembali ke Ruang Kerja`})]}),(0,$.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,$.jsxs)(`div`,{className:`flex items-center gap-1.5 rounded-xl bg-white/10 px-2.5 py-1.5 border border-white/15`,children:[(0,$.jsx)(`span`,{className:`text-[10px] font-bold uppercase tracking-wider text-slate-200 pr-1`,children:`Dokumen Ini:`}),(0,$.jsxs)(`button`,{type:`button`,onClick:()=>window.print(),className:`bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow transition flex items-center gap-1.5`,title:`Buka tampilan cetak (Print) untuk dokumen aktif`,children:[(0,$.jsx)(l,{className:`w-3.5 h-3.5`}),(0,$.jsx)(`span`,{children:`Print`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!z){te(!0);try{await fe({activeDocument:m,isLandscapeDoc:R,activeCustomTemplate:L,commonProps:I,visibleRpdPegawaiIds:q()})}catch{window.alert(`Gagal menyiapkan file Word. Silakan coba lagi.`)}finally{te(!1)}}},disabled:z,className:`flex items-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-sky-400 disabled:opacity-60`,title:`Unduh dokumen aktif sebagai file Word`,children:[(0,$.jsx)(s,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:z?`Word...`:`Word`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!H){U(!0);try{await Me({activeDocument:m,commonProps:I,visibleRpdPegawaiIds:q()})}catch{window.alert(`Gagal menyiapkan file Excel. Silakan coba lagi.`)}finally{U(!1)}}},disabled:H,className:`flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-emerald-400 disabled:opacity-60`,title:`Unduh dokumen aktif sebagai file Excel`,children:[(0,$.jsx)(o,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:H?`Excel...`:`Excel`})]})]}),(0,$.jsxs)(`div`,{className:`flex items-center gap-1.5 rounded-xl bg-amber-500/15 px-2.5 py-1.5 border border-amber-400/40`,children:[(0,$.jsxs)(`span`,{className:`inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-300 pr-1`,children:[(0,$.jsx)(c,{className:`w-3 h-3`}),`Semua Surat:`]}),(0,$.jsxs)(`button`,{type:`button`,onClick:()=>{ne(!0)},className:`bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-3 py-1.5 rounded-lg shadow transition flex items-center gap-1.5`,title:`Buka tampilan cetak (Print) untuk keseluruhan 6 dokumen sekaligus`,children:[(0,$.jsx)(l,{className:`w-3.5 h-3.5`}),(0,$.jsx)(`span`,{children:`Print`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!B){V(!0);try{await pe({activeTemplates:f,commonProps:I})}catch{window.alert(`Gagal menyiapkan paket Word lengkap. Silakan coba lagi.`)}finally{V(!1)}}},disabled:B,className:`flex items-center gap-1.5 rounded-lg bg-sky-600 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-sky-500 disabled:opacity-60`,title:`Unduh keseluruhan 6 dokumen dalam satu file Word`,children:[(0,$.jsx)(s,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:B?`Word...`:`Word`})]}),(0,$.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!W){G(!0);try{await Ne({commonProps:I})}catch{window.alert(`Gagal menyiapkan paket Excel lengkap. Silakan coba lagi.`)}finally{G(!1)}}},disabled:W,className:`flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white shadow transition hover:bg-emerald-500 disabled:opacity-60`,title:`Unduh keseluruhan 6 dokumen sebagai workbook Excel (6 sheets)`,children:[(0,$.jsx)(o,{className:`h-3.5 w-3.5`}),(0,$.jsx)(`span`,{children:W?`Excel...`:`Excel`})]})]})]})]})}),(0,$.jsx)(`div`,{className:`no-print mx-auto mb-4 flex w-full max-w-5xl gap-2 overflow-x-auto border-b border-slate-300 px-4`,children:F.map(e=>(0,$.jsx)(`button`,{type:`button`,role:`tab`,"aria-selected":m===e.id,onClick:()=>h(e.id),className:`shrink-0 border-b-2 px-4 py-2 text-xs font-bold transition ${m===e.id?`border-[#0F2C59] bg-[#0F2C59] text-white`:`border-transparent bg-slate-200 text-slate-700 hover:bg-slate-300`}`,children:e.label},e.id))}),(0,$.jsx)(T,{...I,customTemplate:f?.surat_tugas||null,isActive:K||m===`st`}),(0,$.jsx)(w,{...I,customTemplate:f?.spd||null,isActive:K||m===`spd`}),(0,$.jsx)(S,{...I,customTemplate:f?.lampiran_spd||null,isActive:K||m===`lampiran`}),(0,$.jsx)(E,{...I,customTemplate:f?.visum||null,isActive:K||m===`visum`}),(0,$.jsx)(C,{...I,customTemplate:f?.rpd||null,isActive:K||m===`rpd`,forceShowAll:K}),(0,$.jsx)(x,{...I,customTemplate:f?.nominatif||null,isActive:K||m===`nominatif`})]})}export{Pe as default};