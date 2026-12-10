import { formatDate, formatKegiatanLampiran, formatPangkatGolongan, formatPangkatGolonganSpd, formatPerihalTujuan, formatShortDate, spellNumber } from '@/Pages/SuratTugas/Partials/printHelpers';
import { calcRpdItemTotal, formatRupiah, terbilangRupiah } from '@/Utils/terbilang';
import { buildZip } from '@/Utils/zipBuilder';

const LOGO_URL = '/images/kemlu-logo-surat.png?v=3';

// ── Helpers ─────────────────────────────────────────────────────────────────
function xmlEsc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function colLetter(colIdx) {
  let n = colIdx;
  let str = '';
  while (n > 0) {
    const rem = (n - 1) % 26;
    str = String.fromCharCode(65 + rem) + str;
    n = Math.floor((n - 1) / 26);
  }
  return str;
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

// ── Styles Catalog (xl/styles.xml) ──────────────────────────────────────────
// Style IDs (xf indices):
const ST = {
  BODY: 0,
  BODY_BOLD: 1,
  BODY_UNDERLINE_BOLD: 2,
  BODY_ITALIC_SM: 3,
  BODY_SM: 4,
  TITLE: 5,
  TITLE_UNDERLINE: 6,
  SUBTITLE: 7,
  PARA_JUSTIFY: 8,
  CENTER: 9,
  CENTER_BOLD: 10,
  CENTER_BOLD_UNDERLINE: 11,
  RED_MARK: 12,
  TH_BLUE: 13,
  TH_GRAY: 14,
  TH_GRAY_MONEY: 15,
  TD: 16,
  TD_BOLD: 17,
  TD_CENTER: 18,
  TD_CENTER_BOLD: 19,
  TD_RIGHT_BOLD: 20,
  TD_MONEY: 21,
  TD_MONEY_BOLD: 22,
  TD_TERBILANG: 23,
  TD_SIDE: 24,
  TD_SIDE_CENTER: 25,
  TD_SIDE_RP: 26,
  TD_SIDE_NUM: 27,
  TD_SUM_RP: 28,
  TD_SUM_NUM: 29,
  TOP_THICK_CENTER_BOLD: 30,
  BOTTOM_THIN_CENTER: 31,
  NUM_BOLD_RIGHT: 32,
  BODY_TINY: 33,
  TD_RP_MONEY: 34,
  TD_RP_MONEY_BOLD: 35,
  TH_WHITE: 36,
  BODY_TINY_RIGHT_BLOCK: 37,
  BODY_INDENT: 38,
  BODY_BOLD_INDENT: 39,
  BODY_UL_BOLD_INDENT: 40,
};

function buildStylesXml() {
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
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
</styleSheet>`;
}

// ── Sheet Builder Utility ───────────────────────────────────────────────────
function createSheetBuilder(name, colWidths, { landscape = false } = {}) {
  const rows = [];
  const merges = [];
  const drawings = [];
  const rowBreaks = [];

  function addPageBreak() {
    if (rows.length > 0) {
      rowBreaks.push(rows.length);
    }
  }

  function addRow(height, cellsSpec) {
    const rowNum = rows.length + 1;
    const cellMap = new Map();

    for (const spec of cellsSpec) {
      const c1 = spec.c;
      const c2 = spec.c2 ?? c1;
      const r2 = spec.r2 ? rowNum + spec.r2 : rowNum;
      const style = spec.s ?? ST.BODY;

      cellMap.set(c1, {
        val: spec.v ?? '',
        rich: spec.rich ?? null,
        num: spec.num ?? false,
        s: style,
      });

      if (c2 > c1 || r2 > rowNum) {
        merges.push({ r1: rowNum, c1, r2, c2, s: style });
        for (let cc = c1 + 1; cc <= c2; cc += 1) {
          if (!cellMap.has(cc)) {
            cellMap.set(cc, { val: '', rich: null, num: false, s: style });
          }
        }
      }
    }

    rows.push({ rowNum, height, cellMap });
    return rowNum;
  }

  function addLogo({ col, colOffPx = 0, row, rowOffPx = 0, heightPx = 96 }) {
    drawings.push({ col, colOffPx, row, rowOffPx, heightPx });
  }

  function toXml({ isFirst = false, hasDrawing = false } = {}) {
    // Propagate merge border styles to merged cells in subsequent rows
    for (const m of merges) {
      if (m.r2 > m.r1) {
        for (let rr = m.r1 + 1; rr <= m.r2; rr += 1) {
          const targetRow = rows[rr - 1];
          if (!targetRow) continue;
          for (let cc = m.c1; cc <= m.c2; cc += 1) {
            if (!targetRow.cellMap.has(cc)) {
              targetRow.cellMap.set(cc, { val: '', rich: null, num: false, s: m.s });
            }
          }
        }
      }
    }

    const colsXml = colWidths
      .map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`)
      .join('');

    const rowsXml = rows
      .map(({ rowNum, height, cellMap }) => {
        const sortedCols = Array.from(cellMap.keys()).sort((a, b) => a - b);
        const cellsXml = sortedCols
          .map((c) => {
            const cell = cellMap.get(c);
            const ref = `${colLetter(c)}${rowNum}`;
            if (cell.rich && Array.isArray(cell.rich)) {
              const runsXml = cell.rich
                .map((r) => {
                  const rPrParts = ['<sz val="' + (r.sz || 9.5) + '"/>', '<rFont val="Arial"/>'];
                  if (r.b) rPrParts.unshift('<b/>');
                  if (r.i) rPrParts.unshift('<i/>');
                  if (r.u) rPrParts.unshift('<u/>');
                  return `<r><rPr>${rPrParts.join('')}</rPr><t xml:space="preserve">${xmlEsc(r.t)}</t></r>`;
                })
                .join('');
              return `<c r="${ref}" s="${cell.s}" t="inlineStr"><is>${runsXml}</is></c>`;
            }
            if (cell.num && cell.val !== '' && cell.val !== null && cell.val !== undefined) {
              return `<c r="${ref}" s="${cell.s}"><v>${Number(cell.val) || 0}</v></c>`;
            }
            if (cell.val === '' || cell.val === null || cell.val === undefined) {
              return `<c r="${ref}" s="${cell.s}"/>`;
            }
            return `<c r="${ref}" s="${cell.s}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(cell.val)}</t></is></c>`;
          })
          .join('');
        const htAttr = height ? ` ht="${height}" customHeight="1"` : '';
        return `<row r="${rowNum}"${htAttr}>${cellsXml}</row>`;
      })
      .join('');

    const mergesXml =
      merges.length > 0
        ? `<mergeCells count="${merges.length}">${merges
            .map((m) => `<mergeCell ref="${colLetter(m.c1)}${m.r1}:${colLetter(m.c2)}${m.r2}"/>`)
            .join('')}</mergeCells>`
        : '';

    const rowBreaksXml =
      rowBreaks.length > 0
        ? `<rowBreaks count="${rowBreaks.length}" manualBreakCount="${rowBreaks.length}">${rowBreaks
            .map((r) => `<brk id="${r}" max="16383" man="1"/>`)
            .join('')}</rowBreaks>`
        : '';

    const drawingXml = hasDrawing ? '<drawing r:id="rId1"/>' : '';

    return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheetPr><pageSetUpPr fitToPage="1"/></sheetPr>
  <sheetViews><sheetView${isFirst ? ' tabSelected="1"' : ''} showGridLines="0" workbookViewId="0"/></sheetViews>
  <sheetFormatPr defaultRowHeight="15"/>
  <cols>${colsXml}</cols>
  <sheetData>${rowsXml}</sheetData>
  ${mergesXml}
  <pageMargins left="0.5" right="0.5" top="0.5" bottom="0.5" header="0.2" footer="0.2"/>
  <pageSetup paperSize="9" orientation="${landscape ? 'landscape' : 'portrait'}" fitToWidth="1" fitToHeight="0"/>
  ${rowBreaksXml}
  ${drawingXml}
</worksheet>`;
  }

  return { name: name.slice(0, 31), addRow, addLogo, addPageBreak, drawings, toXml };
}

function buildDrawingXml(drawings, logoAsset) {
  const EMU_PER_PX = 9525;
  const ratio = logoAsset.height > 0 ? logoAsset.width / logoAsset.height : 1.5;

  const anchorsXml = drawings
    .map((d, idx) => {
      const cy = Math.round(d.heightPx * EMU_PER_PX);
      const cx = Math.round(d.heightPx * ratio * EMU_PER_PX);
      const colOff = Math.round(d.colOffPx * EMU_PER_PX);
      const rowOff = Math.round(d.rowOffPx * EMU_PER_PX);
      return `
  <xdr:oneCellAnchor>
    <xdr:from>
      <xdr:col>${d.col}</xdr:col>
      <xdr:colOff>${colOff}</xdr:colOff>
      <xdr:row>${d.row}</xdr:row>
      <xdr:rowOff>${rowOff}</xdr:rowOff>
    </xdr:from>
    <xdr:ext cx="${cx}" cy="${cy}"/>
    <xdr:pic>
      <xdr:nvPicPr>
        <xdr:cNvPr id="${idx + 2}" name="Logo Kemlu ${idx + 1}"/>
        <xdr:cNvPicPr><a:picLocks noChangeAspect="1"/></xdr:cNvPicPr>
      </xdr:nvPicPr>
      <xdr:blipFill>
        <a:blip r:embed="rId1"/>
        <a:stretch><a:fillRect/></a:stretch>
      </xdr:blipFill>
      <xdr:spPr>
        <a:xfrm><a:off x="0" y="0"/><a:ext cx="${cx}" cy="${cy}"/></a:xfrm>
        <a:prstGeom prst="rect"><a:avLst/></a:prstGeom>
      </xdr:spPr>
    </xdr:pic>
    <xdr:clientData/>
  </xdr:oneCellAnchor>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
${anchorsXml}
</xdr:wsDr>`;
}

// ── 6 Document Sheet Builders ───────────────────────────────────────────────
function buildSuratTugasSheet(props) {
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

  const s = createSheetBuilder('1. Surat Tugas', [7, 33, 25, 26, 2.2], { landscape: false });
  s.addLogo({ col: 1, colOffPx: 195, row: 0, rowOffPx: 6, heightPx: 108 });

  s.addRow(92, [{ c: 1, c2: 4, v: '', s: ST.CENTER }, { c: 5, r2: 2, v: '', s: ST.RED_MARK }]);
  s.addRow(17, [{ c: 1, c2: 4, v: 'SURAT TUGAS', s: ST.TITLE_UNDERLINE }]);
  s.addRow(17, [{ c: 1, c2: 4, v: `Nomor: ${nomorST}`, s: ST.TITLE }]);
  s.addRow(10, []);

  s.addRow(48, [
    {
      c: 1,
      c2: 4,
      s: ST.PARA_JUSTIFY,
      rich: [
        { t: 'Dalam rangka ' },
        { t: perihalAtas },
        { t: `, sesuai ${jenisSumber} dari ` },
        { t: suratTugas.pengirim_nota || '-', b: true },
        { t: ' Nomor ' },
        { t: suratTugas.nomor_nota || '-', b: true },
        { t: ` tanggal ${formatDate(suratTugas.tanggal_nota)}, dengan ini kami menugaskan:` },
      ],
    },
  ]);
  s.addRow(8, []);

  s.addRow(24, [
    { c: 1, v: 'No', s: ST.TH_BLUE },
    { c: 2, v: 'Nama/NIP', s: ST.TH_BLUE },
    { c: 3, v: 'Pangkat/Golongan', s: ST.TH_BLUE },
    { c: 4, v: 'Jabatan', s: ST.TH_BLUE },
  ]);

  if (pegawaiList.length > 0) {
    pegawaiList.forEach((peg, idx) => {
      s.addRow(32, [
        { c: 1, v: idx + 1, num: true, s: ST.TD_CENTER },
        { c: 2, v: `${peg.nama || '-'}\nNIP. ${peg.nip || '-'}`, s: ST.TD },
        { c: 3, v: formatPangkatGolongan(peg.pangkat, peg.golongan), s: ST.TD },
        { c: 4, v: peg.jabatan || '-', s: ST.TD },
      ]);
    });
  } else {
    s.addRow(22, [{ c: 1, c2: 4, v: 'Belum ada data personel.', s: ST.TD_CENTER }]);
  }

  s.addRow(10, []);
  s.addRow(32, [
    {
      c: 1,
      c2: 4,
      s: ST.PARA_JUSTIFY,
      rich: [
        { t: 'untuk menghadiri ' },
        { t: perihalBawah },
        { t: ' pada tanggal ' },
        { t: rentangTanggal, b: true },
        { t: '.' },
      ],
    },
  ]);
  s.addRow(34, [
    {
      c: 1,
      c2: 4,
      v: `Seluruh biaya yang berkaitan dengan pelaksanaan tugas ini dibebankan pada Daftar Isian Pelaksanaan Anggaran (DIPA) Pusat Pendidikan dan Pelatihan Tahun Anggaran ${tahunAnggaran}.`,
      s: ST.PARA_JUSTIFY,
    },
  ]);
  s.addRow(30, [
    {
      c: 1,
      c2: 4,
      v: 'Surat tugas ini disusun untuk dilaksanakan dan setelah dilaksanakan pelaksana tugas segera menyampaikan laporan kepada Kepala Pusat Pendidikan dan Pelatihan.',
      s: ST.PARA_JUSTIFY,
    },
  ]);
  s.addRow(20, [
    { c: 1, c2: 4, v: 'Demikian Surat Tugas ini dibuat untuk dilaksanakan dengan penuh tanggung jawab.', s: ST.PARA_JUSTIFY },
  ]);
  s.addRow(16, []);

  s.addRow(16, [{ c: 3, c2: 4, v: 'Dikeluarkan di Jakarta', s: ST.BODY_INDENT }]);
  s.addRow(16, [{ c: 3, c2: 4, v: `Pada tanggal ${tanggalSurat}`, s: ST.BODY_INDENT }]);
  s.addRow(18, [{ c: 3, c2: 4, v: 'Kepala Pusat Pendidikan dan Pelatihan', s: ST.BODY_BOLD_INDENT }]);
  s.addRow(48, []);
  s.addRow(16, [{ c: 3, c2: 4, v: kapusNama || '..............................', s: ST.BODY_UL_BOLD_INDENT }]);
  s.addRow(16, [{ c: 3, c2: 4, v: `NIP. ${kapusNip || '..............................'}`, s: ST.BODY_INDENT }]);
  s.addRow(14, []);
  s.addRow(15, [{ c: 1, c2: 4, v: 'Tembusan:', s: ST.BODY_SM }]);
  s.addRow(15, [{ c: 1, c2: 4, v: '  1. Administrator AMS/PMS', s: ST.BODY_SM }]);
  s.addRow(15, [{ c: 1, c2: 4, v: '  2. Yang bersangkutan', s: ST.BODY_SM }]);
  s.addRow(15, [{ c: 1, c2: 4, v: '  3. Arsip', s: ST.BODY_SM }]);

  return s;
}

function buildSpdSheet(props) {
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
    pengikutList.length > 0 ? pengikutList.map((p, i) => `${i + 1}. ${p.nama}`).join('\n') : '1.\n2.\n3.\n4.\n5.';
  const tujuanLengkap = `${tujuanPerjalanan}${suratTugas.no_setneg ? ` (Izin Setneg No: ${suratTugas.no_setneg})` : ''}`;

  const s = createSheetBuilder('2. SPD Lembar 1', [6, 36, 26, 28], { landscape: false });
  s.addLogo({ col: 1, colOffPx: 205, row: 0, rowOffPx: 4, heightPx: 88 });

  s.addRow(76, [
    { c: 1, c2: 3, v: '', s: ST.BODY },
    {
      c: 4,
      v: 'LAMPIRAN I\nPERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA\nNOMOR 113/PMK.05/2012\nTENTANG\nPERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA, PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP',
      s: ST.BODY_TINY,
    },
  ]);
  s.addRow(34, [
    { c: 1, c2: 2, v: 'KEMENTERIAN LUAR NEGERI\n(PUSAT PENDIDIKAN DAN PELATIHAN)', s: ST.CENTER_BOLD },
    { c: 4, v: `Lembar : 1\nKode    : -\nNomor  : ${nomorSPD}`, s: ST.BODY_SM },
  ]);
  s.addRow(24, [{ c: 1, c2: 4, v: 'SURAT PERJALANAN DINAS', s: ST.TITLE }]);

  s.addRow(20, [{ c: 1, v: 1, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'Pejabat Pembuat Komitmen', s: ST.TD }, { c: 3, c2: 4, v: String(ppkNama).toUpperCase(), s: ST.TD_BOLD }]);
  s.addRow(20, [{ c: 1, r2: 1, v: 2, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, r2: 1, v: 'Nama/NIP Pegawai yang melaksanakan perjalanan dinas', s: ST.TD }, { c: 3, c2: 4, v: multiPegawai ? `${pegawaiMain.nama}, dkk` : pegawaiMain.nama, s: ST.TD }]);
  s.addRow(20, [{ c: 3, c2: 4, v: multiPegawai ? 'Terlampir' : `NIP. ${pegawaiMain.nip}`, s: ST.TD }]);
  s.addRow(20, [{ c: 1, r2: 2, v: 3, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'a. Pangkat dan Golongan', s: ST.TD }, { c: 3, c2: 4, v: multiPegawai ? 'Terlampir' : formatPangkatGolonganSpd(pegawaiMain.pangkat, pegawaiMain.golongan), s: ST.TD }]);
  s.addRow(20, [{ c: 2, v: 'b. Jabatan/Instansi', s: ST.TD }, { c: 3, c2: 4, v: multiPegawai ? 'Terlampir' : `${pegawaiMain.jabatan} / Pusat Pendidikan dan Pelatihan`, s: ST.TD }]);
  s.addRow(20, [{ c: 2, v: 'c. Tingkat Biaya Perjalanan Dinas', s: ST.TD }, { c: 3, c2: 4, v: multiPegawai ? 'Terlampir' : `Tingkat ${suratTugas.tingkat_biaya_kode || '-'}`, s: ST.TD }]);
  s.addRow(34, [{ c: 1, v: 4, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'Maksud Perjalanan Dinas', s: ST.TD }, { c: 3, c2: 4, v: formatPerihalTujuan(suratTugas), s: ST.TD }]);
  s.addRow(20, [{ c: 1, v: 5, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'Alat angkutan yang dipergunakan', s: ST.TD }, { c: 3, c2: 4, v: suratTugas.jenis_angkutan_nama || '-', s: ST.TD }]);
  s.addRow(20, [{ c: 1, r2: 1, v: 6, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'a. Tempat berangkat', s: ST.TD }, { c: 3, c2: 4, v: suratTugas.tempat_berangkat || '-', s: ST.TD }]);
  s.addRow(20, [{ c: 2, v: 'b. Tempat tujuan', s: ST.TD }, { c: 3, c2: 4, v: tujuanLengkap, s: ST.TD }]);
  s.addRow(20, [{ c: 1, r2: 2, v: 7, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'a. Lamanya Perjalanan Dinas', s: ST.TD }, { c: 3, c2: 4, v: `a. ${suratTugas.durasi_hari || '-'} (${spellNumber(Number(suratTugas.durasi_hari))}) hari`, s: ST.TD }]);
  s.addRow(20, [{ c: 2, v: 'b. Tanggal Berangkat', s: ST.TD }, { c: 3, c2: 4, v: `b. ${tanggalBerangkat}`, s: ST.TD }]);
  s.addRow(20, [{ c: 2, v: 'c. Tanggal harus kembali/tiba di tempat baru *)', s: ST.TD }, { c: 3, c2: 4, v: `c. ${tanggalKembali}`, s: ST.TD }]);
  s.addRow(20, [{ c: 1, r2: 1, v: 8, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'Pengikut: Nama', s: ST.TD }, { c: 3, v: 'Tanggal Lahir', s: ST.TD_CENTER }, { c: 4, v: 'Keterangan', s: ST.TD_CENTER }]);
  s.addRow(54, [{ c: 2, v: pengikutText, s: ST.TD }, { c: 3, v: '', s: ST.TD }, { c: 4, v: '', s: ST.TD }]);
  s.addRow(20, [{ c: 1, r2: 1, v: 9, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'Pembebanan Anggaran', s: ST.TD }, { c: 3, c2: 4, v: '', s: ST.TD }]);
  s.addRow(28, [{ c: 2, v: 'a. Instansi\nb. Akun', s: ST.TD }, { c: 3, c2: 4, v: 'a. Pusat Pendidikan dan Pelatihan\nb.', s: ST.TD }]);
  s.addRow(22, [{ c: 1, v: 10, num: true, s: ST.TD_CENTER_BOLD }, { c: 2, v: 'Keterangan lain-lain', s: ST.TD }, { c: 3, c2: 4, v: `Surat Tugas No. ${nomorST} tanggal ${tanggalSurat}`, s: ST.TD }]);
  s.addRow(16, [{ c: 1, c2: 4, v: '*)coret yang tidak perlu', s: ST.BODY_ITALIC_SM }]);
  s.addRow(10, []);
  s.addRow(15, [{ c: 3, c2: 4, v: 'Dikeluarkan di: Jakarta', s: ST.BODY_INDENT }]);
  s.addRow(15, [{ c: 3, c2: 4, v: `Pada Tanggal: ${tanggalSurat}`, s: ST.BODY_INDENT }]);
  s.addRow(16, [{ c: 3, c2: 4, v: 'PEJABAT PEMBUAT KOMITMEN', s: ST.BODY_BOLD_INDENT }]);
  s.addRow(40, []);
  s.addRow(15, [{ c: 3, c2: 4, v: String(ppkNama).toUpperCase(), s: ST.BODY_UL_BOLD_INDENT }]);
  s.addRow(15, [{ c: 3, c2: 4, v: `NIP. ${ppkNip}`, s: ST.BODY_INDENT }]);

  return s;
}

function buildLampiranSpdSheet(props) {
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

  const s = createSheetBuilder('3. Lampiran SPD', [5, 28, 12, 9, 11, 20, 10, 11, 11, 9, 7], { landscape: true });

  s.addRow(44, [
    { c: 1, c2: 6, v: 'Lampiran SPD', s: ST.BODY_BOLD },
    {
      c: 7,
      c2: 11,
      v: 'LAMPIRAN IV\nPERATURAN DIRJEN PERBENDAHARAAN NOMOR PER-22/PB/2013 TENTANG KETENTUAN\nLEBIH LANJUT PELAKSANAAN PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,\nPEGAWAI NEGERI DAN PEGAWAI TIDAK TETAP',
      s: ST.BODY_TINY,
    },
  ]);
  s.addRow(15, [{ c: 1, c2: 2, v: 'Nomor', s: ST.BODY_SM }, { c: 3, c2: 11, v: `: ${nomorSPD}`, s: ST.BODY_SM }]);
  s.addRow(18, [{ c: 1, c2: 2, v: 'Tanggal', s: ST.BODY_SM }, { c: 3, c2: 11, v: `: ${tanggalSurat}`, s: ST.BODY_SM }]);
  s.addRow(18, [{ c: 1, c2: 2, v: 'DAFTAR PESERTA KEGIATAN', s: ST.BODY_SM }, { c: 3, c2: 11, v: `: ${formatKegiatanLampiran(suratTugas, tujuanPerjalanan, tanggalBerangkat, tanggalKembali)}`, s: ST.BODY_SM }]);
  s.addRow(16, [{ c: 1, c2: 2, v: 'TANGGAL PENYELENGGARAAN', s: ST.BODY_SM }, { c: 3, c2: 11, v: `: ${rentangTanggal}`, s: ST.BODY_SM }]);
  s.addRow(16, [{ c: 1, c2: 2, v: 'KOTA TEMPAT PENYELENGGARAAN', s: ST.BODY_SM }, { c: 3, c2: 11, v: `: ${tujuanPerjalanan}`, s: ST.BODY_SM }]);
  s.addRow(16, [{ c: 1, c2: 2, v: 'SATUAN KERJA', s: ST.BODY_SM }, { c: 3, c2: 11, v: ': Pusat Pendidikan dan Pelatihan', s: ST.BODY_SM }]);
  s.addRow(18, [{ c: 1, c2: 2, v: 'KEMENTERIAN NEGARA/LEMBAGA', s: ST.BODY_SM }, { c: 3, c2: 11, v: ': Kementerian Luar Negeri', s: ST.BODY_SM }]);
  s.addRow(8, []);

  s.addRow(22, [
    { c: 1, r2: 1, v: 'No', s: ST.TH_WHITE },
    { c: 2, r2: 1, v: 'Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan', s: ST.TH_WHITE },
    { c: 3, r2: 1, v: 'Tempat Kedudukan Asal', s: ST.TH_WHITE },
    { c: 4, r2: 1, v: 'Tingkat Biaya', s: ST.TH_WHITE },
    { c: 5, r2: 1, v: 'Alat Angkutan', s: ST.TH_WHITE },
    { c: 6, c2: 7, v: 'Surat Tugas', s: ST.TH_WHITE },
    { c: 8, c2: 9, v: 'Tanggal', s: ST.TH_WHITE },
    { c: 10, r2: 1, v: 'Lama dinas (hari)', s: ST.TH_WHITE },
    { c: 11, r2: 1, v: 'Ket', s: ST.TH_WHITE },
  ]);
  s.addRow(20, [
    { c: 6, v: 'Nomor', s: ST.TH_WHITE },
    { c: 7, v: 'Tanggal', s: ST.TH_WHITE },
    { c: 8, v: 'Berangkat', s: ST.TH_WHITE },
    { c: 9, v: 'Kembali', s: ST.TH_WHITE },
  ]);

  const hasPerPegawaiTingkatBiaya = pegawaiList.some((p) => Boolean(p.tingkat_biaya_kode));
  pegawaiList.forEach((pegawai, index) => {
    const isFirst = index === 0;
    const formattedSt = nomorST.toLowerCase().startsWith('surat tugas')
      ? `${nomorST} tanggal ${tanggalSurat}`
      : `Surat Tugas No. ${nomorST} tanggal ${tanggalSurat}`;
    const pangkatGol =
      formatPangkatGolongan(pegawai.pangkat, pegawai.golongan);
    const tingkatBiayaDisplay = hasPerPegawaiTingkatBiaya
      ? (pegawai.tingkat_biaya_kode || suratTugas.tingkat_biaya_kode || '-')
      : (isFirst ? suratTugas.tingkat_biaya_kode || '-' : 'idem');

    s.addRow(48, [
      { c: 1, v: index + 1, num: true, s: ST.TD_CENTER },
      { c: 2, v: `${pegawai.nama || '-'}\nNIP. ${pegawai.nip || '-'}\n${pegawai.jabatan || '-'}\n${pangkatGol}`, s: ST.TD },
      { c: 3, v: isFirst ? suratTugas.tempat_berangkat || '-' : 'idem', s: ST.TD_CENTER },
      { c: 4, v: tingkatBiayaDisplay, s: ST.TD_CENTER },
      { c: 5, v: isFirst ? suratTugas.jenis_angkutan_nama || '-' : 'idem', s: ST.TD_CENTER },
      { c: 6, v: isFirst ? formattedSt : 'idem', s: ST.TD_CENTER },
      { c: 7, v: isFirst ? formatShortDate(tanggalSuratRaw) : 'idem', s: ST.TD_CENTER },
      { c: 8, v: formatShortDate(suratTugas.tanggal_berangkat), s: ST.TD_CENTER },
      { c: 9, v: formatShortDate(suratTugas.tanggal_kembali), s: ST.TD_CENTER },
      { c: 10, v: `${suratTugas.durasi_hari || '-'} Hari`, s: ST.TD_CENTER },
      { c: 11, v: '', s: ST.TD_CENTER },
    ]);
  });

  s.addRow(16, []);
  s.addRow(15, [{ c: 9, c2: 11, v: `Jakarta, ${tanggalSurat}`, s: ST.CENTER }]);
  s.addRow(15, [{ c: 9, c2: 11, v: 'Mengetahui/Menyetujui:', s: ST.CENTER }]);
  s.addRow(15, [{ c: 9, c2: 11, v: 'Pejabat Pembuat Komitmen', s: ST.CENTER }]);
  s.addRow(40, []);
  s.addRow(15, [{ c: 9, c2: 11, v: String(ppkNama).toUpperCase(), s: ST.CENTER_BOLD_UNDERLINE }]);
  s.addRow(15, [{ c: 9, c2: 11, v: `NIP. ${ppkNip}`, s: ST.CENTER }]);

  return s;
}

function buildVisumSheet(props) {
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

  const s = createSheetBuilder('4. Visum Rampungan', [6, 44, 44], { landscape: false });

  participants.forEach((pegawai, pIdx) => {
    if (pIdx > 0) s.addPageBreak();
    const logoRow = s.addRow(76, [{ c: 1, c2: 3, v: '', s: ST.CENTER }]) - 1;
    s.addLogo({ col: 1, colOffPx: 220, row: logoRow, rowOffPx: 4, heightPx: 88 });
    s.addRow(18, [{ c: 1, c2: 3, v: '- 2 -', s: ST.SUBTITLE }]);

    s.addRow(102, [
      { c: 1, c2: 2, v: pegawai?.nama || '', s: ST.TD_CENTER_BOLD },
      {
        c: 3,
        v: `I. Berangkat dari : ${asalKota}\nKe                   : ${firstDestination}\nPada tanggal    : ${firstDepartDate}\n\n         Pejabat Pembuat Komitmen\n\n\n         ${ppkNama}\n         NIP. ${ppkNip}`,
        s: ST.TD,
      },
    ]);

    ['II', 'III', 'IV', 'V'].forEach((nomor, legIdx) => {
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

      s.addRow(92, [
        { c: 1, v: nomor, s: ST.TD_CENTER_BOLD },
        {
          c: 2,
          v: `Tiba di          : ${tibaDi}\nPada tanggal : ${tglTiba}\nKepala          : ____________________\n\n\n       (                      )\n       NIP. ____________________`,
          s: ST.TD,
        },
        {
          c: 3,
          v: `Berangkat dari : ${berangkatDari}\nKe                   : ${keTujuan}\nPada tanggal   : ${tglLanjut}\nKepala             : ____________________\n\n       (                      )\n       NIP. ____________________`,
          s: ST.TD,
        },
      ]);
    });

    s.addRow(102, [
      { c: 1, v: 'VI', s: ST.TD_CENTER_BOLD },
      {
        c: 2,
        v: `Tiba di          : ${asalKota}\nPada tanggal : ${tanggalKembali}\n\n         Pejabat Pembuat Komitmen\n\n\n         ${ppkNama}\n         NIP. ${ppkNip}`,
        s: ST.TD,
      },
      {
        c: 3,
        v: `Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.\n\n         Pejabat Pembuat Komitmen\n\n\n         ${ppkNama}\n         NIP. ${ppkNip}`,
        s: ST.TD,
      },
    ]);
    s.addRow(22, [{ c: 1, v: 'VII', s: ST.TD_CENTER_BOLD }, { c: 2, c2: 3, v: 'Catatan Lain-lain:', s: ST.TD }]);
    s.addRow(46, [
      { c: 1, v: 'VIII', s: ST.TD_CENTER_BOLD },
      {
        c: 2,
        c2: 3,
        v: 'PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.',
        s: ST.TD,
      },
    ]);
  });

  return s;
}

function buildRpdSheet(props, visiblePegawaiIds = null) {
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
    Array.isArray(visiblePegawaiIds) && visiblePegawaiIds.length > 0
      ? pegawaiList.filter((p) => visiblePegawaiIds.includes(String(p.id)))
      : pegawaiList;
  const activeList = targetList.length > 0 ? targetList : pegawaiList;
  const tanggalDoc = suratTugas.tanggal_rpd || suratTugas.tanggal_surat || suratTugas.tanggal_berangkat;

  const s = createSheetBuilder('5. RPD', [5.5, 42, 30, 4.2, 14], { landscape: false });

  activeList.forEach((peserta, pIdx) => {
    if (pIdx > 0) s.addPageBreak();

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

    const logoRow = s.addRow(74, [
      { c: 1, c2: 2, v: '', s: ST.BODY },
      {
        c: 3,
        c2: 5,
        v: 'LAMPIRAN II\nPERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA\nNOMOR 113/PMK.05/2012\nTENTANG\nPERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,\nPEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP',
        s: ST.BODY_TINY_RIGHT_BLOCK,
      },
    ]) - 1;
    s.addLogo({ col: 1, colOffPx: 195, row: logoRow, rowOffPx: 4, heightPx: 84 });

    s.addRow(22, [{ c: 1, c2: 5, v: 'RINCIAN BIAYA PERJALANAN DINAS', s: ST.TITLE }]);
    s.addRow(16, [
      {
        c: 2,
        c2: 5,
        s: ST.BODY_SM,
        rich: [
          { t: 'Lampiran SPD Nomor    : ', sz: 8.5 },
          { t: nomorSPD || '[Belum diisi TU]', b: true, sz: 8.5 },
        ],
      },
    ]);
    s.addRow(18, [{ c: 2, c2: 5, v: `Tanggal                        : ${formatLongDate(tanggalDoc)}`, s: ST.BODY_SM }]);

    s.addRow(24, [
      { c: 1, v: 'No.', s: ST.TH_WHITE },
      { c: 2, v: 'Uraian/Keterangan', s: ST.TH_WHITE },
      { c: 3, v: 'Perincian Biaya', s: ST.TH_WHITE },
      { c: 4, c2: 5, v: 'Jumlah', s: ST.TH_WHITE },
    ]);

    if (items.length === 0) {
      s.addRow(24, [{ c: 1, c2: 5, v: 'Belum ada rincian komponen biaya untuk pegawai ini.', s: ST.TD_CENTER }]);
    } else {
      items.forEach((item, idx) => {
        const rowJumlah = Number(item.jumlah) || calcRpdItemTotal(item);
        s.addRow(21, [
          { c: 1, v: idx + 1, num: true, s: ST.TD_SIDE_CENTER },
          { c: 2, v: item.uraian || item.jenis || '-', s: ST.TD_SIDE },
          { c: 3, v: formatPerincian(item), s: ST.TD_SIDE },
          { c: 4, v: 'Rp', s: ST.TD_SIDE_RP },
          { c: 5, v: rowJumlah, num: true, s: ST.TD_SIDE_NUM },
        ]);
      });
    }

    s.addRow(16, [
      { c: 1, v: '', s: ST.TD_SIDE },
      { c: 2, v: '', s: ST.TD_SIDE },
      { c: 3, v: '', s: ST.TD_SIDE },
      { c: 4, v: '', s: ST.TD_SIDE_RP },
      { c: 5, v: '', s: ST.TD_SIDE_NUM },
    ]);
    s.addRow(22, [
      { c: 1, c2: 3, v: 'Jumlah', s: ST.TD_RIGHT_BOLD },
      { c: 4, v: 'Rp', s: ST.TD_SUM_RP },
      { c: 5, v: total, num: true, s: ST.TD_SUM_NUM },
    ]);
    s.addRow(22, [{ c: 1, c2: 5, rich: [{ t: 'Terbilang : ', b: true }, { t: terbilangRupiah(total), i: true }], s: ST.TD_CENTER }]);
    s.addRow(12, []);

    s.addRow(15, [{ c: 3, c2: 5, v: `Jakarta,                     ${formatMonthYear(tanggalDoc)}`, s: ST.BODY_SM }]);
    s.addRow(15, [
      { c: 2, v: 'Telah dibayar sejumlah', s: ST.BODY_SM },
      { c: 3, c2: 5, v: 'Telah menerima jumlah uang sebesar', s: ST.BODY_SM },
    ]);
    s.addRow(18, [
      { c: 2, v: `Rp${formatRupiah(telahDibayar)}`, s: ST.BODY_BOLD },
      { c: 3, c2: 5, v: `Rp${formatRupiah(total)}`, s: ST.BODY_BOLD },
    ]);
    s.addRow(18, [
      { c: 1, c2: 2, v: 'Bendahara Pengeluaran', s: ST.CENTER },
      { c: 3, c2: 5, v: 'Yang Menerima', s: ST.CENTER },
    ]);
    s.addRow(40, []);
    s.addRow(15, [
      { c: 1, c2: 2, v: bendaharaNama || '........................................', s: ST.CENTER_BOLD_UNDERLINE },
      { c: 3, c2: 5, v: peserta.nama || '-', s: ST.CENTER_BOLD_UNDERLINE },
    ]);
    s.addRow(18, [
      { c: 1, c2: 2, v: `NIP. ${bendaharaNip || '-'}`, s: ST.CENTER },
      { c: 3, c2: 5, v: `NIP. ${peserta.nip || '-'}`, s: ST.CENTER },
    ]);
    s.addRow(12, []);

    s.addRow(24, [{ c: 1, c2: 5, v: 'PERHITUNGAN SPD RAMPUNG', s: ST.TOP_THICK_CENTER_BOLD }]);
    s.addRow(16, [
      {
        c: 1,
        c2: 3,
        s: ST.BODY_SM,
        rich: [
          { t: 'Ditetapkan sejumlah      :   Rp.   ', sz: 8.5 },
          { t: formatRupiah(total), b: true, sz: 8.5 },
        ],
      },
    ]);
    s.addRow(16, [
      {
        c: 1,
        c2: 3,
        s: ST.BODY_SM,
        rich: [
          { t: 'Yang telah dibayar       :   Rp.   ', sz: 8.5 },
          { t: formatRupiah(telahDibayar), b: true, sz: 8.5 },
        ],
      },
    ]);
    s.addRow(18, [
      {
        c: 1,
        c2: 3,
        s: ST.BODY_SM,
        rich: [
          { t: 'Sisa kurang/lebih          :   Rp.   ', sz: 8.5 },
          { t: formatRupiah(sisa), b: true, sz: 8.5 },
        ],
      },
    ]);
    s.addRow(16, [{ c: 3, c2: 5, v: 'Pejabat Pembuat Komitmen', s: ST.CENTER }]);
    s.addRow(40, []);
    s.addRow(15, [{ c: 3, c2: 5, v: String(ppkNama || '-').toUpperCase(), s: ST.CENTER_BOLD_UNDERLINE }]);
    s.addRow(15, [{ c: 3, c2: 5, v: `NIP. ${ppkNip || '-'}`, s: ST.CENTER }]);
  });

  return s;
}

function buildNominatifSheet(props) {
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
  const s = createSheetBuilder('6. Daftar Nominatif', [5, 28, 19, 5.5, 14, 14, 9, 15, 21], { landscape: true });

  s.addRow(28, [{ c: 1, c2: 2, v: 'Pusat Pendidikan dan Pelatihan\nKementerian Luar Negeri', s: ST.CENTER }]);
  s.addRow(8, []);
  s.addRow(20, [{ c: 1, c2: 9, v: 'DAFTAR NOMINATIF BIAYA PERJALANAN DINAS', s: ST.TITLE }]);
  s.addRow(22, [
    {
      c: 1,
      c2: 9,
      v: `Dalam rangka ${suratTugas.perihal_nota || '-'}, di ${tujuanPerjalanan || '-'} pada tanggal ${formatRangeTanggal(suratTugas.tanggal_berangkat, suratTugas.tanggal_kembali)}`,
      s: ST.SUBTITLE,
    },
  ]);
  s.addRow(8, []);

  s.addRow(20, [
    { c: 1, r2: 1, v: 'No.', s: ST.TH_GRAY },
    { c: 2, r2: 1, v: 'Nama/NIP/Jabatan/Golongan', s: ST.TH_GRAY },
    { c: 3, c2: 8, v: 'Penerimaan', s: ST.TH_GRAY },
    { c: 9, r2: 1, v: 'Data Rekening', s: ST.TH_GRAY },
  ]);
  s.addRow(20, [
    { c: 3, v: 'Jenis', s: ST.TH_GRAY },
    { c: 4, v: 'hr', s: ST.TH_GRAY },
    { c: 5, v: 'Besaran', s: ST.TH_GRAY },
    { c: 6, v: 'Jumlah', s: ST.TH_GRAY },
    { c: 7, v: 'Persentase', s: ST.TH_GRAY },
    { c: 8, v: 'Total', s: ST.TH_GRAY },
  ]);

  computedRows.forEach(({ peg, items, total }, pegIdx) => {
    items.forEach((item, itemIdx) => {
      const cells = [];
      if (itemIdx === 0) {
        cells.push(
          { c: 1, r2: items.length - 1, v: pegIdx + 1, num: true, s: ST.TD_CENTER },
          {
            c: 2,
            r2: items.length - 1,
            v: `${peg.nama}\nNIP. ${peg.nip || '-'}\n${peg.jabatan || '-'}\n${formatPangkatGolongan(peg.pangkat, peg.golongan)}`,
            s: ST.TD,
          }
        );
      }

      cells.push(
        { c: 3, v: item.jenis || item.uraian || '-', s: ST.TD },
        { c: 4, v: item.jumlah_satuan ? Number(item.jumlah_satuan) : '', num: Boolean(item.jumlah_satuan), s: ST.TD_CENTER },
        { c: 5, v: item.besaran_idr > 0 ? item.besaran_idr : '', num: item.besaran_idr > 0, s: ST.TD_RP_MONEY },
        { c: 6, v: item.jumlah_idr > 0 ? item.jumlah_idr : '', num: item.jumlah_idr > 0, s: ST.TD_RP_MONEY },
        { c: 7, v: item.jumlah_idr > 0 ? `${item.persentase ?? 100}%` : '', s: ST.TD_CENTER }
      );

      if (itemIdx === 0) {
        cells.push(
          { c: 8, r2: items.length - 1, v: total, num: true, s: ST.TD_RP_MONEY_BOLD },
          {
            c: 9,
            r2: items.length - 1,
            v: `${peg.nama_rekening || peg.nama}\n${peg.no_rekening || '-'}\n${String(peg.kode_bank || '-').toUpperCase()}`,
            s: ST.TD_CENTER,
          }
        );
      }

      s.addRow(itemIdx === 0 && items.length === 1 ? 52 : 22, cells);
    });
  });

  s.addRow(22, [
    { c: 1, c2: 7, v: 'TOTAL', s: ST.TH_GRAY },
    { c: 8, v: grandTotal, num: true, s: ST.TH_GRAY_MONEY },
    { c: 9, v: '', s: ST.TH_GRAY },
  ]);
  s.addRow(18, []);
  s.addRow(15, [{ c: 1, c2: 3, v: 'Mengetahui/Menyetujui,', s: ST.CENTER }, { c: 7, c2: 9, v: `Jakarta, ${formatMonthYear(tanggalDoc)}`, s: ST.CENTER }]);
  s.addRow(15, [{ c: 1, c2: 3, v: 'Pejabat Pembuat Komitmen', s: ST.CENTER }, { c: 7, c2: 9, v: 'Yang membayarkan,', s: ST.CENTER }]);
  s.addRow(15, [{ c: 7, c2: 9, v: 'Bendahara Pengeluaran', s: ST.CENTER }]);
  s.addRow(38, []);
  s.addRow(15, [
    { c: 1, c2: 3, v: String(ppkNama || '-').toUpperCase(), s: ST.CENTER_BOLD_UNDERLINE },
    { c: 7, c2: 9, v: String(bendaharaNama || '........................................').toUpperCase(), s: ST.CENTER_BOLD_UNDERLINE },
  ]);
  s.addRow(15, [
    { c: 1, c2: 3, v: `NIP. ${ppkNip || '-'}`, s: ST.CENTER },
    { c: 7, c2: 9, v: `NIP. ${bendaharaNip || '-'}`, s: ST.CENTER },
  ]);

  return s;
}

// ── Assemble Genuine .xlsx Workbook ─────────────────────────────────────────
function buildXlsxBytes(sheets, logoAsset) {
  const entries = [];
  const contentOverrides = [
    '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
    '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
  ];
  const wbRels = [
    '<Relationship Id="rIdStyles" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>',
  ];
  const wbSheetsXml = [];

  let drawingCount = 0;
  let hasAnyLogo = false;

  sheets.forEach((sheet, idx) => {
    const sheetNum = idx + 1;
    const sheetHasDrawing = Boolean(logoAsset && sheet.drawings.length > 0);
    if (sheetHasDrawing) {
      hasAnyLogo = true;
      drawingCount += 1;
    }

    wbSheetsXml.push(`<sheet name="${xmlEsc(sheet.name)}" sheetId="${sheetNum}" r:id="rId${sheetNum}"/>`);
    wbRels.push(
      `<Relationship Id="rId${sheetNum}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${sheetNum}.xml"/>`
    );
    contentOverrides.push(
      `<Override PartName="/xl/worksheets/sheet${sheetNum}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`
    );

    entries.push({
      name: `xl/worksheets/sheet${sheetNum}.xml`,
      data: sheet.toXml({ isFirst: idx === 0, hasDrawing: sheetHasDrawing }),
    });

    if (sheetHasDrawing) {
      contentOverrides.push(
        `<Override PartName="/xl/drawings/drawing${drawingCount}.xml" ContentType="application/vnd.openxmlformats-officedocument.drawing+xml"/>`
      );
      entries.push({
        name: `xl/worksheets/_rels/sheet${sheetNum}.xml.rels`,
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/drawing" Target="../drawings/drawing${drawingCount}.xml"/>
</Relationships>`,
      });
      entries.push({
        name: `xl/drawings/drawing${drawingCount}.xml`,
        data: buildDrawingXml(sheet.drawings, logoAsset),
      });
      entries.push({
        name: `xl/drawings/_rels/drawing${drawingCount}.xml.rels`,
        data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="../media/logo.png"/>
</Relationships>`,
      });
    }
  });

  if (hasAnyLogo && logoAsset) {
    entries.push({ name: 'xl/media/logo.png', data: logoAsset.bytes });
  }

  entries.push(
    {
      name: '[Content_Types].xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="png" ContentType="image/png"/>
  ${contentOverrides.join('\n  ')}
</Types>`,
    },
    {
      name: '_rels/.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,
    },
    {
      name: 'xl/workbook.xml',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
  <sheets>${wbSheetsXml.join('')}</sheets>
</workbook>`,
    },
    {
      name: 'xl/_rels/workbook.xml.rels',
      data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  ${wbRels.join('\n  ')}
</Relationships>`,
    },
    {
      name: 'xl/styles.xml',
      data: buildStylesXml(),
    }
  );

  return buildZip(entries);
}

function triggerXlsxDownload(bytes, filename) {
  const blob = new Blob([bytes], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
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

export async function exportSuratTugasExcel({ activeDocument, commonProps, visibleRpdPegawaiIds = null }) {
  const needsLogo = activeDocument === 'st' || activeDocument === 'spd' || activeDocument === 'visum' || activeDocument === 'rpd';
  const logoAsset = needsLogo ? await fetchLogoBytes() : null;

  const builders = {
    st: () => buildSuratTugasSheet(commonProps),
    spd: () => buildSpdSheet(commonProps),
    lampiran: () => buildLampiranSpdSheet(commonProps),
    visum: () => buildVisumSheet(commonProps),
    rpd: () => buildRpdSheet(commonProps, visibleRpdPegawaiIds),
    nominatif: () => buildNominatifSheet(commonProps),
  };

  const sheet = (builders[activeDocument] || builders.st)();
  const bytes = buildXlsxBytes([sheet], logoAsset);
  const safeNumber = String(commonProps.nomorST || 'surat-tugas').replace(/[<>:"/\\|?*\u0000-\u001F]/g, '-');
  triggerXlsxDownload(bytes, `surat-tugas-${activeDocument}-${safeNumber}.xlsx`);
}

export async function exportAllSuratTugasExcel({ commonProps }) {
  const logoAsset = await fetchLogoBytes();
  const sheets = [
    buildSuratTugasSheet(commonProps),
    buildSpdSheet(commonProps),
    buildLampiranSpdSheet(commonProps),
    buildVisumSheet(commonProps),
    buildRpdSheet(commonProps, null),
    buildNominatifSheet(commonProps),
  ];

  const bytes = buildXlsxBytes(sheets, logoAsset);
  const safeNumber = String(commonProps.nomorST || 'surat-tugas').replace(/[<>:"/\\|?*\u0000-\u001F]/g, '-');
  triggerXlsxDownload(bytes, `paket-lengkap-surat-tugas-${safeNumber}.xlsx`);
}
