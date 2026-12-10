export const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

export function formatDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
  if (!match) return '-';

  const [, year, month, day] = match;
  return `${Number(day)} ${monthNames[Number(month) - 1]} ${year}`;
}

export function formatShortDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
  if (!match) return '-';

  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const [, year, month, day] = match;
  return `${day}-${shortMonths[Number(month) - 1]}-${year.slice(-2)}`;
}

export function spellNumber(value) {
  const words = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh'];
  return words[value] || String(value || '-');
}

export function formatPerihalTujuan(suratTugas = {}) {
  const baseRaw = suratTugas?.perihal_bawah || suratTugas?.perihal_nota || '';
  const base = String(baseRaw).trim().replace(/,+$/, '').trim();
  if (!base) return '-';

  const lokasiRaw = String(suratTugas?.tempat_tujuan || '').trim();
  if (!lokasiRaw || lokasiRaw === '-') return base;

  const isLuarNegeri = suratTugas?.kategori_perjalanan === 'LUAR_NEGERI';
  const negara = String(suratTugas?.negara_tujuan || '').trim();
  const lokasi = isLuarNegeri && negara && !lokasiRaw.toLowerCase().includes(negara.toLowerCase())
    ? `${lokasiRaw}, ${negara}`
    : lokasiRaw;

  const baseLower = base.toLowerCase();
  const lokasiLower = lokasi.toLowerCase();

  if (baseLower.includes(lokasiLower)) {
    return base;
  }

  if (/\bdi$/i.test(base)) {
    return `${base} ${lokasi}`;
  }

  if (/\bdi\s+\S+/i.test(base)) {
    return `${base}, ${lokasi}`;
  }

  return `${base} di ${lokasi}`;
}

function cleanFieldValue(value) {
  const s = String(value ?? '').trim();
  return s && s !== '-' ? s : '';
}

export function formatPangkatGolongan(pangkat, golongan, separator = ' / ') {
  const p = cleanFieldValue(pangkat);
  const g = cleanFieldValue(golongan);
  if (p && g) return `${p}${separator}${g}`;
  return p || g || '-';
}

export function formatPangkatGolonganSpd(pangkat, golongan) {
  const p = cleanFieldValue(pangkat);
  const g = cleanFieldValue(golongan);
  if (p && g) return `${p} (Gol. ${g})`;
  if (g) return `Gol. ${g}`;
  return p || '-';
}

export function formatKegiatanLampiran(suratTugas = {}, tujuanPerjalanan = '-', tanggalBerangkat = '-', tanggalKembali = '-') {
  const perihal = String(suratTugas?.perihal_nota || '').trim().replace(/,+$/, '').trim();
  if (!perihal) return '-';

  const lokasi = String(tujuanPerjalanan || suratTugas?.tempat_tujuan || '').trim();
  const hasLokasi = Boolean(lokasi) && lokasi !== '-';

  let tanggalText = '';
  const m1 = /^(\d{4})-(\d{2})-(\d{2})/.exec(suratTugas?.tanggal_berangkat || '');
  const m2 = /^(\d{4})-(\d{2})-(\d{2})/.exec(suratTugas?.tanggal_kembali || '');
  if (m1 && m2) {
    const [, y1, mo1, d1] = m1;
    const [, y2, mo2, d2] = m2;
    if (y1 === y2 && mo1 === mo2 && d1 === d2) {
      tanggalText = `${Number(d1)} ${monthNames[Number(mo1) - 1]} ${y1}`;
    } else if (y1 === y2 && mo1 === mo2) {
      tanggalText = `${Number(d1)} - ${Number(d2)} ${monthNames[Number(mo1) - 1]} ${y1}`;
    } else {
      tanggalText = `${Number(d1)} ${monthNames[Number(mo1) - 1]} ${y1} - ${Number(d2)} ${monthNames[Number(mo2) - 1]} ${y2}`;
    }
  } else if (tanggalBerangkat && tanggalBerangkat !== '-') {
    tanggalText = tanggalKembali && tanggalKembali !== '-' && tanggalKembali !== tanggalBerangkat
      ? `${tanggalBerangkat} - ${tanggalKembali}`
      : tanggalBerangkat;
  }

  let result = perihal;
  if (hasLokasi && !result.toLowerCase().includes(lokasi.toLowerCase())) {
    result += `, di ${lokasi}`;
  }
  if (tanggalText) {
    result += ` pada tanggal ${tanggalText}`;
  }
  return result;
}
