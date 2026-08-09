import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  CheckCircle,
  FileClock,
  Eye,
  Megaphone,
  FolderTree,
  PlusCircle,
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { StatsCard } from './StatsCard';
import { getAdminArticles } from '../services/articles';
import { getAllAdsAdmin } from '../services/ads';
import { getCategories } from '../services/categories';
import { getAdminProfile } from '../services/auth';
import { Article, AdminProfile } from '../types';

export const AdminDashboardPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const [articles, setArticles] = useState<Article[]>([]);
  const [totalAds, setTotalAds] = useState(0);
  const [activeAds, setActiveAds] = useState(0);
  const [totalCategories, setTotalCategories] = useState(0);

  useEffect(() => {
    let isMounted = true;
    async function loadData() {
      setLoading(true);
      try {
        const [prof, arts, ads, cats] = await Promise.all([
          getAdminProfile(),
          getAdminArticles(),
          getAllAdsAdmin(),
          getCategories(),
        ]);

        if (isMounted) {
          setProfile(prof);
          setArticles(arts);
          setTotalAds(ads.length);
          setActiveAds(ads.filter((a) => a.active).length);
          setTotalCategories(cats.length);
        }
      } catch (err) {
        console.error('Error loading dashboard stats:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadData();
    return () => {
      isMounted = false;
    };
  }, []);

  const totalArticles = articles.length;
  const publishedArticles = articles.filter((a) => a.status === 'published').length;
  const draftArticles = articles.filter((a) => a.status === 'draft').length;
  const totalViews = articles.reduce((acc, curr) => acc + (curr.views || 0), 0);

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 flex flex-col min-w-0">
        <AdminHeader
          title="Dashboard Ringkasan"
          subtitle="Pantau statistik portal berita dan performa konten ZONA NETIZEN"
          profile={profile}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-8 space-y-8 flex-1">
          
          {/* Quick Actions Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
            <div>
              <h2 className="text-base font-extrabold text-slate-900">
                Selamat Datang, {profile?.name || 'Administrator'}
              </h2>
              <p className="text-xs text-slate-500">
                Kelola artikel, kategori berita, iklan banner, dan konfigurasi situs dari panel ini.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/admin/articles/new"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Buat Artikel Baru</span>
              </Link>
              <Link
                to="/admin/ads"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
              >
                <Megaphone className="w-4 h-4" />
                <span>Kelola Iklan</span>
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatsCard
              title="Total Artikel"
              value={totalArticles}
              icon={<FileText className="w-6 h-6" />}
              color="blue"
              subtitle="Semua draf & publikasi"
            />
            <StatsCard
              title="Artikel Published"
              value={publishedArticles}
              icon={<CheckCircle className="w-6 h-6" />}
              color="emerald"
              subtitle="Aktif di website publik"
            />
            <StatsCard
              title="Artikel Draf"
              value={draftArticles}
              icon={<FileClock className="w-6 h-6" />}
              color="amber"
              subtitle="Dalam penyuntingan"
            />
            <StatsCard
              title="Total Pembaca (Views)"
              value={totalViews}
              icon={<Eye className="w-6 h-6" />}
              color="purple"
              subtitle="Akumulasi pembaca berita"
            />
          </div>

          {/* Secondary Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <StatsCard
              title="Total Kategori"
              value={totalCategories}
              icon={<FolderTree className="w-6 h-6" />}
              color="indigo"
            />
            <StatsCard
              title="Total Slot Iklan"
              value={totalAds}
              icon={<Megaphone className="w-6 h-6" />}
              color="slate"
            />
            <StatsCard
              title="Iklan Tayang (Aktif)"
              value={activeAds}
              icon={<TrendingUp className="w-6 h-6" />}
              color="red"
            />
          </div>

          {/* Recent Articles Table Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Artikel Terbaru Disunting
                </h3>
                <p className="text-xs text-slate-500">
                  Daftar 5 artikel paling baru yang diperbarui atau diterbitkan
                </p>
              </div>
              <Link
                to="/admin/articles"
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1"
              >
                <span>Lihat Semua Artikel</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-4">Judul Artikel</th>
                    <th className="py-3.5 px-4">Kategori</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Views</th>
                    <th className="py-3.5 px-4">Tanggal</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-400">
                        Memuat data statistik...
                      </td>
                    </tr>
                  ) : articles.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-8 text-slate-400">
                        Belum ada artikel di database.
                      </td>
                    </tr>
                  ) : (
                    articles.slice(0, 5).map((article) => (
                      <tr key={article.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 max-w-xs">
                          <span className="font-bold text-slate-900 block truncate">
                            {article.title}
                          </span>
                          <span className="text-[11px] text-slate-400 font-mono block truncate">
                            /{article.slug}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-slate-700">
                          {article.category?.name || 'Utama'}
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${
                              article.status === 'published'
                                ? 'bg-emerald-100 text-emerald-800'
                                : article.status === 'draft'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-slate-100 text-slate-800'
                            }`}
                          >
                            {article.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-mono font-bold text-slate-700">
                          {article.views || 0}
                        </td>
                        <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                          {article.published_at
                            ? new Date(article.published_at).toLocaleDateString('id-ID')
                            : 'Draf'}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <Link
                            to={`/admin/articles/${article.id}/edit`}
                            className="text-red-600 font-bold hover:underline"
                          >
                            Edit
                          </Link>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
};
