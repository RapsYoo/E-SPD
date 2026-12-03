import React, { useEffect, useRef, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X, Bell } from 'lucide-react';
import ThemeToggle from '@/Components/ThemeToggle';

export default function Navbar({
  sidebarOpen,
  setSidebarOpen,
  sidebarCollapsed,
  setSidebarCollapsed,
  title,
  variant,
}) {
  const { auth, notifications } = usePage().props;
  const isAnalytics = variant === 'analytics';
  const [bellOpen, setBellOpen] = useState(false);
  const bellRef = useRef(null);
  const notifCount = notifications?.count ?? 0;
  const notifItems = notifications?.items ?? [];

  useEffect(() => {
    if (!bellOpen) return;
    const handleOutsideClick = (event) => {
      if (bellRef.current && !bellRef.current.contains(event.target)) {
        setBellOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setBellOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [bellOpen]);

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return (
          <span className="bg-amber-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Admin Master
          </span>
        );
      case 'kapus':
        return (
          <span className="bg-purple-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Kepala Pusdiklat (Kapus)
          </span>
        );
      case 'tu':
        return (
          <span className="bg-blue-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Tata Usaha (TU)
          </span>
        );
      case 'ppk':
        return (
          <span className="bg-emerald-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            PPK
          </span>
        );
      case 'bendahara':
        return (
          <span className="bg-cyan-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Bendahara
          </span>
        );
      case 'pegawai':
        return (
          <span className="bg-teal-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Pegawai
          </span>
        );
      case 'sespalu':
        return (
          <span className="bg-violet-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            Sesparlu
          </span>
        );
      default: {
        const userUpt = auth?.user?.upt_bidang || auth?.user?.pegawai?.upt_bidang;
        return (
          <span className="bg-indigo-600 text-white text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow">
            {userUpt ? `PIC ${userUpt}` : 'PIC UPT / Pemohon'}
          </span>
        );
      }
    }
  };

  return (
    <header className={`admin-topbar flex-shrink-0 z-40 bg-[#0F2C59] text-white shadow-md border-b border-slate-700/50 ${isAnalytics ? 'admin-topbar-analytics' : ''}`}>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Left section: Sidebar Toggle & Logo */}
          <div className="flex items-center space-x-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className={`lg:hidden p-2 rounded-lg transition ${isAnalytics ? 'text-slate-500 hover:bg-slate-100' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
              aria-label={sidebarOpen ? 'Tutup sidebar' : 'Buka sidebar'}
              aria-expanded={sidebarOpen}
              title={sidebarOpen ? 'Tutup sidebar' : 'Buka sidebar'}
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <button
              type="button"
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:inline-flex rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              aria-label={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
              aria-expanded={!sidebarCollapsed}
              title={sidebarCollapsed ? 'Buka sidebar' : 'Tutup sidebar'}
            >
              {sidebarCollapsed ? <Menu className="h-5 w-5" /> : <X className="h-5 w-5" />}
            </button>

            <Link href="/dashboard" className="flex items-center space-x-2.5 group">
              <img
                src="/images/kemlu-logo.webp"
                alt="Logo Kementerian Luar Negeri RI"
                className="h-12 sm:h-[52px] w-auto object-contain drop-shadow-md group-hover:scale-105 transition transform"
              />
              <div>
                <div className="flex items-center">
                  <span className="font-bold text-lg tracking-wide text-white leading-tight">PERDIKLAT</span>
                </div>
                <p className="text-xs text-slate-300 hidden sm:block mt-0.5">Perjalanan Dinas Pusdiklat Kemlu RI</p>
              </div>
            </Link>
          </div>

          {/* Right section: Role Badge & Profile */}
          <div className="admin-topbar-actions flex items-center space-x-4">
            <ThemeToggle className="rounded-lg p-2 text-slate-300 transition hover:bg-slate-800 hover:text-white" />
            {/* Notifikasi */}
            <div ref={bellRef} className="relative">
              <button
                onClick={() => setBellOpen(!bellOpen)}
                className={`relative p-2 rounded-lg transition ${isAnalytics ? 'text-slate-500 hover:bg-slate-100 hover:text-slate-800' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
                aria-label="Notifikasi"
              >
                <Bell className="w-5 h-5" />
                {notifCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[10px] font-bold min-w-[18px] h-[18px] px-1 rounded-full flex items-center justify-center">
                    {notifCount}
                  </span>
                )}
              </button>
              {bellOpen && (
                <div className="admin-notification-popover absolute right-0 mt-2 w-80 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden">
                  <div className="px-4 py-2.5 bg-slate-50 border-b text-xs font-bold uppercase tracking-wider text-slate-500">
                    Notifikasi ({notifCount})
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y">
                    {notifItems.length === 0 && (
                      <p className="px-4 py-6 text-sm text-center text-slate-400">Tidak ada notifikasi baru.</p>
                    )}
                    {notifItems.map((item) => (
                      <Link
                        key={item.id}
                        href={item.url}
                        onClick={() => setBellOpen(false)}
                        className="block px-4 py-3 hover:bg-amber-50 transition"
                      >
                        <p className="text-sm font-semibold">{item.title}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{item.message}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Role Badge */}
            <div>
              {getRoleBadge(auth?.user?.role)}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
