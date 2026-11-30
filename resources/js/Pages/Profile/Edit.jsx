import React from 'react';
import { Head, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { UserCog, KeyRound, Clock, ShieldAlert, CheckCircle2, XCircle } from 'lucide-react';

export default function Edit({
  mustVerifyEmail,
  status,
  pegawai,
  uptBidangList = [],
  requiresApproval = false,
  pendingUpdateRequest = null,
  latestReviewedRequest = null,
}) {
  const handleCancelPending = () => {
    if (!window.confirm('Batalkan pengajuan perubahan data pegawai yang sedang menunggu persetujuan Admin?')) {
      return;
    }
    router.delete(route('profile.update-request.cancel'), { preserveScroll: true });
  };

  return (
    <AdminLayout title="Pengaturan Profil Akun & Data Pegawai">
      <Head title="Edit Profil" />

      <div className="space-y-6 max-w-5xl">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-amber-600 uppercase tracking-wider mb-1">
              <UserCog className="w-4 h-4" />
              <span>Pengaturan Akun</span>
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Profil Saya & Data Pegawai
            </h1>
            <p className="text-xs text-slate-500">
              Kelola foto profil, biodata kepegawaian, dan kata sandi akun PERDIKLAT Anda.
            </p>
          </div>
        </div>

        {/* Informasi Persetujuan Admin */}
        {requiresApproval && (
          <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 p-4 text-xs text-blue-900">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <div>
              <p className="font-bold">Perubahan Data Pegawai Memerlukan Persetujuan Admin</p>
              <p className="mt-0.5 text-blue-800/90">
                Demi keamanan dan kesesuaian hak akses UPT/Bidang, setiap pembaruan profil dan data pegawai akan dikirim sebagai pengajuan ke Admin dan baru berlaku setelah disetujui.
              </p>
            </div>
          </div>
        )}

        {/* Banner Pengajuan Sedang Menunggu Persetujuan */}
        {pendingUpdateRequest && (
          <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-amber-900">
                <Clock className="h-5 w-5 text-amber-600" />
                <div>
                  <h2 className="text-sm font-extrabold">Pengajuan Perubahan Sedang Menunggu Persetujuan Admin</h2>
                  <p className="text-xs text-amber-800">
                    Data aktif Anda tetap menggunakan data sebelumnya hingga Admin menyetujui perubahan berikut:
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCancelPending}
                className="rounded-xl border border-amber-400 bg-white px-3 py-1.5 text-xs font-bold text-amber-900 transition hover:bg-amber-100"
              >
                Batalkan Pengajuan
              </button>
            </div>

            {pendingUpdateRequest.changes?.length > 0 && (
              <div className="overflow-x-auto rounded-xl border border-amber-200 bg-white">
                <table className="w-full text-left text-xs">
                  <thead className="bg-amber-50/70 text-[11px] font-bold uppercase text-amber-900">
                    <tr>
                      <th className="px-3 py-1.5">Kolom</th>
                      <th className="px-3 py-1.5">Data Saat Ini</th>
                      <th className="px-3 py-1.5">Diajukan Menjadi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {pendingUpdateRequest.changes.map((chg) => (
                      <tr key={chg.field}>
                        <td className="px-3 py-1.5 font-semibold text-slate-700">{chg.label}</td>
                        <td className="px-3 py-1.5 text-slate-500">{chg.old}</td>
                        <td className="px-3 py-1.5 font-bold text-slate-900">{chg.new}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Status Review Terakhir (jika tidak ada yang pending) */}
        {!pendingUpdateRequest && latestReviewedRequest && latestReviewedRequest.status === 'REJECTED' && (
          <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-xs text-rose-900">
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
            <div>
              <p className="font-bold">Pengajuan Perubahan Terakhir Ditolak oleh {latestReviewedRequest.reviewer_name}</p>
              {latestReviewedRequest.review_note && (
                <p className="mt-0.5 text-rose-800">Catatan: {latestReviewedRequest.review_note}</p>
              )}
            </div>
          </div>
        )}

        {!pendingUpdateRequest && latestReviewedRequest && latestReviewedRequest.status === 'APPROVED' && (
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
            <div>
              <p className="font-bold">Pengajuan perubahan data pegawai terakhir telah disetujui oleh {latestReviewedRequest.reviewer_name}.</p>
            </div>
          </div>
        )}

        {/* Profil Information & Data Pegawai */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm">
          <UpdateProfileInformationForm
            mustVerifyEmail={mustVerifyEmail}
            status={status}
            pegawai={pegawai}
            uptBidangList={uptBidangList}
          />
        </div>

        {/* Update Password */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200/80 shadow-sm">
          <header className="mb-6 pb-4 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-amber-600" />
              <span>Keamanan & Kata Sandi</span>
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Pastikan akun Anda menggunakan kata sandi yang kuat dan aman untuk menjaga kerahasiaan data.
            </p>
          </header>

          <UpdatePasswordForm className="max-w-xl" />
        </div>
      </div>
    </AdminLayout>
  );
}
