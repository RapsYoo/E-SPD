import { formatDate, formatKegiatanLampiran, formatPangkatGolongan, formatPangkatGolonganSpd, formatPerihalTujuan, formatShortDate, spellNumber } from '@/Pages/SuratTugas/Partials/printHelpers';
import { calcRpdItemTotal, formatRupiah, terbilangRupiah } from '@/Utils/terbilang';
import { buildZip } from '@/Utils/zipBuilder';

const LOGO_URL = '/images/kemlu-logo-surat.png?v=3';
const MM_TO_TWIPS = 56.6929;
const MM_TO_EMU = 36000;

// 1x1 solid #B40000 PNG for top-right red vertical kop mark
const RED_BAR_PNG = new Uint8Array([
  137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82,
  0, 0, 0, 1, 0, 0, 0, 1, 8, 2, 0, 0, 0, 144, 119, 83,
  222, 0, 0, 0, 12, 73, 68, 65, 84, 120, 156, 99, 216, 194, 192, 0,
  0, 2, 32, 0, 181, 243, 41, 56, 109, 0, 0, 0, 0, 73, 69, 78,
  68, 174, 66, 96, 130,
]);

let drawingDocPrId = 1;

function nextDocPrId() {
  drawingDocPrId += 1;
  return drawingDocPrId;
}

function xmlEsc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function mm(val) {
  return Math.round(val * MM_TO_TWIPS);
}

function formatLongDate(value) {
  if (!value) return '-';
  const raw = typeof value === 'string' && value.includes('T') ? value.slice(0, 10) : value;
  const date = new Date(`${raw}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatMonthYear(value) {
  if (!value) {
    return new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  }
  const raw = typeof value === 'string' && value.includes('T') ? value.slice(0, 10) : value;
  const date = new Date(`${raw}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? String(value)
    : date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

function formatRangeTanggal(start, end) {
  if (!start && !end) return '-';
  const parse = (val) => {
    if (!val) return null;
    const raw = typeof val === 'string' && val.includes('T') ? val.slice(0, 10) : val;
    const d = new Date(`${raw}T00:00:00`);
    return Number.isNaN(d.getTime()) ? null : d;
  };
  const d1 = parse(start);
  const d2 = parse(end);
  if (d1 && d2) {
    const sameMonth = d1.getMonth() === d2.getMonth() && d1.getFullYear() === d2.getFullYear();
    if (sameMonth) {
      const monthYear = d2.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
      if (d1.getDate() === d2.getDate()) return `${d1.getDate()} ${monthYear}`;
      return `${d1.getDate()} - ${d2.getDate()} ${monthYear}`;
    }
    return `${d1.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })} - ${d2.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`;
  }
  const single = d1 || d2;
  return single ? single.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }) : '-';
}

function formatPerincian(item) {
  const qty = Number(item.jumlah_satuan) || 0;
  const satuan = item.satuan || 'Hari';
  const pct = Number(item.persentase ?? 100);
  const besaran = Number(item.besaran) || 0;
  if (item.mata_uang === 'USD') {
    const kurs = Number(item.kurs) || 0;
    return `${qty} ${satuan}  x  ${pct}%  x  $ ${formatRupiah(besaran)}  x  Kurs ${formatRupiah(kurs)}`;
  }
  return `${qty} ${satuan}  x  ${pct}%  x  Rp ${formatRupiah(besaran)}`;
}

async function fetchLogoBytes() {
  try {
    const absoluteUrl = new URL(LOGO_URL, window.location.href).href;
    const res = await fetch(absoluteUrl, { credentials: 'same-origin' });
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    const bytes = new Uint8Array(buf);
    const blob = new Blob([bytes], { type: 'image/png' });
    const url = URL.createObjectURL(blob);
    const dims = await new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve({ width: img.naturalWidth || 300, height: img.naturalHeight || 200 });
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve({ width: 300, height: 200 });
      };
      img.src = url;
    });
    return { bytes, width: dims.width, height: dims.height };
  } catch {
    return null;
  }
}

// ── WordprocessingML Primitives ─────────────────────────────────────────────
function run(text, { b = false, i = false, u = false, sz = 19, color = null } = {}) {
  const rPr = ['<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/>'];
  if (b) rPr.push('<w:b/>');
  if (i) rPr.push('<w:i/>');
  if (u) rPr.push('<w:u w:val="single"/>');
  if (color) rPr.push(`<w:color w:val="${color}"/>`);
  rPr.push(`<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/>`);

  const lines = String(text ?? '').split('\n');
  const content = lines
    .map((line, idx) => `${idx > 0 ? '<w:br/>' : ''}<w:t xml:space="preserve">${xmlEsc(line)}</w:t>`)
    .join('');

  return `<w:r><w:rPr>${rPr.join('')}</w:rPr>${content}</w:r>`;
}

function p(runs, { align = 'left', before = 0, after = 0, line = 360, keepNext = false, borderTop = false, indentLeft = 0 } = {}) {
  const pPr = [];
  if (keepNext) pPr.push('<w:keepNext/>');
  if (borderTop) {
    pPr.push('<w:pBdr><w:top w:val="single" w:sz="12" w:space="4" w:color="000000"/></w:pBdr>');
  }
  pPr.push(`<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>`);
  if (indentLeft > 0) pPr.push(`<w:ind w:left="${indentLeft}"/>`);
  if (align && align !== 'left') {
    const jc = align === 'justify' ? 'both' : align;
    pPr.push(`<w:jc w:val="${jc}"/>`);
  }
  const inner = Array.isArray(runs) ? runs.join('') : runs;
  return `<w:p><w:pPr>${pPr.join('')}</w:pPr>${inner}</w:p>`;
}

function createParagraphBuilder(defaultLine) {
  return (runs, options = {}) => p(runs, { line: defaultLine, ...options });
}

function pageBreakP() {
  return '<w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr><w:r><w:br w:type="page"/></w:r></w:p>';
}

function inlineLogoRun(logoAsset, heightMm) {
  if (!logoAsset) return '';
  const cy = Math.round(heightMm * MM_TO_EMU);
  const ratio = logoAsset.height > 0 ? logoAsset.width / logoAsset.height : 1.5;
  const cx = Math.round(cy * ratio);
  const id = nextDocPrId();
  return `<w:r><w:drawing>
    <wp:inline distT="0" distB="0" distL="0" distR="0">
      <wp:extent cx="${cx}" cy="${cy}"/>
      <wp:docPr id="${id}" name="Logo Kemlu ${id}"/>
      <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr>
      <a:graphic>
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic>
            <pic:nvPicPr>
              <pic:cNvPr id="${id}" name="logo.png"/>
              <pic:cNvPicPr/>
            </pic:nvPicPr>
            <pic:blipFill>
              <a:blip r:embed="rIdLogo"/>
              <a:stretch><a:fillRect/></a:stretch>
            </pic:blipFill>
            <pic:spPr>
              <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
              <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            </pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:inline>
  </w:drawing></w:r>`;
}

function redMarkAnchorRun({ landscape = false } = {}) {
  const cx = Math.round(3.7 * MM_TO_EMU);
  const cy = Math.round(61 * MM_TO_EMU);
  const pageWidthMm = landscape ? 297 : 210;
  const printableEdgeInset = Math.round(7 * MM_TO_EMU);
  const positionX = Math.round(pageWidthMm * MM_TO_EMU) - cx - printableEdgeInset;
  const id = nextDocPrId();
  return `<w:r><w:drawing>
    <wp:anchor distT="0" distB="0" distL="0" distR="0" simplePos="0" relativeHeight="251658240" behindDoc="1" locked="0" layoutInCell="1" allowOverlap="1">
      <wp:simplePos x="0" y="0"/>
      <wp:positionH relativeFrom="page"><wp:posOffset>${positionX}</wp:posOffset></wp:positionH>
      <wp:positionV relativeFrom="page"><wp:posOffset>${printableEdgeInset}</wp:posOffset></wp:positionV>
      <wp:extent cx="${cx}" cy="${cy}"/>
      <wp:effectExtent l="0" t="0" r="0" b="0"/>
      <wp:wrapNone/>
      <wp:docPr id="${id}" name="Red Kop Mark"/>
      <wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="0"/></wp:cNvGraphicFramePr>
      <a:graphic>
        <a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">
          <pic:pic>
            <pic:nvPicPr>
              <pic:cNvPr id="${id}" name="redbar.png"/>
              <pic:cNvPicPr/>
            </pic:nvPicPr>
            <pic:blipFill>
              <a:blip r:embed="rIdRedBar"/>
              <a:stretch><a:fillRect/></a:stretch>
            </pic:blipFill>
            <pic:spPr>
              <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
              <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
            </pic:spPr>
          </pic:pic>
        </a:graphicData>
      </a:graphic>
    </wp:anchor>
  </w:drawing></w:r>`;
}

function borderSpec(val = 'single', sz = 6, color = '000000') {
  return val === 'none' ? 'w:val="none" w:sz="0" w:space="0" w:color="auto"' : `w:val="${val}" w:sz="${sz}" w:space="0" w:color="${color}"`;
}

function tc(contentXml, { w, span = 1, vMerge = null, fill = null, vAlign = 'top', borders = null, pad = null } = {}) {
  const tcPr = [`<w:tcW w:w="${w}" w:type="dxa"/>`];
  if (span > 1) tcPr.push(`<w:gridSpan w:val="${span}"/>`);
  if (vMerge === 'restart') tcPr.push('<w:vMerge w:val="restart"/>');
  else if (vMerge === 'continue') tcPr.push('<w:vMerge/>');
  if (borders) {
    const bParts = [];
    if (borders.top) bParts.push(`<w:top ${borders.top}/>`);
    if (borders.left) bParts.push(`<w:left ${borders.left}/>`);
    if (borders.bottom) bParts.push(`<w:bottom ${borders.bottom}/>`);
    if (borders.right) bParts.push(`<w:right ${borders.right}/>`);
    tcPr.push(`<w:tcBorders>${bParts.join('')}</w:tcBorders>`);
  }
  if (fill) tcPr.push(`<w:shd w:val="clear" w:color="auto" w:fill="${fill}"/>`);
  if (pad) {
    tcPr.push(
      `<w:tcMar><w:top w:w="${pad.t ?? 50}" w:type="dxa"/><w:left w:w="${pad.l ?? 80}" w:type="dxa"/><w:bottom w:w="${pad.b ?? 50}" w:type="dxa"/><w:right w:w="${pad.r ?? 80}" w:type="dxa"/></w:tcMar>`
    );
  }
  if (vAlign) tcPr.push(`<w:vAlign w:val="${vAlign}"/>`);

  const body = contentXml && contentXml.trim() !== '' ? contentXml : p('', { line: 200 });
  return `<w:tc><w:tcPr>${tcPr.join('')}</w:tcPr>${body}</w:tc>`;
}

function tr(cellsXml, { cantSplit = true, tblHeader = false, minHeight = null } = {}) {
  const trPr = [];
  if (cantSplit) trPr.push('<w:cantSplit/>');
  if (tblHeader) trPr.push('<w:tblHeader/>');
  if (minHeight) trPr.push(`<w:trHeight w:val="${minHeight}" w:hRule="atLeast"/>`);
  return `<w:tr>${trPr.length ? `<w:trPr>${trPr.join('')}</w:trPr>` : ''}${cellsXml.join('')}</w:tr>`;
}

function tbl(colWidths, rowsXml, { bordered = true, pad = { t: 55, l: 85, b: 55, r: 85 }, align = 'center' } = {}) {
  const totalW = colWidths.reduce((s, w) => s + w, 0);
  const b = bordered ? borderSpec('single', 6, '000000') : borderSpec('none');
  const tblBorders = `<w:tblBorders><w:top ${b}/><w:left ${b}/><w:bottom ${b}/><w:right ${b}/><w:insideH ${b}/><w:insideV ${b}/></w:tblBorders>`;
  const tblGrid = colWidths.map((w) => `<w:gridCol w:w="${w}"/>`).join('');
  return `<w:tbl>
    <w:tblPr>
      <w:tblW w:w="${totalW}" w:type="dxa"/>
      <w:jc w:val="${align}"/>
      <w:tblLayout w:type="fixed"/>
      ${tblBorders}
      <w:tblCellMar>
        <w:top w:w="${pad.t}" w:type="dxa"/>
        <w:left w:w="${pad.l}" w:type="dxa"/>
        <w:bottom w:w="${pad.b}" w:type="dxa"/>
        <w:right w:w="${pad.r}" w:type="dxa"/>
      </w:tblCellMar>
    </w:tblPr>
    <w:tblGrid>${tblGrid}</w:tblGrid>
    ${rowsXml.join('')}
  </w:tbl>`;
}

function sectPrXml({ landscape = false, topMm = 14, rightMm = 18, bottomMm = 14, leftMm = 18 } = {}) {
  const pgSz = landscape
    ? '<w:pgSz w:w="16838" w:h="11906" w:orient="landscape"/>'
    : '<w:pgSz w:w="11906" w:h="16838"/>';
  return `<w:sectPr>
    ${pgSz}
    <w:pgMar w:top="${mm(topMm)}" w:right="${mm(rightMm)}" w:bottom="${mm(bottomMm)}" w:left="${mm(leftMm)}" w:header="200" w:footer="200" w:gutter="0"/>
  </w:sectPr>`;
}

// ── 6 Native WordprocessingML Document Builders ─────────────────────────────
function buildSuratTugasDocx(props, logoAsset, options = {}) {
  const {
    suratTugas,
    pegawaiList = [],
    nomorST = '-',
    tanggalSurat = '-',
    tanggalBerangkat = '-',
    tanggalKembali = '-',
    tahunAnggaran = '-',
    kapusNama = null,
    kapusNip = null,
  } = props;

  const jenisSumber = suratTugas.sumber_asal === 'INTERNAL' ? 'Nota Dinas' : 'Undangan';
  const rentangTanggal =
    tanggalKembali !== '-' && tanggalKembali !== tanggalBerangkat
      ? `${tanggalBerangkat} s.d. ${tanggalKembali}`
      : tanggalBerangkat;
  const perihalAtas = suratTugas.perihal_nota || '-';
  const perihalBawah = formatPerihalTujuan(suratTugas);

  // Printable width: 210 - 36 = 174mm = 9864 twips
  const cols = [790, 3550, 2762, 2762];
  const headerRow = tr(
    [
      tc(p(run('No', { b: true, sz: 18 }), { align: 'center' }), { w: cols[0], fill: 'CCEBF7', vAlign: 'center' }),
      tc(p(run('Nama/NIP', { b: true, sz: 18 }), { align: 'center' }), { w: cols[1], fill: 'CCEBF7', vAlign: 'center' }),
      tc(p(run('Pangkat/Golongan', { b: true, sz: 18 }), { align: 'center' }), { w: cols[2], fill: 'CCEBF7', vAlign: 'center' }),
      tc(p(run('Jabatan', { b: true, sz: 18 }), { align: 'center' }), { w: cols[3], fill: 'CCEBF7', vAlign: 'center' }),
    ],
    { tblHeader: true }
  );

  const dataRows =
    pegawaiList.length > 0
      ? pegawaiList.map((peg, idx) =>
          tr([
            tc(p(run(String(idx + 1), { sz: 18 }), { align: 'center' }), { w: cols[0] }),
            tc(p(run(`${peg.nama || '-'}\nNIP. ${peg.nip || '-'}`, { sz: 18 })), { w: cols[1] }),
            tc(p(run(formatPangkatGolongan(peg.pangkat, peg.golongan), { sz: 18 })), { w: cols[2] }),
            tc(p(run(peg.jabatan || '-', { sz: 18 })), { w: cols[3] }),
          ])
        )
      : [
          tr([
            tc(p(run('Belum ada data personel.', { sz: 18 }), { align: 'center' }), {
              w: cols.reduce((a, b) => a + b, 0),
              span: 4,
            }),
          ]),
        ];

  const sigCols = [5364, 4500];
  const sigTable = tbl(
    sigCols,
    [
      tr([
        tc(p(''), { w: sigCols[0] }),
        tc(
          [
            p(run('Dikeluarkan di Jakarta', { sz: 19 }), { after: 20, line: 330 }),
            p(run(`Pada tanggal ${tanggalSurat}`, { sz: 19 }), { after: 40, line: 330 }),
            p(run('Kepala Pusat Pendidikan dan Pelatihan', { sz: 19 }), { after: 880, line: 330 }),
            p(run(kapusNama || '..............................', { b: true, u: true, sz: 19 }), { after: 20 }),
            p(run(`NIP. ${kapusNip || '..............................'}`, { sz: 18 })),
          ].join(''),
          { w: sigCols[1] }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 20, l: 0, b: 20, r: 0 } }
  );

  const parts = [
    p([redMarkAnchorRun({ landscape: options.landscape === true }), inlineLogoRun(logoAsset, 32)], { align: 'center', after: 100 }),
    p(run('SURAT TUGAS', { b: true, u: true, sz: 24 }), { align: 'center', after: 0, line: 240 }),
    p(run(`Nomor: ${nomorST}`, { b: true, sz: 24 }), { align: 'center', before: 0, after: 180, line: 240 }),
    p(
      [
        run('Dalam rangka ', { sz: 19 }),
        run(perihalAtas, { sz: 19 }),
        run(`, sesuai ${jenisSumber} dari `, { sz: 19 }),
        run(suratTugas.pengirim_nota || '-', { sz: 19 }),
        run(' Nomor ', { sz: 19 }),
        run(suratTugas.nomor_nota || '-', { sz: 19 }),
        run(` tanggal ${formatDate(suratTugas.tanggal_nota)}, dengan ini kami menugaskan:`, { sz: 19 }),
      ],
      { align: 'justify', after: 140, line: 380 }
    ),
    tbl(cols, [headerRow, ...dataRows], { bordered: true, pad: { t: 65, l: 90, b: 65, r: 90 } }),
    p(
      [
        run('untuk menghadiri ', { sz: 19 }),
        run(perihalBawah, { sz: 19 }),
        run(' pada tanggal ', { sz: 19 }),
        run(rentangTanggal, { sz: 19 }),
        run('.', { sz: 19 }),
      ],
      { align: 'justify', before: 140, after: 120, line: 380 }
    ),
    p(
      run(
        `Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran ${tahunAnggaran}.`,
        { sz: 19 }
      ),
      { align: 'justify', after: 120, line: 380 }
    ),
    p(
      run(
        'Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.',
        { sz: 19 }
      ),
      { align: 'justify', after: 120, line: 380 }
    ),
    p(run('Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.', { sz: 19 }), {
      align: 'justify',
      after: 220,
      line: 380,
    }),
    sigTable,
    p(run('Tembusan:', { sz: 18 }), { before: 160, after: 20 }),
    p(run('1.  Administrator AMS/PMS', { sz: 18 }), { indentLeft: 200, after: 15 }),
    p(run('2.  Yang bersangkutan', { sz: 18 }), { indentLeft: 200, after: 15 }),
    p(run('3.  Arsip', { sz: 18 }), { indentLeft: 200 }),
  ];

  return {
    xml: parts.join(''),
    sect: { landscape: false, topMm: 14, rightMm: 18, bottomMm: 14, leftMm: 18 },
  };
}

function buildSpdDocx(props, logoAsset) {
  const p = createParagraphBuilder(240);
  const {
    suratTugas,
    pegawaiList = [],
    nomorST = '-',
    nomorSPD = '-',
    tanggalSurat = '-',
    tanggalBerangkat = '-',
    tanggalKembali = '-',
    tujuanPerjalanan = '-',
    tahunAnggaran = '-',
    ppkNama = '-',
    ppkNip = '-',
  } = props;

  const pegawaiMain = pegawaiList[0] || { nama: '-', nip: '-', pangkat: '-', golongan: '-', jabatan: '-' };
  const multiPegawai = pegawaiList.length > 1;
  const pengikutList = suratTugas.tampilkan_pengikut_spd ? pegawaiList.slice(1) : [];
  const pengikutText =
    pengikutList.length > 0 ? pengikutList.map((x, i) => `${i + 1}. ${x.nama}`).join('\n') : '1.\n2.\n3.\n4.\n5.';
  const tujuanLengkap = `${tujuanPerjalanan}${suratTugas.no_setneg ? ` (Izin Setneg No: ${suratTugas.no_setneg})` : ''}`;

  // Printable width: 210 - 28 = 182mm = 10318 twips
  const kopCols = [2600, 4118, 3600];
  const kopTable = tbl(
    kopCols,
    [
      tr([
        tc(p(''), { w: kopCols[0] }),
        tc(p(inlineLogoRun(logoAsset, 23), { align: 'center' }), { w: kopCols[1], vAlign: 'center' }),
        tc(
          p(
            run(
              'LAMPIRAN I\nPERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA\nNOMOR 113/PMK.05/2012\nTENTANG\nPERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP',
              { sz: 11 }
            ),
            { line: 260 }
          ),
          { w: kopCols[2] }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 0, l: 40, b: 20, r: 0 } }
  );

  const infoCols = [6200, 4118];
  const infoTable = tbl(
    infoCols,
    [
      tr([
        tc(
          p(run('KEMENTERIAN LUAR NEGERI\n(PUSAT PENDIDIKAN DAN PELATIHAN)', { b: true, sz: 16 }), { align: 'left', line: 240 }),
          {
            w: infoCols[0],
            vAlign: 'bottom',
          }
        ),
        tc(
          p(run(`Lembar  : 1\nKode      : -\nNomor   : ${nomorSPD}`, { sz: 16 }), { align: 'left', line: 240 }),
          { w: infoCols[1], vAlign: 'bottom' }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 40, l: 0, b: 40, r: 0 } }
  );

  const cols = [600, 3780, 2810, 2810];
  const span2 = cols[2] + cols[3];
  const spdCell = (txt, opts = {}) => tc(p(run(txt, { sz: 16, b: opts.b }), { align: opts.align || 'left', line: 240 }), opts);
  const spdRow = (cellsXml, options = {}) => tr(cellsXml, { minHeight: 420, ...options });

  const spdRows = [
    spdRow([spdCell('1', { w: cols[0], b: true, align: 'center' }), spdCell('Pejabat Pembuat Komitmen', { w: cols[1] }), spdCell(String(ppkNama).toUpperCase(), { w: span2, span: 2, b: true })]),
    spdRow([spdCell('2', { w: cols[0], b: true, align: 'center', vMerge: 'restart' }), spdCell('Nama/NIP Pegawai yang melaksanakan perjalanan dinas', { w: cols[1], vMerge: 'restart' }), spdCell(multiPegawai ? `${pegawaiMain.nama}, dkk` : pegawaiMain.nama, { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('', { w: cols[1], vMerge: 'continue' }), spdCell(multiPegawai ? 'Terlampir' : `NIP. ${pegawaiMain.nip}`, { w: span2, span: 2 })]),
    spdRow([spdCell('3', { w: cols[0], b: true, align: 'center', vMerge: 'restart' }), spdCell('a. Pangkat dan Golongan', { w: cols[1] }), spdCell(multiPegawai ? 'Terlampir' : formatPangkatGolonganSpd(pegawaiMain.pangkat, pegawaiMain.golongan), { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('b. Jabatan/Instansi', { w: cols[1] }), spdCell(multiPegawai ? 'Terlampir' : `${pegawaiMain.jabatan} / Pusat Pendidikan dan Pelatihan`, { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('c. Tingkat Biaya Perjalanan Dinas', { w: cols[1] }), spdCell(multiPegawai ? 'Terlampir' : `Tingkat ${suratTugas.tingkat_biaya_kode || '-'}`, { w: span2, span: 2 })]),
    spdRow([spdCell('4', { w: cols[0], b: true, align: 'center' }), spdCell('Maksud Perjalanan Dinas', { w: cols[1] }), spdCell(formatPerihalTujuan(suratTugas), { w: span2, span: 2 })]),
    spdRow([spdCell('5', { w: cols[0], b: true, align: 'center' }), spdCell('Alat angkutan yang dipergunakan', { w: cols[1] }), spdCell(suratTugas.jenis_angkutan_nama || '-', { w: span2, span: 2 })]),
    spdRow([spdCell('6', { w: cols[0], b: true, align: 'center', vMerge: 'restart' }), spdCell('a. Tempat berangkat', { w: cols[1] }), spdCell(suratTugas.tempat_berangkat || '-', { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('b. Tempat tujuan', { w: cols[1] }), spdCell(tujuanLengkap, { w: span2, span: 2 })]),
    spdRow([spdCell('7', { w: cols[0], b: true, align: 'center', vMerge: 'restart' }), spdCell('a. Lamanya Perjalanan Dinas', { w: cols[1] }), spdCell(`a. ${suratTugas.durasi_hari || '-'} (${spellNumber(Number(suratTugas.durasi_hari))}) hari`, { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('b. Tanggal Berangkat', { w: cols[1] }), spdCell(`b. ${tanggalBerangkat}`, { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('c. Tanggal harus kembali/tiba di tempat baru *)', { w: cols[1] }), spdCell(`c. ${tanggalKembali}`, { w: span2, span: 2 })]),
    spdRow([spdCell('8', { w: cols[0], b: true, align: 'center', vMerge: 'restart' }), spdCell('Pengikut: Nama', { w: cols[1] }), spdCell('Tanggal Lahir', { w: cols[2], align: 'center' }), spdCell('Keterangan', { w: cols[3], align: 'center' })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell(pengikutText, { w: cols[1] }), spdCell('', { w: cols[2] }), spdCell('', { w: cols[3] })], { minHeight: 640 }),
    spdRow([spdCell('9', { w: cols[0], b: true, align: 'center', vMerge: 'restart' }), spdCell('Pembebanan Anggaran', { w: cols[1] }), spdCell('', { w: span2, span: 2 })]),
    spdRow([spdCell('', { w: cols[0], vMerge: 'continue' }), spdCell('a. Instansi\nb. Akun', { w: cols[1] }), spdCell('a. Pusat Pendidikan dan Pelatihan\nb.', { w: span2, span: 2 })]),
    spdRow([spdCell('10', { w: cols[0], b: true, align: 'center' }), spdCell('Keterangan lain-lain', { w: cols[1] }), spdCell(`Surat Tugas No. ${nomorST} tanggal ${tanggalSurat}`, { w: span2, span: 2 })]),
  ];

  const sigCols = [5800, 4518];
  const sigTable = tbl(
    sigCols,
    [
      tr([
        tc(p(''), { w: sigCols[0] }),
        tc(
          [
            p(run('Dikeluarkan di: Jakarta', { sz: 16 }), { after: 15 }),
            p(run(`Pada Tanggal: ${tanggalSurat}`, { sz: 16 }), { after: 25 }),
            p(run('PEJABAT PEMBUAT KOMITMEN', { b: true, sz: 16 }), { after: 680 }),
            p(run(String(ppkNama).toUpperCase(), { b: true, u: true, sz: 16 }), { after: 15 }),
            p(run(`NIP. ${ppkNip}`, { sz: 16 })),
          ].join(''),
          { w: sigCols[1] }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 40, l: 0, b: 0, r: 0 } }
  );

  return {
    xml: [
      kopTable,
      infoTable,
      p(run('SURAT PERJALANAN DINAS', { b: true, sz: 22 }), { align: 'center', before: 260, after: 450 }),
      tbl(cols, spdRows, { bordered: true, pad: { t: 40, l: 75, b: 40, r: 75 } }),
      p(run('*)coret yang tidak perlu', { i: true, sz: 14, color: '334155' }), { before: 40, after: 100 }),
      sigTable,
    ].join(''),
    sect: { landscape: false, topMm: 10, rightMm: 14, bottomMm: 10, leftMm: 14 },
  };
}

function buildLampiranSpdDocx(props) {
  const p = createParagraphBuilder(330);
  const {
    suratTugas,
    pegawaiList = [],
    nomorST = '-',
    nomorSPD = '-',
    tanggalSurat = '-',
    tanggalSuratRaw = null,
    tanggalBerangkat = '-',
    tanggalKembali = '-',
    tujuanPerjalanan = '-',
    ppkNama = '-',
    ppkNip = '-',
  } = props;

  const rentangTanggal =
    tanggalKembali !== '-' && tanggalKembali !== tanggalBerangkat
      ? `${tanggalBerangkat} s.d ${tanggalKembali}`
      : tanggalBerangkat;

  // Landscape printable width: 297 - 22 = 275mm = 15590 twips
  const hdrCols = [9790, 5800];
  const hdrTable = tbl(
    hdrCols,
    [
      tr([
        tc(p(run('Lampiran SPD', { b: true, sz: 19 }), { before: 120 }), { w: hdrCols[0] }),
        tc(
          p(
            run(
              'LAMPIRAN IV\nPERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2013 TENTANG KETENTUAN\nLEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,\nPEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP',
              { sz: 10 }
            ),
            { line: 300 }
          ),
          { w: hdrCols[1] }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 0, l: 0, b: 40, r: 0 } }
  );

  const metaCols = [3300, 220, 12070];
  const metaPairs = [
    ['Nomor', nomorSPD],
    ['Tanggal', tanggalSurat],
    ['DAFTAR PESERTA KEGIATAN', formatKegiatanLampiran(suratTugas, tujuanPerjalanan, tanggalBerangkat, tanggalKembali)],
    ['TANGGAL PENYELENGGARAAN', rentangTanggal],
    ['KOTA TEMPAT PENYELENGGARAAN', tujuanPerjalanan],
    ['SATUAN KERJA', 'Pusat Pendidikan dan Pelatihan'],
    ['KEMENTERIAN NEGARA/LEMBAGA', 'Kementerian Luar Negeri'],
  ];
  const metaTable = tbl(
    metaCols,
    metaPairs.map(([k, v]) =>
      tr([
        tc(p(run(k, { sz: 15 })), { w: metaCols[0] }),
        tc(p(run(':', { sz: 15 })), { w: metaCols[1] }),
        tc(p(run(v, { sz: 15 })), { w: metaCols[2] }),
      ])
    ),
    { bordered: false, pad: { t: 15, l: 0, b: 15, r: 0 } }
  );

  const cols = [650, 3400, 1400, 1050, 1250, 2200, 1100, 1250, 1250, 1140, 900];
  const thCell = (txt, opts = {}) => tc(p(run(txt, { b: true, sz: 13 }), { align: 'center', line: 300 }), { vAlign: 'center', ...opts });
  const tdCell = (txt, opts = {}) => tc(p(run(txt, { sz: 13 }), { align: opts.align || 'center', line: 300 }), { vAlign: 'center', ...opts });

  const h1 = tr(
    [
      thCell('No', { w: cols[0], vMerge: 'restart' }),
      thCell('Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan', { w: cols[1], vMerge: 'restart' }),
      thCell('Tempat Kedudukan Asal', { w: cols[2], vMerge: 'restart' }),
      thCell('Tingkat Biaya Perjalanan Dinas', { w: cols[3], vMerge: 'restart' }),
      thCell('Alat Angkutan yang digunakan', { w: cols[4], vMerge: 'restart' }),
      thCell('Surat Tugas', { w: cols[5] + cols[6], span: 2 }),
      thCell('Tanggal', { w: cols[7] + cols[8], span: 2 }),
      thCell('Lama dinas (hari)', { w: cols[9], vMerge: 'restart' }),
      thCell('Ket', { w: cols[10], vMerge: 'restart' }),
    ],
    { tblHeader: true }
  );
  const h2 = tr(
    [
      thCell('', { w: cols[0], vMerge: 'continue' }),
      thCell('', { w: cols[1], vMerge: 'continue' }),
      thCell('', { w: cols[2], vMerge: 'continue' }),
      thCell('', { w: cols[3], vMerge: 'continue' }),
      thCell('', { w: cols[4], vMerge: 'continue' }),
      thCell('Nomor', { w: cols[5] }),
      thCell('Tanggal', { w: cols[6] }),
      thCell('Berangkat', { w: cols[7] }),
      thCell('Kembali', { w: cols[8] }),
      thCell('', { w: cols[9], vMerge: 'continue' }),
      thCell('', { w: cols[10], vMerge: 'continue' }),
    ],
    { tblHeader: true }
  );

  const hasPerPegawaiTingkatBiaya = pegawaiList.some((p) => Boolean(p.tingkat_biaya_kode));
  const dataRows = pegawaiList.map((pegawai, index) => {
    const isFirst = index === 0;
    const formattedSt = nomorST.toLowerCase().startsWith('surat tugas')
      ? `${nomorST} tanggal ${tanggalSurat}`
      : `Surat Tugas No. ${nomorST} tanggal ${tanggalSurat}`;
    const pangkatGol =
      formatPangkatGolongan(pegawai.pangkat, pegawai.golongan);
    const tingkatBiayaDisplay = hasPerPegawaiTingkatBiaya
      ? (pegawai.tingkat_biaya_kode || suratTugas.tingkat_biaya_kode || '-')
      : (isFirst ? suratTugas.tingkat_biaya_kode || '-' : 'idem');
    return tr([
      tdCell(String(index + 1), { w: cols[0] }),
      tdCell(`${pegawai.nama || '-'}\nNIP. ${pegawai.nip || '-'}\n${pegawai.jabatan || '-'}\n${pangkatGol}`, { w: cols[1], align: 'left' }),
      tdCell(isFirst ? suratTugas.tempat_berangkat || '-' : 'idem', { w: cols[2] }),
      tdCell(tingkatBiayaDisplay, { w: cols[3] }),
      tdCell(isFirst ? suratTugas.jenis_angkutan_nama || '-' : 'idem', { w: cols[4] }),
      tdCell(isFirst ? formattedSt : 'idem', { w: cols[5] }),
      tdCell(isFirst ? formatShortDate(tanggalSuratRaw) : 'idem', { w: cols[6] }),
      tdCell(formatShortDate(suratTugas.tanggal_berangkat), { w: cols[7] }),
      tdCell(formatShortDate(suratTugas.tanggal_kembali), { w: cols[8] }),
      tdCell(`${suratTugas.durasi_hari || '-'} Hari`, { w: cols[9] }),
      tdCell('', { w: cols[10] }),
    ]);
  });

  const sigCols = [11000, 4590];
  const sigTable = tbl(
    sigCols,
    [
      tr([
        tc(p(''), { w: sigCols[0] }),
        tc(
          [
            p(run(`Jakarta, ${tanggalSurat}`, { sz: 15 }), { align: 'center', after: 15 }),
            p(run('Mengetahui/Menyetujui:', { sz: 15 }), { align: 'center', after: 15 }),
            p(run('Pejabat Pembuat Komitmen', { sz: 15 }), { align: 'center', after: 680 }),
            p(run(String(ppkNama).toUpperCase(), { b: true, u: true, sz: 15 }), { align: 'center', after: 15 }),
            p(run(`NIP. ${ppkNip}`, { sz: 15 }), { align: 'center' }),
          ].join(''),
          { w: sigCols[1] }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 160, l: 0, b: 0, r: 0 } }
  );

  return {
    xml: [
      hdrTable,
      metaTable,
      p('', { after: 80 }),
      tbl(cols, [h1, h2, ...dataRows], { bordered: true, pad: { t: 45, l: 60, b: 45, r: 60 } }),
      sigTable,
    ].join(''),
    sect: { landscape: true, topMm: 10, rightMm: 11, bottomMm: 10, leftMm: 11 },
  };
}

function buildVisumDocx(props, logoAsset) {
  const p = createParagraphBuilder(330);
  const {
    suratTugas,
    pegawaiList = [],
    tanggalBerangkat = '-',
    tanggalKembali = '-',
    tujuanPerjalanan = '-',
    ppkNama = '-',
    ppkNip = '-',
  } = props;

  const participants = pegawaiList.length > 0 ? pegawaiList : [null];
  const multiRoutes =
    suratTugas.is_multi_trip && Array.isArray(suratTugas.rute_perjalanan) && suratTugas.rute_perjalanan.length > 0
      ? suratTugas.rute_perjalanan
      : null;
  const asalKota = suratTugas.tempat_berangkat || '-';
  const firstDestination = multiRoutes ? multiRoutes[0]?.tujuan || tujuanPerjalanan : tujuanPerjalanan;
  const firstDepartDate =
    multiRoutes && multiRoutes[0]?.tanggal_berangkat ? formatDate(multiRoutes[0].tanggal_berangkat) : tanggalBerangkat;

  const cols = [620, 4849, 4849];
  const blocks = participants.map((pegawai) => {
    const legRows = ['II', 'III', 'IV', 'V'].map((nomor, legIdx) => {
      const leg = multiRoutes
        ? multiRoutes[legIdx]
        : legIdx === 0
          ? { tujuan: tujuanPerjalanan, tanggal_berangkat: null, tanggal_kembali: null }
          : null;
      const nextLeg = multiRoutes ? multiRoutes[legIdx + 1] : null;
      const tibaDi = leg ? leg.tujuan || tujuanPerjalanan : '____________________';
      const tglTiba = leg ? (multiRoutes ? formatDate(leg.tanggal_berangkat) : tanggalBerangkat) : '______________';
      const berangkatDari = leg ? leg.tujuan || tujuanPerjalanan : '______________';
      const keTujuan = leg ? (nextLeg ? nextLeg.tujuan || asalKota : asalKota) : '_____________________';
      const tglLanjut = leg
        ? multiRoutes
          ? formatDate(nextLeg?.tanggal_berangkat || leg.tanggal_kembali)
          : tanggalKembali
        : '______________';

      return tr(
        [
          tc(p(run(nomor, { b: true, sz: 15 }), { align: 'center' }), { w: cols[0] }),
          tc(
            [
              p(run(`Tiba di           : ${tibaDi}\nPada tanggal : ${tglTiba}\nKepala          : ____________________`, { sz: 14 }), { line: 330, after: 300 }),
              p(run('(                                    )\nNIP. ____________________', { sz: 14 }), { align: 'center', line: 330 }),
            ].join(''),
            { w: cols[1] }
          ),
          tc(
            [
              p(run(`Berangkat dari : ${berangkatDari}\nKe                   : ${keTujuan}\nPada tanggal   : ${tglLanjut}\nKepala             : ____________________`, { sz: 14 }), { line: 330, after: 200 }),
              p(run('(                                    )\nNIP. ____________________', { sz: 14 }), { align: 'center', line: 330 }),
            ].join(''),
            { w: cols[2] }
          ),
        ],
        { minHeight: 1550 }
      );
    });

    const rows = [
      tr(
        [
          tc(p(run(pegawai?.nama || '', { b: true, sz: 16 }), { align: 'center' }), { w: cols[0] + cols[1], span: 2, vAlign: 'center' }),
          tc(
            [
              p(run(`I. Berangkat dari : ${asalKota}\nKe                     : ${firstDestination}\nPada tanggal      : ${firstDepartDate}`, { sz: 14 }), { line: 330, after: 80 }),
              p(run('Pejabat Pembuat Komitmen', { sz: 14 }), { align: 'center', after: 360 }),
              p(run(ppkNama, { b: true, u: true, sz: 14 }), { align: 'center' }),
              p(run(`NIP. ${ppkNip}`, { sz: 14 }), { align: 'center' }),
            ].join(''),
            { w: cols[2] }
          ),
        ],
        { minHeight: 1650 }
      ),
      ...legRows,
      tr(
        [
          tc(p(run('VI', { b: true, sz: 15 }), { align: 'center' }), { w: cols[0] }),
          tc(
            [
              p(run(`Tiba di           : ${asalKota}\nPada tanggal : ${tanggalKembali}`, { sz: 14 }), { line: 330, after: 120 }),
              p(run('Pejabat Pembuat Komitmen', { sz: 14 }), { align: 'center', after: 360 }),
              p(run(ppkNama, { b: true, u: true, sz: 14 }), { align: 'center' }),
              p(run(`NIP. ${ppkNip}`, { sz: 14 }), { align: 'center' }),
            ].join(''),
            { w: cols[1] }
          ),
          tc(
            [
              p(run('Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.', { sz: 14 }), { line: 280, after: 80 }),
              p(run('Pejabat Pembuat Komitmen', { sz: 14 }), { align: 'center', after: 340 }),
              p(run(ppkNama, { b: true, u: true, sz: 14 }), { align: 'center' }),
              p(run(`NIP. ${ppkNip}`, { sz: 14 }), { align: 'center' }),
            ].join(''),
            { w: cols[2] }
          ),
        ],
        { minHeight: 1650 }
      ),
      tr([
        tc(p(run('VII', { b: true, sz: 15 }), { align: 'center' }), { w: cols[0] }),
        tc(p(run('Catatan Lain-lain:', { sz: 15 })), { w: cols[1] + cols[2], span: 2 }),
      ]),
      tr([
        tc(p(run('VIII', { b: true, sz: 15 }), { align: 'center' }), { w: cols[0] }),
        tc(
          p(
            run(
              'PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.',
              { sz: 13 }
            ),
            { line: 280 }
          ),
          { w: cols[1] + cols[2], span: 2 }
        ),
      ]),
    ];

    return [
      p(inlineLogoRun(logoAsset, 22), { align: 'center', after: 30 }),
      p(run('- 2 -', { b: true, sz: 16 }), { align: 'center', after: 80 }),
      tbl(cols, rows, { bordered: true, pad: { t: 45, l: 70, b: 45, r: 70 } }),
    ].join('');
  });

  return {
    xml: blocks.join(pageBreakP()),
    sect: { landscape: false, topMm: 9, rightMm: 14, bottomMm: 9, leftMm: 14 },
  };
}

function buildRpdDocx(props, logoAsset, visiblePegawaiIds = null) {
  const p = createParagraphBuilder(330);
  const {
    suratTugas,
    pegawaiList = [],
    nomorSPD = '-',
    ppkNama = '-',
    ppkNip = '-',
    bendaharaNama = null,
    bendaharaNip = null,
  } = props;

  const targetList =
    visiblePegawaiIds === 'ALL'
      ? pegawaiList
      : Array.isArray(visiblePegawaiIds) && visiblePegawaiIds.length > 0
        ? pegawaiList.filter((x) => visiblePegawaiIds.includes(String(x.id)))
        : pegawaiList.slice(0, 1);
  const activeList = targetList.length > 0 ? targetList : pegawaiList.slice(0, 1);
  const tanggalDoc = suratTugas.tanggal_rpd || suratTugas.tanggal_surat || suratTugas.tanggal_berangkat;

  // Printable width: 210 - 28 = 182mm = 10318 twips
  const sideBorder = {
    top: borderSpec('none'),
    bottom: borderSpec('none'),
    left: borderSpec('single', 6, '000000'),
    right: borderSpec('single', 6, '000000'),
  };
  const sideRpBorder = {
    top: borderSpec('none'),
    bottom: borderSpec('none'),
    left: borderSpec('single', 6, '000000'),
    right: borderSpec('none'),
  };
  const sideNumBorder = {
    top: borderSpec('none'),
    bottom: borderSpec('none'),
    left: borderSpec('none'),
    right: borderSpec('single', 6, '000000'),
  };
  const sumRpBorder = {
    top: borderSpec('single', 6, '000000'),
    bottom: borderSpec('single', 6, '000000'),
    left: borderSpec('single', 6, '000000'),
    right: borderSpec('none'),
  };
  const sumNumBorder = {
    top: borderSpec('single', 6, '000000'),
    bottom: borderSpec('single', 6, '000000'),
    left: borderSpec('none'),
    right: borderSpec('single', 6, '000000'),
  };

  const blocks = activeList.map((peserta) => {
    const items = Array.isArray(peserta.rpd_items) ? peserta.rpd_items : [];
    const total =
      items.length > 0
        ? items.reduce((sum, item) => sum + (Number(item.jumlah) || calcRpdItemTotal(item)), 0)
        : Number(peserta.rpd_total) || 0;
    const telahDibayar =
      peserta.rpd_telah_dibayar !== null && peserta.rpd_telah_dibayar !== undefined
        ? Number(peserta.rpd_telah_dibayar)
        : total;
    const sisa = total - telahDibayar;

    const kopCols = [2500, 3818, 4000];
    const kopTable = tbl(
      kopCols,
      [
        tr([
          tc(p(''), { w: kopCols[0] }),
          tc(p(inlineLogoRun(logoAsset, 21), { align: 'center' }), { w: kopCols[1], vAlign: 'center' }),
          tc(
            p(
              [
                run('LAMPIRAN II\n', { b: true, sz: 11 }),
                run(
                  'PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA\nNOMOR 113/PMK.05/2012\nTENTANG\nPERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,\nPEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP',
                  { sz: 11 }
                ),
              ],
              { line: 205 }
            ),
            { w: kopCols[2] }
          ),
        ]),
      ],
      { bordered: false, pad: { t: 0, l: 20, b: 20, r: 0 } }
    );

    const metaCols = [560, 2400, 200, 7158];
    const metaTable = tbl(
      metaCols,
      [
        tr([
          tc(p(''), { w: metaCols[0] }),
          tc(p(run('Lampiran SPD Nomor', { sz: 16 })), { w: metaCols[1] }),
          tc(p(run(':', { sz: 16 })), { w: metaCols[2] }),
          tc(p(run(nomorSPD || '[Belum diisi TU]', { b: true, sz: 16 })), { w: metaCols[3] }),
        ]),
        tr([
          tc(p(''), { w: metaCols[0] }),
          tc(p(run('Tanggal', { sz: 16 })), { w: metaCols[1] }),
          tc(p(run(':', { sz: 16 })), { w: metaCols[2] }),
          tc(p(run(formatLongDate(tanggalDoc), { sz: 16 })), { w: metaCols[3] }),
        ]),
      ],
      { bordered: false, pad: { t: 10, l: 0, b: 10, r: 0 } }
    );

    const cols = [560, 4640, 3260, 420, 1438];
    const headRow = tr(
      [
        tc(p(run('No.', { b: true, sz: 20 }), { align: 'center' }), { w: cols[0], vAlign: 'center' }),
        tc(p(run('Uraian/Keterangan', { b: true, sz: 20 }), { align: 'center' }), { w: cols[1], vAlign: 'center' }),
        tc(p(run('Perincian Biaya', { b: true, sz: 20 }), { align: 'center' }), { w: cols[2], vAlign: 'center' }),
        tc(p(run('Jumlah', { b: true, sz: 20 }), { align: 'center' }), { w: cols[3] + cols[4], span: 2, vAlign: 'center' }),
      ],
      { tblHeader: true }
    );

    const itemRows =
      items.length === 0
        ? [
            tr([
              tc(p(run('Belum ada rincian komponen biaya untuk pegawai ini.', { i: true, sz: 20, color: '64748B' }), { align: 'center' }), {
                w: cols.reduce((a, b) => a + b, 0),
                span: 5,
              }),
            ]),
          ]
        : items.map((item, idx) => {
            const rowJumlah = Number(item.jumlah) || calcRpdItemTotal(item);
            return tr([
              tc(p(run(String(idx + 1), { sz: 20 }), { align: 'center' }), { w: cols[0], borders: sideBorder }),
              tc(p(run(item.uraian || item.jenis || '-', { sz: 20 })), { w: cols[1], borders: sideBorder }),
              tc(p(run(formatPerincian(item), { sz: 20 })), { w: cols[2], borders: sideBorder }),
              tc(p(run('Rp', { sz: 20 })), { w: cols[3], borders: sideRpBorder, pad: { t: 40, l: 60, b: 40, r: 0 } }),
              tc(p(run(formatRupiah(rowJumlah), { sz: 20 }), { align: 'right' }), { w: cols[4], borders: sideNumBorder, pad: { t: 40, l: 0, b: 40, r: 60 } }),
            ]);
          });

    const spacerRow = tr(
      [
        tc(p(''), { w: cols[0], borders: sideBorder }),
        tc(p(''), { w: cols[1], borders: sideBorder }),
        tc(p(''), { w: cols[2], borders: sideBorder }),
        tc(p(''), { w: cols[3], borders: sideRpBorder }),
        tc(p(''), { w: cols[4], borders: sideNumBorder }),
      ],
      { minHeight: 220 }
    );

    const sumRow = tr([
      tc(p(run('Jumlah', { b: true, sz: 20 }), { align: 'right' }), { w: cols[0] + cols[1] + cols[2], span: 3 }),
      tc(p(run('Rp', { b: true, sz: 20 })), { w: cols[3], borders: sumRpBorder, pad: { t: 45, l: 60, b: 45, r: 0 } }),
      tc(p(run(formatRupiah(total), { b: true, sz: 20 }), { align: 'right' }), { w: cols[4], borders: sumNumBorder, pad: { t: 45, l: 0, b: 45, r: 60 } }),
    ]);

    const terbilangRow = tr([
      tc(
        p([run('Terbilang : ', { b: true, sz: 20 }), run(terbilangRupiah(total), { i: true, sz: 20 })], { align: 'center' }),
        { w: cols.reduce((a, b) => a + b, 0), span: 5 }
      ),
    ]);

    const sigCols = [5000, 318, 5000];
    const sigTable = tbl(
      sigCols,
      [
        tr([
          tc(
            [
              p(run(' ', { sz: 16 }), { after: 15 }),
              p(run('Telah dibayar sejumlah', { sz: 16 }), { indentLeft: 300, after: 15 }),
              p(run(`Rp${formatRupiah(telahDibayar)}`, { b: true, sz: 16 }), { indentLeft: 300, after: 120 }),
              p(run('Bendahara Pengeluaran', { sz: 16 }), { align: 'center', after: 620 }),
              p(run(bendaharaNama || '........................................', { b: true, u: true, sz: 16 }), { align: 'center', after: 15 }),
              p(run(`NIP. ${bendaharaNip || '-'}`, { sz: 16 }), { align: 'center' }),
            ].join(''),
            { w: sigCols[0] }
          ),
          tc(p(''), { w: sigCols[1] }),
          tc(
            [
              p(run(`Jakarta,                         ${formatMonthYear(tanggalDoc)}`, { sz: 16 }), { indentLeft: 200, after: 15 }),
              p(run('Telah menerima jumlah uang sebesar', { sz: 16 }), { indentLeft: 200, after: 15 }),
              p(run(`Rp${formatRupiah(total)}`, { b: true, sz: 16 }), { indentLeft: 200, after: 120 }),
              p(run('Yang Menerima', { sz: 16 }), { align: 'center', after: 620 }),
              p(run(peserta.nama || '-', { b: true, u: true, sz: 16 }), { align: 'center', after: 15 }),
              p(run(`NIP. ${peserta.nip || '-'}`, { sz: 16 }), { align: 'center' }),
            ].join(''),
            { w: sigCols[2] }
          ),
        ]),
      ],
      { bordered: false, pad: { t: 80, l: 0, b: 80, r: 0 } }
    );

    const calcCols = [2500, 200, 420, 1700, 5498];
    const calcTable = tbl(
      calcCols,
      [
        tr([
          tc(p(run('Ditetapkan sejumlah', { sz: 16 })), { w: calcCols[0] }),
          tc(p(run(':', { sz: 16 })), { w: calcCols[1] }),
          tc(p(run('Rp.', { sz: 16 })), { w: calcCols[2] }),
          tc(p(run(formatRupiah(total), { b: true, sz: 16 }), { align: 'right' }), { w: calcCols[3] }),
          tc(p(''), { w: calcCols[4] }),
        ]),
        tr([
          tc(p(run('Yang telah dibayar', { sz: 16 })), { w: calcCols[0] }),
          tc(p(run(':', { sz: 16 })), { w: calcCols[1] }),
          tc(p(run('Rp.', { sz: 16 })), { w: calcCols[2] }),
          tc(p(run(formatRupiah(telahDibayar), { b: true, sz: 16 }), { align: 'right' }), { w: calcCols[3] }),
          tc(p(''), { w: calcCols[4] }),
        ]),
        tr([
          tc(p(run('Sisa kurang/lebih', { sz: 16 })), { w: calcCols[0] }),
          tc(p(run(':', { sz: 16 })), { w: calcCols[1] }),
          tc(p(run('Rp.', { sz: 16 })), { w: calcCols[2] }),
          tc(p(run(formatRupiah(sisa), { b: true, sz: 16 }), { align: 'right' }), { w: calcCols[3] }),
          tc(p(''), { w: calcCols[4] }),
        ]),
      ],
      { bordered: false, pad: { t: 15, l: 0, b: 15, r: 0 } }
    );

    const ppkCols = [5600, 4718];
    const ppkTable = tbl(
      ppkCols,
      [
        tr([
          tc(p(''), { w: ppkCols[0] }),
          tc(
            [
              p(run('Pejabat Pembuat Komitmen', { sz: 16 }), { align: 'center', after: 620 }),
              p(run(String(ppkNama || '-').toUpperCase(), { b: true, u: true, sz: 16 }), { align: 'center', after: 15 }),
              p(run(`NIP. ${ppkNip || '-'}`, { sz: 16 }), { align: 'center' }),
            ].join(''),
            { w: ppkCols[1] }
          ),
        ]),
      ],
      { bordered: false, pad: { t: 40, l: 0, b: 0, r: 0 } }
    );

    return [
      kopTable,
      p(run('RINCIAN BIAYA PERJALANAN DINAS', { b: true, sz: 20 }), { align: 'center', before: 40, after: 80 }),
      metaTable,
      p('', { after: 40 }),
      tbl(cols, [headRow, ...itemRows, spacerRow, sumRow, terbilangRow], { bordered: true, pad: { t: 40, l: 70, b: 40, r: 70 } }),
      sigTable,
      p(run('PERHITUNGAN SPD RAMPUNG', { b: true, sz: 17 }), { align: 'center', before: 80, after: 80, borderTop: true }),
      calcTable,
      ppkTable,
    ].join('');
  });

  return {
    xml: blocks.join(pageBreakP()),
    sect: { landscape: false, topMm: 10, rightMm: 14, bottomMm: 10, leftMm: 14 },
  };
}

function buildNominatifDocx(props) {
  const p = createParagraphBuilder(330);
  const {
    suratTugas,
    pegawaiList = [],
    tujuanPerjalanan = '-',
    ppkNama = '-',
    ppkNip = '-',
    bendaharaNama = null,
    bendaharaNip = null,
  } = props;

  const tanggalDoc = suratTugas.tanggal_rpd || suratTugas.tanggal_surat || suratTugas.tanggal_berangkat;

  const computedRows = pegawaiList.map((peg) => {
    const rawItems =
      Array.isArray(peg.rpd_items) && peg.rpd_items.length > 0
        ? peg.rpd_items
        : [{ jenis: '-', jumlah_satuan: '', besaran: 0, jumlah: 0, persentase: 100 }];

    const items = rawItems.map((it) => {
      const jumlah = Number(it.jumlah) || calcRpdItemTotal(it);
      const besaranIdr =
        it.mata_uang === 'USD'
          ? Math.round((Number(it.besaran) || 0) * (Number(it.kurs) || 1))
          : Number(it.besaran) || 0;
      return { ...it, besaran_idr: besaranIdr, jumlah_idr: jumlah };
    });

    const total = items.reduce((sum, it) => sum + it.jumlah_idr, 0);
    return { peg, items, total };
  });

  const grandTotal = computedRows.reduce((sum, r) => sum + r.total, 0);

  // Landscape printable width: 297 - 22 = 275mm = 15590 twips
  const instCols = [3400, 12190];
  const instTable = tbl(
    instCols,
    [
      tr([
        tc(p(run('Pusat Pendidikan dan Pelatihan\nKementerian Luar Negeri', { sz: 14 }), { align: 'center', line: 330 }), {
          w: instCols[0],
          borders: {
            top: borderSpec('none'),
            left: borderSpec('none'),
            right: borderSpec('none'),
            bottom: borderSpec('single', 6, '000000'),
          },
        }),
        tc(p(''), { w: instCols[1] }),
      ]),
    ],
    { bordered: false, pad: { t: 0, l: 0, b: 30, r: 0 } }
  );

  const cols = [580, 3250, 2300, 620, 1720, 1720, 1100, 1900, 2400];
  const thCell = (txt, opts = {}) =>
    tc(p(run(txt, { b: true, sz: 14 }), { align: 'center', line: 330 }), { fill: 'E2E8F0', vAlign: 'center', ...opts });

  const h1 = tr(
    [
      thCell('No.', { w: cols[0], vMerge: 'restart' }),
      thCell('Nama/NIP/Jabatan/Golongan', { w: cols[1], vMerge: 'restart' }),
      thCell('Penerimaan', { w: cols[2] + cols[3] + cols[4] + cols[5] + cols[6] + cols[7], span: 6 }),
      thCell('Data Rekening', { w: cols[8], vMerge: 'restart' }),
    ],
    { tblHeader: true }
  );
  const h2 = tr(
    [
      thCell('', { w: cols[0], vMerge: 'continue' }),
      thCell('', { w: cols[1], vMerge: 'continue' }),
      thCell('Jenis', { w: cols[2] }),
      thCell('hr', { w: cols[3] }),
      thCell('Besaran', { w: cols[4] }),
      thCell('Jumlah', { w: cols[5] }),
      thCell('Persentase', { w: cols[6] }),
      thCell('Total', { w: cols[7] }),
      thCell('', { w: cols[8], vMerge: 'continue' }),
    ],
    { tblHeader: true }
  );

  const bodyRows = [];
  computedRows.forEach(({ peg, items, total }, pegIdx) => {
    items.forEach((item, itemIdx) => {
      const isFirst = itemIdx === 0;
      const isLast = itemIdx === items.length - 1;
      const itemBorders = {
        top: borderSpec('none'),
        bottom: isLast ? borderSpec('single', 6, '000000') : borderSpec('none'),
        left: borderSpec('single', 6, '000000'),
        right: borderSpec('single', 6, '000000'),
      };

      bodyRows.push(
        tr([
          tc(p(run(isFirst ? String(pegIdx + 1) : '', { sz: 14 }), { align: 'center' }), {
            w: cols[0],
            vMerge: isFirst ? 'restart' : 'continue',
            vAlign: 'center',
          }),
          tc(
            isFirst
              ? p(
                  [
                    run(`${peg.nama}\n`, { b: true, sz: 14 }),
                    run(`NIP. ${peg.nip || '-'}\n${peg.jabatan || '-'}\n${formatPangkatGolongan(peg.pangkat, peg.golongan)}`, { sz: 14 }),
                  ],
                  { line: 330 }
                )
              : p(''),
            { w: cols[1], vMerge: isFirst ? 'restart' : 'continue' }
          ),
          tc(p(run(item.jenis || item.uraian || '-', { sz: 14 }), { line: 330 }), { w: cols[2], borders: itemBorders }),
          tc(p(run(item.jumlah_satuan ? String(item.jumlah_satuan) : '', { sz: 14 }), { align: 'center' }), { w: cols[3], borders: itemBorders }),
          tc(p(run(item.besaran_idr > 0 ? `Rp ${formatRupiah(item.besaran_idr)}` : '', { sz: 14 }), { align: 'right' }), { w: cols[4], borders: itemBorders }),
          tc(p(run(item.jumlah_idr > 0 ? `Rp ${formatRupiah(item.jumlah_idr)}` : '', { sz: 14 }), { align: 'right' }), { w: cols[5], borders: itemBorders }),
          tc(p(run(item.jumlah_idr > 0 ? `${item.persentase ?? 100}%` : '', { sz: 14 }), { align: 'center' }), { w: cols[6], borders: itemBorders }),
          tc(p(run(isFirst ? `Rp ${formatRupiah(total)}` : '', { b: true, sz: 14 }), { align: 'right' }), {
            w: cols[7],
            vMerge: isFirst ? 'restart' : 'continue',
            vAlign: 'center',
          }),
          tc(
            isFirst
              ? p(
                  [
                    run(`${peg.nama_rekening || peg.nama}\n`, { b: true, sz: 14 }),
                    run(`${peg.no_rekening || '-'}\n${String(peg.kode_bank || '-').toUpperCase()}`, { sz: 14 }),
                  ],
                  { align: 'center', line: 330 }
                )
              : p(''),
            { w: cols[8], vMerge: isFirst ? 'restart' : 'continue' }
          ),
        ])
      );
    });
  });

  const totalRow = tr([
    tc(p(run('TOTAL', { b: true, sz: 15 }), { align: 'center' }), {
      w: cols[0] + cols[1] + cols[2] + cols[3] + cols[4] + cols[5] + cols[6],
      span: 7,
      fill: 'E2E8F0',
      vAlign: 'center',
    }),
    tc(p(run(`Rp ${formatRupiah(grandTotal)}`, { b: true, sz: 15 }), { align: 'right' }), {
      w: cols[7],
      fill: 'E2E8F0',
      vAlign: 'center',
    }),
    tc(p(''), { w: cols[8], fill: 'E2E8F0' }),
  ]);

  const sigCols = [5800, 3990, 5800];
  const sigTable = tbl(
    sigCols,
    [
      tr([
        tc(
          [
            p(run('Mengetahui/Menyetujui,', { sz: 16 }), { align: 'center', after: 15 }),
            p(run('Pejabat Pembuat Komitmen', { sz: 16 }), { align: 'center', after: 640 }),
            p(run(String(ppkNama || '-').toUpperCase(), { b: true, u: true, sz: 16 }), { align: 'center', after: 15 }),
            p(run(`NIP. ${ppkNip || '-'}`, { sz: 16 }), { align: 'center' }),
          ].join(''),
          { w: sigCols[0] }
        ),
        tc(p(''), { w: sigCols[1] }),
        tc(
          [
            p(run(`Jakarta, ${formatMonthYear(tanggalDoc)}`, { sz: 16 }), { align: 'center', after: 15 }),
            p(run('Yang membayarkan,', { sz: 16 }), { align: 'center', after: 15 }),
            p(run('Bendahara Pengeluaran', { sz: 16 }), { align: 'center', after: 560 }),
            p(run(String(bendaharaNama || '........................................').toUpperCase(), { b: true, u: true, sz: 16 }), { align: 'center', after: 15 }),
            p(run(`NIP. ${bendaharaNip || '-'}`, { sz: 16 }), { align: 'center' }),
          ].join(''),
          { w: sigCols[2] }
        ),
      ]),
    ],
    { bordered: false, pad: { t: 140, l: 0, b: 0, r: 0 } }
  );

  return {
    xml: [
      instTable,
      p(run('DAFTAR NOMINATIF BIAYA PERJALANAN DINAS', { b: true, sz: 18 }), { align: 'center', before: 80, after: 30 }),
      p(
        run(
          `Dalam rangka ${suratTugas.perihal_nota || '-'}, di ${tujuanPerjalanan || '-'} pada tanggal ${formatRangeTanggal(suratTugas.tanggal_berangkat, suratTugas.tanggal_kembali)}`,
          { b: true, sz: 16 }
        ),
        { align: 'center', after: 120 }
      ),
      tbl(cols, [h1, h2, ...bodyRows, totalRow], { bordered: true, pad: { t: 35, l: 60, b: 35, r: 60 } }),
      sigTable,
    ].join(''),
    sect: { landscape: true, topMm: 10, rightMm: 11, bottomMm: 10, leftMm: 11 },
  };
}

// ── Assemble Genuine .docx OOXML Package ────────────────────────────────────
function buildDocxBytes(docSections, logoAsset) {
  const bodyParts = [];

  docSections.forEach((sec, idx) => {
    bodyParts.push(sec.xml);
    if (idx < docSections.length - 1) {
      // Section break switching portrait <-> landscape cleanly inside the same .docx
      bodyParts.push(`<w:p><w:pPr>${sectPrXml(sec.sect)}</w:pPr></w:p>`);
    }
  });

  const lastSect = docSections[docSections.length - 1]?.sect || {};
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"
  xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"
  xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
  xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"
  xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture">
  <w:body>
    ${bodyParts.join('\n')}
    ${sectPrXml(lastSect)}
  </w:body>
</w:document>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</w:styles>`;

  const docRels = [
    '<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>',
    '<Relationship Id="rIdRedBar" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/redbar.png"/>',
  ];
  const entries = [
    { name: 'word/media/redbar.png', data: RED_BAR_PNG },
  ];

  if (logoAsset) {
    docRels.push(
      '<Relationship Id="rIdLogo" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/logo.png"/>'
    );
    entries.push({ name: 'word/media/logo.png', data: logoAsset.bytes });
  }

  entries.push(
    {
      name: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
  <Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>
</Types>`,
    },
    {
      name: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
    },
    {
      name: 'word/_rels/document.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${docRels.join('\n  ')}
</Relationships>`,
    },
    { name: 'word/styles.xml', data: stylesXml },
    { name: 'word/document.xml', data: documentXml }
  );

  return buildZip(entries);
}

function triggerDocxDownload(bytes, filename) {
  const blob = new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function exportSuratTugasWord({
  activeDocument,
  commonProps,
  isLandscapeDoc = false,
  visibleRpdPegawaiIds = null,
}) {
  drawingDocPrId = 1;
  const needsLogo = activeDocument === 'st' || activeDocument === 'spd' || activeDocument === 'visum' || activeDocument === 'rpd';
  const logoAsset = needsLogo ? await fetchLogoBytes() : null;

  const builders = {
    st: () => buildSuratTugasDocx(commonProps, logoAsset, { landscape: isLandscapeDoc }),
    spd: () => buildSpdDocx(commonProps, logoAsset),
    lampiran: () => buildLampiranSpdDocx(commonProps),
    visum: () => buildVisumDocx(commonProps, logoAsset),
    rpd: () => buildRpdDocx(commonProps, logoAsset, visibleRpdPegawaiIds),
    nominatif: () => buildNominatifDocx(commonProps),
  };

  const section = (builders[activeDocument] || builders.st)();
  const bytes = buildDocxBytes([section], logoAsset);
  const safeNumber = String(commonProps.nomorST || 'surat-tugas').replace(/[<>:"/\\|?*\u0000-\u001F]/g, '-');
  triggerDocxDownload(bytes, `surat-tugas-${activeDocument}-${safeNumber}.docx`);
}

export async function exportAllSuratTugasWord({ commonProps }) {
  drawingDocPrId = 1;
  const logoAsset = await fetchLogoBytes();
  const sections = [
    buildSuratTugasDocx(commonProps, logoAsset),
    buildSpdDocx(commonProps, logoAsset),
    buildLampiranSpdDocx(commonProps),
    buildVisumDocx(commonProps, logoAsset),
    buildRpdDocx(commonProps, logoAsset, 'ALL'),
    buildNominatifDocx(commonProps),
  ];

  const bytes = buildDocxBytes(sections, logoAsset);
  const safeNumber = String(commonProps.nomorST || 'surat-tugas').replace(/[<>:"/\\|?*\u0000-\u001F]/g, '-');
  triggerDocxDownload(bytes, `paket-lengkap-surat-tugas-${safeNumber}.docx`);
}
