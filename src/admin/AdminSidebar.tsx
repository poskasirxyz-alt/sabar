import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  FolderTree,
  Megaphone,
  Settings,
  LogOut,
  PlusCircle,
  Newspaper,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { logoutAdmin } from '../services/auth';
import { useToast } from '../context/ToastContext';

interface AdminSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const handleLogout = async () => {
    await logoutAdmin();
    showToast('Berhasil keluar dari sesi admin', 'info');
    navigate('/admin/login');
  };

  const isNavActive = (path: string) => {
    if (path === '/admin' && location.pathname === '/admin') return true;
    if (path !== '/admin' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navItems = [
    {
      title: 'Dashboard Utama',
      path: '/admin',
      icon: <LayoutDashboard className="w-5 h-5" />,
    },
    {
      title: 'Semua Artikel',
      path: '/admin/articles',
      icon: <FileText className="w-5 h-5" />,
    },
    {
      title: 'Tambah Artikel Baru',
      path: '/admin/articles/new',
      icon: <PlusCircle className="w-5 h-5" />,
    },
    {
      title: 'Kelola Kategori',
      path: '/admin/categories',
      icon: <FolderTree className="w-5 h-5" />,
    },
    {
      title: 'Kelola Iklan',
      path: '/admin/ads',
      icon: <Megaphone className="w-5 h-5" />,
    },
    {
      title: 'Pengaturan Website',
      path: '/admin/settings',
      icon: <Settings className="w-5 h-5" />,
    },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs md:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-slate-900 text-slate-300 flex flex-col transition-transform duration-300 md:translate-x-0 border-r border-slate-800 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <img
              src={SITE_CONFIG.logoUrl}
              alt="ZONA NETIZEN"
              className="h-8 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-white tracking-tight">
                ZONA <span className="text-red-500">NETIZEN</span>
              </span>
              <span className="text-[10px] uppercase font-bold text-slate-400">
                PANEL ADMINISTRASI
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation List */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const active = isNavActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-all duration-150 ${
                  active
                    ? 'bg-red-600 text-white shadow-md shadow-red-900/30'
                    : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  {item.icon}
                  <span>{item.title}</span>
                </div>
                {active && <ChevronRight className="w-4 h-4" />}
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between w-full px-3.5 py-2.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-300 text-xs font-semibold transition-colors"
          >
            <div className="flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-slate-400" />
              <span>Lihat Website Publik</span>
            </div>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 w-full px-3.5 py-2.5 rounded-xl text-red-400 hover:text-white hover:bg-red-600/20 text-xs font-bold transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Akun Admin</span>
          </button>
        </div>
      </aside>
    </>
  );
};
