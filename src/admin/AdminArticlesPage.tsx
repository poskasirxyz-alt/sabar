import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  PlusCircle,
  Search,
  Filter,
  Edit2,
  Trash2,
  Eye,
  CheckCircle,
  Sparkles,
  Zap,
  TrendingUp,
  FileText
} from 'lucide-react';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { ConfirmModal } from '../components/ConfirmModal';
import { getAdminArticles, deleteArticle } from '../services/articles';
import { getCategories } from '../services/categories';
import { getAdminProfile } from '../services/auth';
import { Article, Category, ArticleStatus, AdminProfile } from '../types';
import { useToast } from '../context/ToastContext';

export const AdminArticlesPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  // Delete Modal State
  const [deleteTarget, setDeleteTarget] = useState<Article | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { showToast } = useToast();

  const loadData = async () => {
    setLoading(true);
    try {
      const [prof, arts, cats] = await Promise.all([
        getAdminProfile(),
        getAdminArticles(
          statusFilter !== 'all' ? (statusFilter as ArticleStatus) : undefined,
          categoryFilter !== 'all' ? categoryFilter : undefined,
          searchQuery
        ),
        getCategories(),
      ]);

      setProfile(prof);
      setArticles(arts);
      setCategories(cats);
    } catch (err) {
      showToast('Gagal memuat data artikel', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [statusFilter, categoryFilter, searchQuery]);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteArticle(deleteTarget.id);
      showToast(`Artikel "${deleteTarget.title}" berhasil dihapus`, 'success');
      setDeleteTarget(null);
      loadData();
    } catch (err) {
      showToast('Gagal menghapus artikel', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 flex flex-col min-w-0">
        <AdminHeader
          title="Kelola Artikel Berita"
          subtitle="Daftar lengkap artikel, status publikasi, dan pengaturan berita utama"
          profile={profile}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-8 space-y-6 flex-1">
          
          {/* Header Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  placeholder="Cari berdasarkan judul artikel..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white border border-slate-300 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-red-500/20 focus:border-red-500"
                />
              </div>

              {/* Status Filter */}
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-xl px-3.5 py-2.5 focus:outline-hidden focus:border-red-500"
              >
                <option value="all">Semua Status</option>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>

              {/* Category Filter */}
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-white border border-slate-300 text-slate-700 text-xs font-semibold rounded-xl px-3.5 py-2.5 focus:outline-hidden focus:border-red-500"
              >
                <option value="all">Semua Kategori</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <Link
              to="/admin/articles/new"
              className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs flex items-center justify-center gap-2 shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Tambah Artikel</span>
            </Link>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200">
                    <th className="py-3.5 px-4">Judul Artikel</th>
                    <th className="py-3.5 px-4">Kategori</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-center">Atribut</th>
                    <th className="py-3.5 px-4">Views</th>
                    <th className="py-3.5 px-4">Tanggal</th>
                    <th className="py-3.5 px-4 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {loading ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-slate-400">
                        Memuat daftar artikel...
                      </td>
                    </tr>
                  ) : articles.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="text-center py-12 text-slate-400">
                        Tidak ada artikel yang ditemukan sesuai filter.
                      </td>
                    </tr>
                  ) : (
                    articles.map((article) => (
                      <tr key={article.id} className="hover:bg-slate-50 transition-colors">
                        <td className="py-3.5 px-4 max-w-sm">
                          <div className="flex items-center gap-3">
                            {article.image_url && (
                              <img
                                src={article.image_url}
                                alt={article.title}
                                className="w-10 h-10 rounded-lg object-cover bg-slate-100 shrink-0"
                              />
                            )}
                            <div className="min-w-0">
                              <span className="font-bold text-slate-900 block truncate">
                                {article.title}
                              </span>
                              <span className="text-[10px] text-slate-400 font-mono block truncate">
                                /{article.slug}
                              </span>
                            </div>
                          </div>
                        </td>

                        <td className="py-3.5 px-4 text-slate-700 whitespace-nowrap">
                          {article.category?.name || 'Utama'}
                        </td>

                        <td className="py-3.5 px-4 whitespace-nowrap">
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

                        <td className="py-3.5 px-4 whitespace-nowrap text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            {article.is_featured && (
                              <span title="Artikel Utama (Featured)" className="p-1 bg-purple-100 text-purple-700 rounded-md">
                                <Sparkles className="w-3.5 h-3.5" />
                              </span>
                            )}
                            {article.is_breaking && (
                              <span title="Breaking News" className="p-1 bg-red-100 text-red-600 rounded-md">
                                <Zap className="w-3.5 h-3.5" />
                              </span>
                            )}
                            {article.is_trending && (
                              <span title="Trending" className="p-1 bg-amber-100 text-amber-700 rounded-md">
                                <TrendingUp className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </div>
                        </td>

                        <td className="py-3.5 px-4 font-mono font-bold text-slate-700 whitespace-nowrap">
                          {article.views || 0}
                        </td>

                        <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                          {article.published_at
                            ? new Date(article.published_at).toLocaleDateString('id-ID')
                            : 'Draf'}
                        </td>

                        <td className="py-3.5 px-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            <Link
                              to={`/admin/articles/${article.id}/edit`}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                              title="Edit Artikel"
                            >
                              <Edit2 className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => setDeleteTarget(article)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Hapus Artikel"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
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

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Hapus Artikel"
        message={`Apakah Anda yakin ingin menghapus artikel "${deleteTarget?.title}"? Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        loading={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
