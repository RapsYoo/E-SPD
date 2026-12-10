import DOMPurify from 'dompurify';
import { formatDate, formatKegiatanLampiran, formatPangkatGolongan, formatPangkatGolonganSpd, formatPerihalTujuan, formatShortDate, spellNumber } from '@/Pages/SuratTugas/Partials/printHelpers';
import { calcRpdItemTotal, formatRupiah, terbilangRupiah } from '@/Utils/terbilang';

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatLongDate(value) {
  if (!value) return '-';
  const raw = typeof value === 'string' && value.includes('T') ? value.slice(0, 10) : value;
  const date = new Date(`${raw}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatMonthYear(value) {
  if (!value) {
    return new Date().toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
  }
  const raw = typeof value === 'string' && value.includes('T') ? value.slice(0, 10) : value;
  const d = new Date(`${raw}T00:00:00`);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

function formatRangeTanggal(start, end) {
  if (!start && !end) return '-';
  const parse = (val) => {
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
      if (d1.getDate() === d2.getDate()) {
        return `${d1.getDate()} ${monthYear}`;
      }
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

export function renderTemplateHtml(rawHtml, { scalars = {}, blocks = {} } = {}) {
  if (!rawHtml) return '';

  let html = String(rawHtml);
  html = html.replace(
    /<strong[^>]*>\s*Kepala Pusat Pendidikan dan Pelatihan\s*<\/strong>/gi,
    'Kepala Pusat Pendidikan dan Pelatihan',
  );
  ['pengirim_nota', 'nomor_nota', 'rentang_tanggal'].forEach((key) => {
    const token = `\\{\\{\\s*${key}\\s*\\}\\}`;
    html = html.replace(
      new RegExp(`<strong[^>]*>\\s*${token}\\s*<\\/strong>`, 'gi'),
      `{{${key}}}`,
    );
  });

  // Replace block tokens (optionally wrapped in a single <p>...</p>)
  Object.entries(blocks).forEach(([key, blockHtml]) => {
    const token = `\\{\\{\\s*${key}\\s*\\}\\}`;
    const wrappedRegex = new RegExp(`<p[^>]*>\\s*${token}\\s*<\\/p>`, 'gi');
    const bareRegex = new RegExp(token, 'gi');
    html = html.replace(wrappedRegex, blockHtml || '');
    html = html.replace(bareRegex, blockHtml || '');
  });

  // Replace scalar tokens with HTML-escaped values
  Object.entries(scalars).forEach(([key, value]) => {
    const regex = new RegExp(`\\{\\{\\s*${key}\\s*\\}\\}`, 'gi');
    html = html.replace(regex, escapeHtml(value ?? '-'));
  });

  return DOMPurify.sanitize(html, {
    ADD_TAGS: ['colgroup', 'col'],
    ADD_ATTR: [
      'style',
      'class',
      'colspan',
      'rowspan',
      'align',
      'valign',
      'width',
      'height',
      'data-align',
      'data-text-box',
      'data-width',
      'data-border',
      'data-bg',
      'data-padding',
      'data-tpl-frame',
    ],
  });
}

export function buildSuratTugasContext({
  suratTugas = {},
  pegawaiList = [],
  nomorST = '-',
  tanggalSurat = '-',
  tanggalBerangkat = '-',
  tanggalKembali = '-',
  tujuanPerjalanan = '-',
  tahunAnggaran = '-',
  kapusNama = null,
  kapusNip = null,
}) {
  const rentangTanggal = tanggalKembali && tanggalKembali !== '-' && tanggalKembali !== tanggalBerangkat
    ? `${tanggalBerangkat} s.d. ${tanggalKembali}`
    : tanggalBerangkat;

  const rowsHtml = pegawaiList.length > 0
    ? pegawaiList.map((pegawai, index) => `
      <tr>
        <td style="border:1px solid #0f172a;padding:6px;text-align:center;">${index + 1}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${escapeHtml(pegawai.nama || '-')}<br/>NIP. ${escapeHtml(pegawai.nip || '-')}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${escapeHtml(formatPangkatGolongan(pegawai.pangkat, pegawai.golongan))}</td>
        <td style="border:1px solid #0f172a;padding:6px;">${escapeHtml(pegawai.jabatan || '-')}</td>
      </tr>
    `).join('')
    : `<tr><td colspan="4" style="border:1px solid #0f172a;padding:8px;text-align:center;">Belum ada data personel.</td></tr>`;

  const tabelPegawai = `
    <table class="w-full table-fixed border-collapse text-[12px]" style="width:100%;border-collapse:collapse;font-size:12px;">
      <colgroup>
        <col style="width:8%" />
        <col style="width:36%" />
        <col style="width:28%" />
        <col style="width:28%" />
      </colgroup>
      <thead>
        <tr style="font-weight:bold;background-color:#ccebf7;-webkit-print-color-adjust:exact;print-color-adjust:exact;">
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">No</th>
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">Nama/NIP</th>
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">Pangkat/Golongan</th>
          <th style="border:1px solid #0f172a;padding:6px;text-align:center;">Jabatan</th>
        </tr>
      </thead>
      <tbody>${rowsHtml}</tbody>
    </table>
  `;

  return {
    scalars: {
      nomor_st: nomorST || '-',
      tanggal_surat: tanggalSurat || '-',
      tahun_anggaran: tahunAnggaran || '-',
      perihal: suratTugas.perihal_nota || '-',
      perihal_bawah: formatPerihalTujuan(suratTugas),
      jenis_sumber: suratTugas.sumber_asal === 'INTERNAL' ? 'Nota Dinas' : 'Undangan',
      pengirim_nota: suratTugas.pengirim_nota || '-',
      nomor_nota: suratTugas.nomor_nota || '-',
      tanggal_nota: formatDate(suratTugas.tanggal_nota),
      tujuan: tujuanPerjalanan || '-',
      tanggal_berangkat: tanggalBerangkat || '-',
      tanggal_kembali: tanggalKembali || '-',
      rentang_tanggal: rentangTanggal || '-',
      durasi_hari: suratTugas.durasi_hari || '-',
      kapus_nama: kapusNama || '..............................',
      kapus_nip: kapusNip || '..............................',
    },
    blocks: {
      tabel_pegawai: tabelPegawai,
    },
  };
}

export function buildSpdContext({
  suratTugas = {},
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
}) {
  const pegawaiMain = pegawaiList[0] || { nama: '-', nip: '-', pangkat: '-', golongan: '-', jabatan: '-' };
  const multiPegawai = pegawaiList.length > 1;
  const pengikutList = suratTugas.tampilkan_pengikut_spd ? pegawaiList.slice(1) : [];

  const pegawaiNama = multiPegawai ? `${pegawaiMain.nama}, dkk` : (pegawaiMain.nama || '-');
  const pegawaiNip = multiPegawai ? 'Terlampir' : `NIP. ${pegawaiMain.nip || '-'}`;
  const pegawaiPangkat = multiPegawai ? 'Terlampir' : formatPangkatGolonganSpd(pegawaiMain.pangkat, pegawaiMain.golongan);
  const pegawaiJabatan = multiPegawai ? 'Terlampir' : `${pegawaiMain.jabatan || '-'} / Pusat Pendidikan dan Pelatihan`;
  const tingkatBiaya = multiPegawai ? 'Terlampir' : `Tingkat ${suratTugas.tingkat_biaya_kode || '-'}`;
  const tujuanLengkap = `${tujuanPerjalanan || '-'}${suratTugas.no_setneg ? ` (Izin Setneg No: ${suratTugas.no_setneg})` : ''}`;
  const durasiTerbilang = `${suratTugas.durasi_hari || '-'} (${spellNumber(Number(suratTugas.durasi_hari))}) hari`;

  const daftarPengikut = pengikutList.length > 0
    ? pengikutList.map((p, idx) => `<p style="margin:0;">${idx + 1}. ${escapeHtml(p.nama)}</p>`).join('')
    : '<p style="margin:0;">1.<br/>2.<br/>3.<br/>4.<br/>5.</p>';

  const tabelSpd = `
    <table class="spd-table w-full table-fixed border-collapse border border-slate-900 text-[11px] leading-snug" style="width:100%;border-collapse:collapse;font-size:11px;">
      <colgroup>
        <col style="width:6%" />
        <col style="width:38%" />
        <col style="width:28%" />
        <col style="width:28%" />
      </colgroup>
      <tbody>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">1</td>
          <td style="border:1px solid #0f172a;padding:6px;">Pejabat Pembuat Komitmen</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;font-weight:bold;text-transform:uppercase;">${escapeHtml(ppkNama)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">2</td>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;">Nama/NIP Pegawai yang melaksanakan perjalanan dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(pegawaiNama)}</td>
        </tr>
        <tr>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(pegawaiNip)}</td>
        </tr>
        <tr>
          <td rowspan="3" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">3</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Pangkat dan Golongan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(pegawaiPangkat)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Jabatan/Instansi</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(pegawaiJabatan)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">c. Tingkat Biaya Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(tingkatBiaya)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">4</td>
          <td style="border:1px solid #0f172a;padding:6px;">Maksud Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(formatPerihalTujuan(suratTugas))}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">5</td>
          <td style="border:1px solid #0f172a;padding:6px;">Alat angkutan yang dipergunakan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(suratTugas.jenis_angkutan_nama || '-')}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">6</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Tempat berangkat</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(suratTugas.tempat_berangkat || '-')}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Tempat tujuan</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">${escapeHtml(tujuanLengkap)}</td>
        </tr>
        <tr>
          <td rowspan="3" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">7</td>
          <td style="border:1px solid #0f172a;padding:6px;">a. Lamanya Perjalanan Dinas</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">a. ${escapeHtml(durasiTerbilang)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">b. Tanggal Berangkat</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">b. ${escapeHtml(tanggalBerangkat)}</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">c. Tanggal harus kembali/tiba di tempat baru *)</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">c. ${escapeHtml(tanggalKembali)}</td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">8</td>
          <td style="border:1px solid #0f172a;padding:6px;">Pengikut: Nama</td>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;">Tanggal Lahir</td>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;">Keterangan</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;vertical-align:top;">${daftarPengikut}</td>
          <td style="border:1px solid #0f172a;padding:6px;"></td>
          <td style="border:1px solid #0f172a;padding:6px;"></td>
        </tr>
        <tr>
          <td rowspan="2" style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">9</td>
          <td style="border:1px solid #0f172a;padding:6px;">Pembebanan Anggaran</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;"></td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;">a. Instansi<br/>b. Akun</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">a. Pusat Pendidikan dan Pelatihan<br/>b.</td>
        </tr>
        <tr>
          <td style="border:1px solid #0f172a;padding:6px;text-align:center;font-weight:bold;">10</td>
          <td style="border:1px solid #0f172a;padding:6px;">Keterangan lain-lain</td>
          <td colspan="2" style="border:1px solid #0f172a;padding:6px;">Surat Tugas No. ${escapeHtml(nomorST)} tanggal ${escapeHtml(tanggalSurat)}</td>
        </tr>
      </tbody>
    </table>
  `;

  return {
    scalars: {
      nomor_spd: nomorSPD || '-',
      nomor_st: nomorST || '-',
      tanggal_surat: tanggalSurat || '-',
      tahun_anggaran: tahunAnggaran || '-',
      ppk_nama: ppkNama || '-',
      ppk_nip: ppkNip || '-',
      pegawai_utama_nama: pegawaiNama,
      pegawai_utama_nip: pegawaiNip,
      pegawai_utama_pangkat_golongan: pegawaiPangkat,
      pegawai_utama_jabatan: pegawaiJabatan,
      tingkat_biaya: tingkatBiaya,
      perihal: formatPerihalTujuan(suratTugas),
      perihal_bawah: formatPerihalTujuan(suratTugas),
      jenis_angkutan: suratTugas.jenis_angkutan_nama || '-',
      tempat_berangkat: suratTugas.tempat_berangkat || '-',
      tujuan_lengkap: tujuanLengkap,
      durasi_hari_terbilang: durasiTerbilang,
      tanggal_berangkat: tanggalBerangkat || '-',
      tanggal_kembali: tanggalKembali || '-',
    },
    blocks: {
      daftar_pengikut: daftarPengikut,
      tabel_spd: tabelSpd,
    },
  };
}

export function buildLampiranSpdContext({
  suratTugas = {},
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
}) {
  const rentangTanggal = tanggalKembali && tanggalKembali !== '-' && tanggalKembali !== tanggalBerangkat
    ? `${tanggalBerangkat} s.d ${tanggalKembali}`
    : tanggalBerangkat;

  const formattedSuratTugasNo = String(nomorST).toLowerCase().startsWith('surat tugas')
    ? `${nomorST} tanggal ${tanggalSurat}`
    : `Surat Tugas No. ${nomorST} tanggal ${tanggalSurat}`;

  const hasPerPegawaiTingkatBiaya = pegawaiList.some((p) => Boolean(p.tingkat_biaya_kode));
  const bodyRows = pegawaiList.length > 0
    ? pegawaiList.map((pegawai, index) => {
      const isFirst = index === 0;
      const pangkatGol = formatPangkatGolongan(pegawai.pangkat, pegawai.golongan);
      const tingkatBiayaDisplay = hasPerPegawaiTingkatBiaya
        ? (pegawai.tingkat_biaya_kode || suratTugas.tingkat_biaya_kode || '-')
        : (isFirst ? (suratTugas.tingkat_biaya_kode || '-') : 'idem');

      return `
        <tr>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${index + 1}</td>
          <td style="border:1px solid #000;padding:5px;text-align:left;">
            <div>${escapeHtml(pegawai.nama || '-')}</div>
            <div>NIP. ${escapeHtml(pegawai.nip || '-')}</div>
            <div>${escapeHtml(pegawai.jabatan || '-')}</div>
            <div>${escapeHtml(pangkatGol)}</div>
          </td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${escapeHtml(isFirst ? (suratTugas.tempat_berangkat || '-') : 'idem')}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${escapeHtml(tingkatBiayaDisplay)}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${escapeHtml(isFirst ? (suratTugas.jenis_angkutan_nama || '-') : 'idem')}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${escapeHtml(isFirst ? formattedSuratTugasNo : 'idem')}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${escapeHtml(isFirst ? formatShortDate(tanggalSuratRaw) : 'idem')}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${escapeHtml(formatShortDate(suratTugas.tanggal_berangkat))}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;white-space:nowrap;">${escapeHtml(formatShortDate(suratTugas.tanggal_kembali))}</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;">${escapeHtml(suratTugas.durasi_hari || '-')} Hari</td>
          <td style="border:1px solid #000;padding:4px;text-align:center;"></td>
        </tr>
      `;
    }).join('')
    : `<tr><td colspan="11" style="border:1px solid #000;padding:8px;text-align:center;">Belum ada data personel.</td></tr>`;

  const tabelLampiranSpd = `
    <table style="width:100%;table-layout:fixed;border-collapse:collapse;font-size:8.5px;text-align:center;">
      <colgroup>
        <col style="width:5%" /><col style="width:22%" /><col style="width:9%" /><col style="width:7%" />
        <col style="width:8%" /><col style="width:14%" /><col style="width:7%" /><col style="width:8%" />
        <col style="width:8%" /><col style="width:7%" /><col style="width:5%" />
      </colgroup>
      <thead>
        <tr style="font-weight:bold;">
          <th rowspan="2" style="border:1px solid #000;padding:4px;">No</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Nama Pelaksana SPD/NIP/Jabatan/Pangkat Golongan</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Tempat Kedudukan Asal</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Tingkat Biaya Perjalanan Dinas</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Alat Angkutan yang digunakan</th>
          <th colspan="2" style="border:1px solid #000;padding:4px;">Surat Tugas</th>
          <th colspan="2" style="border:1px solid #000;padding:4px;">Tanggal</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Lama dinas (hari)</th>
          <th rowspan="2" style="border:1px solid #000;padding:4px;">Ket</th>
        </tr>
        <tr style="font-weight:bold;">
          <th style="border:1px solid #000;padding:4px;">Nomor</th>
          <th style="border:1px solid #000;padding:4px;">Tanggal</th>
          <th style="border:1px solid #000;padding:4px;">Berangkat</th>
          <th style="border:1px solid #000;padding:4px;">Kembali</th>
        </tr>
      </thead>
      <tbody>${bodyRows}</tbody>
    </table>
  `;

  return {
    scalars: {
      nomor_spd: nomorSPD || '-',
      nomor_st: nomorST || '-',
      tanggal_surat: tanggalSurat || '-',
      perihal: formatKegiatanLampiran(suratTugas, tujuanPerjalanan, tanggalBerangkat, tanggalKembali),
      perihal_bawah: formatPerihalTujuan(suratTugas),
      rentang_tanggal: rentangTanggal || '-',
      tujuan: tujuanPerjalanan || '-',
      ppk_nama: ppkNama || '-',
      ppk_nip: ppkNip || '-',
    },
    blocks: {
      tabel_lampiran_spd: tabelLampiranSpd,
    },
  };
}

export function buildVisumContext({
  suratTugas = {},
  pegawai = null,
  tanggalBerangkat = '-',
  tanggalKembali = '-',
  tujuanPerjalanan = '-',
  ppkNama = '-',
  ppkNip = '-',
}) {
  const multiRoutes = suratTugas.is_multi_trip && Array.isArray(suratTugas.rute_perjalanan) && suratTugas.rute_perjalanan.length > 0
    ? suratTugas.rute_perjalanan
    : null;
  const asalKota = suratTugas.tempat_berangkat || '-';
  const firstDestination = multiRoutes ? (multiRoutes[0]?.tujuan || tujuanPerjalanan) : tujuanPerjalanan;
  const firstDepartDate = multiRoutes && multiRoutes[0]?.tanggal_berangkat
    ? formatDate(multiRoutes[0].tanggal_berangkat)
    : tanggalBerangkat;

  const sigBlock = `
    <div style="margin-top:26px;text-align:center;">
      <p style="margin:0;">( &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; )</p>
      <p style="margin:2px 0 0;">NIP. ____________________</p>
    </div>
  `;

  const legRows = ['II', 'III', 'IV', 'V'].map((nomor, legIdx) => {
    const leg = multiRoutes
      ? multiRoutes[legIdx]
      : legIdx === 0
        ? { tujuan: tujuanPerjalanan, tanggal_berangkat: null, tanggal_kembali: null }
        : null;
    const nextLeg = multiRoutes ? multiRoutes[legIdx + 1] : null;

    const tibaDi = leg ? (leg.tujuan || tujuanPerjalanan) : '____________________';
    const tglTiba = leg ? (multiRoutes ? formatDate(leg.tanggal_berangkat) : tanggalBerangkat) : '______________';
    const berangkatDari = leg ? (leg.tujuan || tujuanPerjalanan) : '______________';
    const keTujuan = leg ? (nextLeg ? (nextLeg.tujuan || asalKota) : asalKota) : '_____________________';
    const tglLanjut = leg ? (multiRoutes ? formatDate(nextLeg?.tanggal_berangkat || leg.tanggal_kembali) : tanggalKembali) : '______________';

    return `
      <tr>
        <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">${nomor}</td>
        <td style="border:1px solid #000;padding:6px;vertical-align:top;">
          <div>Tiba di : ${escapeHtml(tibaDi)}</div>
          <div>Pada tanggal : ${escapeHtml(tglTiba)}</div>
          <div>Kepala : ____________________</div>
          ${sigBlock}
        </td>
        <td style="border:1px solid #000;padding:6px;vertical-align:top;">
          <div>Berangkat dari : ${escapeHtml(berangkatDari)}</div>
          <div>Ke : ${escapeHtml(keTujuan)}</div>
          <div>Pada tanggal : ${escapeHtml(tglLanjut)}</div>
          <div>Kepala : ____________________</div>
          ${sigBlock}
        </td>
      </tr>
    `;
  }).join('');

  const tabelVisum = `
    <table style="width:100%;table-layout:fixed;border-collapse:collapse;font-size:9px;line-height:1.35;">
      <colgroup>
        <col style="width:6%" /><col style="width:47%" /><col style="width:47%" />
      </colgroup>
      <tbody>
        <tr>
          <td colspan="2" style="border:1px solid #000;padding:8px;text-align:center;vertical-align:middle;font-weight:bold;">
            ${escapeHtml(pegawai?.nama || '')}
          </td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>I. Berangkat dari : ${escapeHtml(asalKota)}</div>
            <div>Ke : ${escapeHtml(firstDestination)}</div>
            <div>Pada tanggal : ${escapeHtml(firstDepartDate)}</div>
            <div style="margin-top:8px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:36px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${escapeHtml(ppkNama)}</div>
            <div style="text-align:center;">NIP. ${escapeHtml(ppkNip)}</div>
          </td>
        </tr>
        ${legRows}
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">VI</td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>Tiba di : ${escapeHtml(asalKota)}</div>
            <div>Pada tanggal : ${escapeHtml(tanggalKembali)}</div>
            <div style="margin-top:10px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:32px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${escapeHtml(ppkNama)}</div>
            <div style="text-align:center;">NIP. ${escapeHtml(ppkNip)}</div>
          </td>
          <td style="border:1px solid #000;padding:6px;vertical-align:top;">
            <div>Telah diperiksa dengan keterangan bahwa perjalanan tersebut atas perintahnya dan semata-mata untuk kepentingan jabatan dalam waktu yang sesingkat-singkatnya.</div>
            <div style="margin-top:8px;text-align:center;">Pejabat Pembuat Komitmen</div>
            <div style="height:28px;"></div>
            <div style="text-align:center;font-weight:bold;text-decoration:underline;">${escapeHtml(ppkNama)}</div>
            <div style="text-align:center;">NIP. ${escapeHtml(ppkNip)}</div>
          </td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;">VII</td>
          <td colspan="2" style="border:1px solid #000;padding:6px;">Catatan Lain-lain:</td>
        </tr>
        <tr>
          <td style="border:1px solid #000;padding:6px;text-align:center;vertical-align:top;">VIII</td>
          <td colspan="2" style="border:1px solid #000;padding:6px;">PERHATIAN: PPK yang menerbitkan SPD, pegawai yang melakukan perjalanan dinas, para pejabat yang mengesahkan tanggal berangkat/tiba, serta bendahara pengeluaran bertanggung jawab berdasarkan peraturan-peraturan Keuangan negara apabila negara menderita rugi akibat kesalahan, kelalaian, dan kealpaannya.</td>
        </tr>
      </tbody>
    </table>
  `;

  return {
    scalars: {
      pegawai_nama: pegawai?.nama || '-',
      pegawai_nip: pegawai?.nip || '-',
      tempat_berangkat: asalKota,
      tujuan: tujuanPerjalanan || '-',
      tanggal_berangkat: tanggalBerangkat || '-',
      tanggal_kembali: tanggalKembali || '-',
      ppk_nama: ppkNama || '-',
      ppk_nip: ppkNip || '-',
    },
    blocks: {
      tabel_visum: tabelVisum,
    },
  };
}

export function buildRpdContext({
  suratTugas = {},
  peserta = {},
  nomorSPD = '-',
  ppkNama = '-',
  ppkNip = '-',
  bendaharaNama = null,
  bendaharaNip = null,
}) {
  const items = Array.isArray(peserta.rpd_items) ? peserta.rpd_items : [];
  const total = items.length > 0
    ? items.reduce((sum, item) => sum + (Number(item.jumlah) || calcRpdItemTotal(item)), 0)
    : Number(peserta.rpd_total) || 0;
  const telahDibayar = peserta.rpd_telah_dibayar !== null && peserta.rpd_telah_dibayar !== undefined
    ? Number(peserta.rpd_telah_dibayar)
    : total;
  const sisa = total - telahDibayar;
  const tanggalDoc = suratTugas.tanggal_rpd || suratTugas.tanggal_surat || suratTugas.tanggal_berangkat;

  const itemRows = items.length === 0
    ? `<tr><td colspan="4" style="border:1px solid #000;padding:16px;text-align:center;font-style:italic;color:#64748b;">Belum ada rincian komponen biaya untuk pegawai ini.</td></tr>`
    : items.map((item, idx) => {
      const rowJumlah = Number(item.jumlah) || calcRpdItemTotal(item);
      return `
        <tr>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;text-align:center;vertical-align:top;">${idx + 1}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;vertical-align:top;">${escapeHtml(item.uraian || item.jenis || '-')}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;font-family:monospace;font-size:10px;vertical-align:top;">${escapeHtml(formatPerincian(item))}</td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;padding:5px;font-family:monospace;vertical-align:top;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escapeHtml(formatRupiah(rowJumlah))}</span></div>
          </td>
        </tr>
      `;
    }).join('');

  const tabelRincianBiaya = `
    <table style="width:100%;border-collapse:collapse;border:1px solid #000;font-size:10.5px;">
      <thead>
        <tr style="text-align:center;font-weight:bold;">
          <th style="width:36px;border:1px solid #000;padding:6px;">No.</th>
          <th style="border:1px solid #000;padding:6px;">Uraian/Keterangan</th>
          <th style="width:42%;border:1px solid #000;padding:6px;">Perincian Biaya</th>
          <th style="width:18%;border:1px solid #000;padding:6px;">Jumlah</th>
        </tr>
      </thead>
      <tbody>
        ${itemRows}
        <tr>
          <td style="border-left:1px solid #000;border-right:1px solid #000;height:28px;"></td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;"></td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;"></td>
          <td style="border-left:1px solid #000;border-right:1px solid #000;"></td>
        </tr>
        <tr style="font-weight:bold;">
          <td colspan="3" style="border:1px solid #000;padding:6px;text-align:right;">Jumlah</td>
          <td style="border:1px solid #000;padding:6px;font-family:monospace;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escapeHtml(formatRupiah(total))}</span></div>
          </td>
        </tr>
        <tr>
          <td colspan="4" style="border:1px solid #000;padding:6px;text-align:center;">
            <strong>Terbilang :</strong> <em>${escapeHtml(terbilangRupiah(total))}</em>
          </td>
        </tr>
      </tbody>
    </table>
  `;

  return {
    scalars: {
      nomor_spd: nomorSPD || suratTugas.nomor_spd || '[Belum diisi TU]',
      tanggal_rpd: formatLongDate(tanggalDoc),
      peserta_nama: peserta.nama || '-',
      peserta_nip: peserta.nip || '-',
      rpd_total: formatRupiah(total),
      rpd_terbilang: terbilangRupiah(total),
      rpd_telah_dibayar: formatRupiah(telahDibayar),
      rpd_sisa: formatRupiah(sisa),
      bendahara_nama: bendaharaNama || '........................................',
      bendahara_nip: bendaharaNip || '-',
      ppk_nama: ppkNama || '-',
      ppk_nip: ppkNip || '-',
    },
    blocks: {
      tabel_rincian_biaya: tabelRincianBiaya,
    },
  };
}

export function buildNominatifContext({
  suratTugas = {},
  pegawaiList = [],
  tujuanPerjalanan = '-',
  ppkNama = '-',
  ppkNip = '-',
  bendaharaNama = null,
  bendaharaNip = null,
}) {
  const tanggalDoc = suratTugas.tanggal_rpd || suratTugas.tanggal_surat || suratTugas.tanggal_berangkat;

  const computedRows = pegawaiList.map((peg) => {
    const rawItems = Array.isArray(peg.rpd_items) && peg.rpd_items.length > 0
      ? peg.rpd_items
      : [{ jenis: '-', jumlah_satuan: '', besaran: 0, jumlah: 0, persentase: 100 }];

    const items = rawItems.map((it) => {
      const jumlah = Number(it.jumlah) || calcRpdItemTotal(it);
      const besaranIdr = it.mata_uang === 'USD'
        ? Math.round((Number(it.besaran) || 0) * (Number(it.kurs) || 1))
        : Number(it.besaran) || 0;
      return { ...it, besaran_idr: besaranIdr, jumlah_idr: jumlah };
    });

    const total = items.reduce((sum, it) => sum + it.jumlah_idr, 0);
    return { peg, items, total };
  });

  const grandTotal = computedRows.reduce((sum, row) => sum + row.total, 0);

  const bodyHtml = computedRows.map(({ peg, items, total }, pegIdx) => (
    items.map((item, itemIdx) => {
      const bottomBorder = itemIdx === items.length - 1 ? 'border-bottom:1px solid #000;' : 'border-bottom:0;';
      const midBorder = `border-left:1px solid #000;border-right:1px solid #000;border-top:0;${bottomBorder}`;
      return `
      <tr>
        ${itemIdx === 0 ? `
          <td rowspan="${items.length}" style="border:1px solid #000;padding:5px;text-align:center;vertical-align:middle;">${pegIdx + 1}</td>
          <td rowspan="${items.length}" style="border:1px solid #000;padding:5px;vertical-align:top;">
            <div style="font-weight:600;">${escapeHtml(peg.nama || '-')}</div>
            <div>NIP. ${escapeHtml(peg.nip || '-')}</div>
            <div>${escapeHtml(peg.jabatan || '-')}</div>
            <div>${escapeHtml(formatPangkatGolongan(peg.pangkat, peg.golongan))}</div>
          </td>
        ` : ''}
        <td style="${midBorder}padding:4px;">${escapeHtml(item.jenis || item.uraian || '-')}</td>
        <td style="${midBorder}padding:4px;text-align:center;font-family:monospace;">${escapeHtml(item.jumlah_satuan || '')}</td>
        <td style="${midBorder}padding:4px;font-family:monospace;">
          ${item.besaran_idr > 0 ? `<div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escapeHtml(formatRupiah(item.besaran_idr))}</span></div>` : ''}
        </td>
        <td style="${midBorder}padding:4px;font-family:monospace;">
          ${item.jumlah_idr > 0 ? `<div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escapeHtml(formatRupiah(item.jumlah_idr))}</span></div>` : ''}
        </td>
        <td style="${midBorder}padding:4px;text-align:center;font-family:monospace;">${item.jumlah_idr > 0 ? `${escapeHtml(item.persentase ?? 100)}%` : ''}</td>
        ${itemIdx === 0 ? `
          <td rowspan="${items.length}" style="border:1px solid #000;padding:5px;vertical-align:middle;font-family:monospace;font-weight:600;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escapeHtml(formatRupiah(total))}</span></div>
          </td>
          <td rowspan="${items.length}" style="border:1px solid #000;padding:5px;text-align:center;vertical-align:top;">
            <div style="font-weight:500;">${escapeHtml(peg.nama_rekening || peg.nama || '-')}</div>
            <div style="font-family:monospace;">${escapeHtml(peg.no_rekening || '-')}</div>
            <div style="text-transform:uppercase;">${escapeHtml(peg.kode_bank || '-')}</div>
          </td>
        ` : ''}
      </tr>
    `;
    }).join('')
  )).join('');

  const tabelNominatif = `
    <table style="width:100%;border-collapse:collapse;border:1px solid #000;font-size:9.5px;">
      <thead>
        <tr style="background:#e2e8f0;text-align:center;font-weight:bold;">
          <th rowspan="2" style="width:32px;border:1px solid #000;padding:5px;">No.</th>
          <th rowspan="2" style="width:21%;border:1px solid #000;padding:5px;">Nama/NIP/Jabatan/Golongan</th>
          <th colspan="6" style="border:1px solid #000;padding:4px;">Penerimaan</th>
          <th rowspan="2" style="width:15%;border:1px solid #000;padding:5px;">Data Rekening</th>
        </tr>
        <tr style="background:#e2e8f0;text-align:center;font-weight:bold;">
          <th style="border:1px solid #000;padding:4px;">Jenis</th>
          <th style="width:32px;border:1px solid #000;padding:4px;">hr</th>
          <th style="width:11%;border:1px solid #000;padding:4px;">Besaran</th>
          <th style="width:11%;border:1px solid #000;padding:4px;">Jumlah</th>
          <th style="width:56px;border:1px solid #000;padding:4px;">Persentase</th>
          <th style="width:12%;border:1px solid #000;padding:4px;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${bodyHtml}
        <tr style="background:#e2e8f0;font-weight:bold;">
          <td colspan="7" style="border:1px solid #000;padding:6px;text-align:center;text-transform:uppercase;">TOTAL</td>
          <td style="border:1px solid #000;padding:6px;font-family:monospace;">
            <div style="display:flex;justify-content:space-between;"><span>Rp</span><span>${escapeHtml(formatRupiah(grandTotal))}</span></div>
          </td>
          <td style="border:1px solid #000;"></td>
        </tr>
      </tbody>
    </table>
  `;

  return {
    scalars: {
      perihal: suratTugas.perihal_nota || '-',
      perihal_bawah: formatPerihalTujuan(suratTugas),
      tujuan: tujuanPerjalanan || '-',
      rentang_tanggal_ringkas: formatRangeTanggal(suratTugas.tanggal_berangkat, suratTugas.tanggal_kembali),
      bulan_tahun_dokumen: formatMonthYear(tanggalDoc),
      grand_total: formatRupiah(grandTotal),
      ppk_nama: ppkNama || '-',
      ppk_nip: ppkNip || '-',
      bendahara_nama: bendaharaNama || '........................................',
      bendahara_nip: bendaharaNip || '-',
    },
    blocks: {
      tabel_nominatif: tabelNominatif,
    },
  };
}

export function buildPengeluaranRiilContext({ suratTugas = {}, pegawai = {} }) {
  const tujuan = [
    suratTugas.tempat_tujuan,
    suratTugas.kategori_perjalanan === 'LUAR_NEGERI' ? suratTugas.negara_tujuan : null,
  ].filter(Boolean).join(', ') || '-';

  const defaultItems = [
    'Tiket/transportasi perjalanan dinas',
    'Transportasi lokal',
    'Penginapan',
    'Pengeluaran lainnya',
    '',
    '',
  ];

  const tabelPengeluaranRiil = `
    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <thead>
        <tr style="text-align:center;font-weight:bold;">
          <th style="width:40px;border:1px solid #000;padding:6px;">No.</th>
          <th style="border:1px solid #000;padding:6px;">Uraian Pengeluaran</th>
          <th style="width:140px;border:1px solid #000;padding:6px;">Jumlah (Rp)</th>
          <th style="width:140px;border:1px solid #000;padding:6px;">Keterangan</th>
        </tr>
      </thead>
      <tbody>
        ${defaultItems.map((item, idx) => `
          <tr style="height:36px;">
            <td style="border:1px solid #000;padding:6px;text-align:center;">${idx + 1}</td>
            <td style="border:1px solid #000;padding:6px;">${escapeHtml(item)}</td>
            <td style="border:1px solid #000;padding:6px;"></td>
            <td style="border:1px solid #000;padding:6px;"></td>
          </tr>
        `).join('')}
        <tr style="height:36px;font-weight:bold;">
          <td colspan="2" style="border:1px solid #000;padding:6px;text-align:right;">Jumlah</td>
          <td style="border:1px solid #000;padding:6px;"></td>
          <td style="border:1px solid #000;padding:6px;"></td>
        </tr>
      </tbody>
    </table>
  `;

  return {
    scalars: {
      pegawai_nama: pegawai.nama || '-',
      pegawai_nip: pegawai.nip || '-',
      pegawai_pangkat: pegawai.pangkat || '-',
      pegawai_golongan: pegawai.golongan || '-',
      pegawai_jabatan: pegawai.jabatan || '-',
      pegawai_unit_kerja: pegawai.unit_kerja || '-',
      nomor_st: suratTugas.nomor_st || '-',
      nomor_spd: suratTugas.nomor_spd || '-',
      perihal: suratTugas.perihal_nota || '-',
      perihal_bawah: formatPerihalTujuan(suratTugas),
      tujuan,
      tanggal_berangkat: formatLongDate(suratTugas.tanggal_berangkat),
      tanggal_kembali: formatLongDate(suratTugas.tanggal_kembali),
      ppk_nama: suratTugas.ppk_nama_snapshot || '..............................',
      ppk_nip: suratTugas.ppk_nip_snapshot || '____________________',
    },
    blocks: {
      tabel_pengeluaran_riil: tabelPengeluaranRiil,
    },
  };
}

export function buildSamplePreviewContext(jenis) {
  const sampleSuratTugas = {
    perihal_nota: 'Rapat Koordinasi Kurikulum Pendidikan dan Pelatihan Diplomatik Tahun 2026',
    sumber_asal: 'INTERNAL',
    pengirim_nota: 'Sekretariat Pusat Pendidikan dan Pelatihan',
    nomor_nota: 'ND-0124/PD/04/2026/11',
    tanggal_nota: '2026-04-10',
    nomor_st: 'ST/0089/PD/04/2026/11',
    nomor_spd: 'SPD/0089/PD/04/2026/11',
    tanggal_surat: '2026-04-12',
    tanggal_rpd: '2026-04-12',
    tanggal_berangkat: '2026-04-15',
    tanggal_kembali: '2026-04-17',
    durasi_hari: 3,
    tempat_berangkat: 'Jakarta',
    tempat_tujuan: 'Bandung',
    kategori_perjalanan: 'DALAM_NEGERI',
    tingkat_biaya_kode: 'C',
    jenis_angkutan_nama: 'Kereta Api / Kendaraan Dinas',
    ppk_nama_snapshot: 'Drs. Hendra Wijaya, M.Si.',
    ppk_nip_snapshot: '197504122000031002',
  };

  const samplePegawaiList = [
    {
      id: 1,
      nama: 'Budi Santoso, S.Sos., M.A.',
      nip: '198205142008011005',
      pangkat: 'Pembina',
      golongan: 'IV/a',
      jabatan: 'Analis Kebijakan Ahli Madya',
      unit_kerja: 'Pusat Pendidikan dan Pelatihan',
      nama_rekening: 'Budi Santoso',
      no_rekening: '1234567890',
      kode_bank: 'BNI',
      rpd_items: [
        { uraian: 'Uang Harian (Bandung)', jenis: 'Uang Harian', jumlah_satuan: 3, satuan: 'Hari', persentase: 100, besaran: 430000, mata_uang: 'IDR', jumlah: 1290000 },
        { uraian: 'Biaya Penginapan', jenis: 'Penginapan', jumlah_satuan: 2, satuan: 'Malam', persentase: 100, besaran: 950000, mata_uang: 'IDR', jumlah: 1900000 },
      ],
      rpd_total: 3190000,
      rpd_telah_dibayar: 3190000,
    },
    {
      id: 2,
      nama: 'Siti Rahmawati, S.IP.',
      nip: '199008212015032004',
      pangkat: 'Penata',
      golongan: 'III/c',
      jabatan: 'Pranata Humas Ahli Muda',
      unit_kerja: 'Pusat Pendidikan dan Pelatihan',
      nama_rekening: 'Siti Rahmawati',
      no_rekening: '0987654321',
      kode_bank: 'BRI',
      rpd_items: [
        { uraian: 'Uang Harian (Bandung)', jenis: 'Uang Harian', jumlah_satuan: 3, satuan: 'Hari', persentase: 100, besaran: 430000, mata_uang: 'IDR', jumlah: 1290000 },
        { uraian: 'Biaya Penginapan', jenis: 'Penginapan', jumlah_satuan: 2, satuan: 'Malam', persentase: 100, besaran: 750000, mata_uang: 'IDR', jumlah: 1500000 },
      ],
      rpd_total: 2790000,
      rpd_telah_dibayar: 2790000,
    },
  ];

  const base = {
    suratTugas: sampleSuratTugas,
    pegawaiList: samplePegawaiList,
    nomorST: sampleSuratTugas.nomor_st,
    nomorSPD: sampleSuratTugas.nomor_spd,
    tanggalSurat: formatDate(sampleSuratTugas.tanggal_surat),
    tanggalSuratRaw: sampleSuratTugas.tanggal_surat,
    tanggalBerangkat: formatDate(sampleSuratTugas.tanggal_berangkat),
    tanggalKembali: formatDate(sampleSuratTugas.tanggal_kembali),
    tujuanPerjalanan: sampleSuratTugas.tempat_tujuan,
    tahunAnggaran: '2026',
    kapusNama: 'Dr. Ahmad Fauzi, M.A.',
    kapusNip: '196910051996031001',
    ppkNama: sampleSuratTugas.ppk_nama_snapshot,
    ppkNip: sampleSuratTugas.ppk_nip_snapshot,
    bendaharaNama: 'Rina Kusuma, S.E.',
    bendaharaNip: '198603182010122003',
  };

  switch (jenis) {
    case 'surat_tugas':
      return buildSuratTugasContext(base);
    case 'spd':
      return buildSpdContext(base);
    case 'lampiran_spd':
      return buildLampiranSpdContext(base);
    case 'visum':
      return buildVisumContext({ ...base, pegawai: samplePegawaiList[0] });
    case 'rpd':
      return buildRpdContext({ ...base, peserta: samplePegawaiList[0] });
    case 'nominatif':
      return buildNominatifContext(base);
    case 'pengeluaran_riil':
      return buildPengeluaranRiilContext({ suratTugas: sampleSuratTugas, pegawai: samplePegawaiList[0] });
    default:
      return { scalars: {}, blocks: {} };
  }
}

export const TEMPLATE_DOCUMENT_STYLES = `
  .tpl-rendered-document {
    font-family: Arial, "Helvetica Neue", Helvetica, sans-serif;
    color: #000;
    line-height: 1.5;
    font-size: 13px;
  }
  .tpl-rendered-document p {
    margin: 0.35rem 0;
  }
  .tpl-rendered-document h1 { font-size: 1.35rem; font-weight: 700; margin: 0.5rem 0; }
  .tpl-rendered-document h2 { font-size: 1.15rem; font-weight: 700; margin: 0.45rem 0; }
  .tpl-rendered-document h3 { font-size: 1rem; font-weight: 700; margin: 0.4rem 0; }
  .tpl-rendered-document::after {
    content: "";
    display: table;
    clear: both;
  }
  .tpl-rendered-document img {
    height: auto;
    max-width: 100%;
    object-fit: contain;
  }
  .tpl-rendered-document img:not([width]):not([style*="width"]) {
    max-height: 8.5rem;
    width: auto;
  }
  .tpl-rendered-document .tpl-text-box {
    box-sizing: border-box;
    clear: both;
  }
  .tpl-rendered-document .tpl-text-box > :first-child {
    margin-top: 0;
  }
  .tpl-rendered-document .tpl-text-box > :last-child {
    margin-bottom: 0;
  }
  .tpl-rendered-document .tpl-page-frame {
    box-sizing: border-box;
  }
  .tpl-rendered-document ol {
    list-style-type: decimal;
    padding-left: 1.5rem;
    margin: 0.35rem 0;
  }
  .tpl-rendered-document ul {
    list-style-type: disc;
    padding-left: 1.5rem;
    margin: 0.35rem 0;
  }
  .tpl-rendered-document hr {
    border: 0;
    border-top: 2px solid #000;
    margin: 0.9rem 0;
  }
  .tpl-rendered-document table {
    width: 100%;
    border-collapse: collapse;
    margin: 0.55rem 0;
  }
  .tpl-rendered-document table:not(.tpl-layout-table) td,
  .tpl-rendered-document table:not(.tpl-layout-table) th {
    border: 1px solid #0f172a;
    padding: 0.35rem 0.45rem;
    vertical-align: top;
  }
  .tpl-rendered-document table.tpl-layout-table {
    table-layout: fixed;
    width: 100%;
    border: 0 !important;
  }
  .tpl-rendered-document table.tpl-layout-table td,
  .tpl-rendered-document table.tpl-layout-table th {
    border: 0 !important;
    padding: 0.15rem 0.35rem !important;
    vertical-align: top;
  }
    vertical-align: top;
  }
`;
