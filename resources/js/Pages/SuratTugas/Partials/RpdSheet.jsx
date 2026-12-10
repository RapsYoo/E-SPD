import React, { useState } from 'react';
import { calcRpdItemTotal, formatRupiah, terbilangRupiah } from '@/Utils/terbilang';
import { buildRpdContext, renderTemplateHtml } from '@/Utils/templateRenderer';

function formatLongDate(value) {
  if (!value) return '-';
  const raw = typeof value === 'string' && value.includes('T') ? value.slice(0, 10) : value;
  const date = new Date(`${raw}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

function formatMonthYear(value) {
  if (!value) return '';
  const raw = typeof value === 'string' && value.includes('T') ? value.slice(0, 10) : value;
  const date = new Date(`${raw}T00:00:00`);
  return Number.isNaN(date.getTime())
    ? value
    : date.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

function renderPerincian(item) {
  const qty = Number(item.jumlah_satuan) || 0;
  const satuan = item.satuan || 'Hari';
  const pct = Number(item.persentase ?? 100);
  const besaran = Number(item.besaran) || 0;

  if (item.mata_uang === 'USD') {
    const kurs = Number(item.kurs) || 0;
    return (
      <div className="space-y-0.5 tabular-nums">
        <div className="grid grid-cols-[18px_42px_14px_36px_14px_18px_1fr] items-baseline gap-x-0.5">
          <span className="text-right">{qty}</span>
          <span>{satuan}</span>
          <span className="text-center">x</span>
          <span className="text-right">{pct}%</span>
          <span className="text-center">x</span>
          <span>$</span>
          <span className="text-right">{formatRupiah(besaran)}</span>
        </div>
        <div className="text-right text-[9pt] text-slate-700">x Kurs {formatRupiah(kurs)}</div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-[18px_42px_14px_36px_14px_18px_1fr] items-baseline gap-x-0.5 tabular-nums">
      <span className="text-right">{qty}</span>
      <span>{satuan}</span>
      <span className="text-center">x</span>
      <span className="text-right">{pct}%</span>
      <span className="text-center">x</span>
      <span>Rp</span>
      <span className="text-right">{formatRupiah(besaran)}</span>
    </div>
  );
}

export default function RpdSheet({
  suratTugas,
  pegawaiList = [],
  nomorSPD,
  ppkNama,
  ppkNip,
  bendaharaNama,
  bendaharaNip,
  customTemplate = null,
  isActive,
  forceShowAll = false,
}) {
  const [selectedId, setSelectedId] = useState(pegawaiList[0]?.id || null);
  const [showAll, setShowAll] = useState(false);

  if (!isActive) return null;

  const activeList = forceShowAll || showAll
    ? pegawaiList
    : pegawaiList.filter((p) => Number(p.id) === Number(selectedId || pegawaiList[0]?.id));

  const tanggalDoc = suratTugas.tanggal_rpd || suratTugas.tanggal_surat || suratTugas.tanggal_berangkat;

  return (
    <div className="space-y-4">
      {pegawaiList.length > 1 && (
        <div className="no-print flex flex-wrap items-center gap-1.5 rounded-xl bg-white border border-slate-200 p-2">
          <span className="px-2 text-[11px] font-bold text-slate-500">Pilih Pegawai:</span>
          {pegawaiList.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setShowAll(false);
                setSelectedId(p.id);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                !showAll && Number(selectedId || pegawaiList[0]?.id) === Number(p.id)
                  ? 'bg-[#0F2C59] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {p.nama}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
              showAll ? 'bg-[#0F2C59] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Semua ({pegawaiList.length})
          </button>
        </div>
      )}

      {activeList.map((peserta) => {
        if (customTemplate?.konten_html) {
          const renderedHtml = renderTemplateHtml(
            customTemplate.konten_html,
            buildRpdContext({
              suratTugas,
              peserta,
              nomorSPD,
              ppkNama,
              ppkNip,
              bendaharaNama,
              bendaharaNip,
            })
          );

          return (
            <div
              key={peserta.id}
              className={`print-sheet-rpd mx-auto w-full ${
                customTemplate.orientasi === 'landscape' ? 'max-w-[297mm]' : 'max-w-[210mm]'
              } border border-slate-300 bg-white px-8 py-7 shadow text-[11px] leading-snug text-black`}
            >
              <div className="tpl-rendered-document" dangerouslySetInnerHTML={{ __html: renderedHtml }} />
            </div>
          );
        }

        const items = Array.isArray(peserta.rpd_items) ? peserta.rpd_items : [];
        const total = items.length > 0
          ? items.reduce((sum, item) => sum + (Number(item.jumlah) || calcRpdItemTotal(item)), 0)
          : Number(peserta.rpd_total) || 0;

        const telahDibayar = peserta.rpd_telah_dibayar !== null && peserta.rpd_telah_dibayar !== undefined
          ? Number(peserta.rpd_telah_dibayar)
          : total;
        const sisa = total - telahDibayar;

        return (
          <div
            key={peserta.id}
            data-pegawai-id={peserta.id}
            className="print-sheet-rpd mx-auto w-full max-w-[210mm] border border-slate-300 bg-white px-8 py-7 shadow text-[11px] leading-snug text-black"
          >
            <header className="mb-5">
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start">
                <div aria-hidden="true" />
                <img
                  src="/images/kemlu-logo-surat.png?v=3"
                  alt="Lambang Kementerian Luar Negeri Republik Indonesia"
                  className="mx-auto h-[25mm] w-auto object-contain"
                />
                <div className="w-full max-w-[76mm] -mr-[8mm] justify-self-end text-left text-[6px] leading-tight uppercase tracking-tight text-black">
                  <p className="whitespace-nowrap font-semibold">LAMPIRAN II</p>
                  <p className="whitespace-nowrap">PERATURAN MENTERI KEUANGAN REPUBLIK INDONESIA</p>
                  <p className="whitespace-nowrap">NOMOR 113/PMK.05/2012</p>
                  <p className="whitespace-nowrap">TENTANG</p>
                  <p className="whitespace-nowrap">PERJALANAN DINAS DALAM NEGERI BAGI PEJABAT NEGARA,</p>
                  <p className="whitespace-nowrap">PEGAWAI NEGERI, DAN PEGAWAI TIDAK TETAP</p>
                </div>
              </div>

              <h2 className="mt-3 text-center text-[13px] font-bold tracking-wide uppercase">
                RINCIAN BIAYA PERJALANAN DINAS
              </h2>
            </header>

            <div className="mb-3 pl-[5%] grid grid-cols-[175px_14px_1fr] gap-y-0.5 text-[11px]">
              <span>Lampiran SPD Nomor</span>
              <span>:</span>
              <span className="font-medium">{nomorSPD || '[Belum diisi TU]'}</span>

              <span>Tanggal</span>
              <span>:</span>
              <span>{formatLongDate(tanggalDoc)}</span>
            </div>

            <table className="w-full table-fixed border-collapse border border-black text-[10pt]">
              <colgroup>
                <col className="w-[5%]" />
                <col className="w-[46%]" />
                <col className="w-[33%]" />
                <col className="w-[16%]" />
              </colgroup>
              <thead>
                <tr className="text-center font-bold">
                  <th className="border border-black px-2 py-2">No.</th>
                  <th className="border border-black px-2 py-2">Uraian/Keterangan</th>
                  <th className="border border-black px-2 py-2">Perincian Biaya</th>
                  <th className="border border-black px-2 py-2">Jumlah</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="border border-black px-3 py-6 text-center italic text-slate-500">
                      Belum ada rincian komponen biaya untuk pegawai ini.
                    </td>
                  </tr>
                ) : (
                  items.map((item, idx) => {
                    const rowJumlah = Number(item.jumlah) || calcRpdItemTotal(item);
                    return (
                      <tr key={idx} className="align-top">
                        <td className="border-x border-black px-2 py-1.5 text-center">{idx + 1}</td>
                        <td className="border-x border-black px-2 py-1.5">{item.uraian || item.jenis || '-'}</td>
                        <td className="border-x border-black px-2 py-1.5">
                          {renderPerincian(item)}
                        </td>
                        <td className="border-x border-black px-2 py-1.5">
                          <div className="grid grid-cols-[auto_1fr] gap-x-1">
                            <span>Rp</span>
                            <span className="text-right">{formatRupiah(rowJumlah)}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
                <tr>
                  <td className="border-x border-black h-8"></td>
                  <td className="border-x border-black"></td>
                  <td className="border-x border-black"></td>
                  <td className="border-x border-black"></td>
                </tr>
                <tr className="font-bold border-t border-black">
                  <td colSpan={3} className="border border-black px-2 py-1.5 text-right">Jumlah</td>
                  <td className="border border-black px-2 py-1.5">
                    <div className="grid grid-cols-[auto_1fr] gap-x-1">
                      <span>Rp</span>
                      <span className="text-right">{formatRupiah(total)}</span>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={4} className="border border-black px-2 py-1.5 text-center">
                    <span className="font-semibold">Terbilang :</span>{' '}
                    <span className="italic font-normal">{terbilangRupiah(total)}</span>
                  </td>
                </tr>
              </tbody>
            </table>

            <div className="mx-[5%] mt-5 grid grid-cols-2 gap-4 text-[11px]">
              <div className="text-left">
                <p className="mt-4">Telah dibayar sejumlah</p>
                <p className="font-bold font-mono">Rp{formatRupiah(telahDibayar)}</p>
                <div className="mt-4 text-center">
                  <p>Bendahara Pengeluaran</p>
                  <div className="h-14" />
                  <p className="font-bold underline">{bendaharaNama || '........................................'}</p>
                  <p>NIP. {bendaharaNip || '-'}</p>
                </div>
              </div>

              <div className="text-left">
                <p className="flex justify-between gap-2">
                  <span>Jakarta,</span>
                  <span className="text-right">{formatMonthYear(tanggalDoc)}</span>
                </p>
                <p>Telah menerima jumlah uang sebesar</p>
                <p className="font-bold font-mono">Rp{formatRupiah(total)}</p>
                <div className="mt-4 text-center">
                  <p>Yang Menerima</p>
                  <div className="h-14" />
                  <p className="font-bold underline">{peserta.nama}</p>
                  <p>NIP. {peserta.nip || '-'}</p>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t-2 border-black pt-3">
              <h3 className="text-center text-[11.5px] font-bold uppercase tracking-wide mb-3">
                PERHITUNGAN SPD RAMPUNG
              </h3>

              <div className="grid grid-cols-[170px_12px_30px_120px] gap-y-1 text-[11px] mb-4">
                <span>Ditetapkan sejumlah</span>
                <span>:</span>
                <span>Rp.</span>
                <span className="text-right font-mono font-semibold">{formatRupiah(total)}</span>

                <span>Yang telah dibayar</span>
                <span>:</span>
                <span>Rp.</span>
                <span className="text-right font-mono font-semibold">{formatRupiah(telahDibayar)}</span>

                <span>Sisa kurang/lebih</span>
                <span>:</span>
                <span>Rp.</span>
                <span className="text-right font-mono font-semibold">{formatRupiah(sisa)}</span>
              </div>

              <div className="flex justify-end">
                <div className="w-[46%] text-center">
                  <p>Pejabat Pembuat Komitmen</p>
                  <div className="h-14" />
                  <p className="font-bold uppercase underline">{ppkNama || '-'}</p>
                  <p>NIP. {ppkNip || '-'}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
