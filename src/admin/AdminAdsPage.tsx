import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Megaphone, CheckCircle, XCircle } from 'lucide-react';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { ConfirmModal } from '../components/ConfirmModal';
import { getAllAdsAdmin, createAd, updateAd, deleteAd } from '../services/ads';
import { getAdminProfile } from '../services/auth';
import { AdPlacement, AdminProfile } from '../types';
import { useToast } from '../context/ToastContext';

export const AdminAdsPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);

  const [ads, setAds] = useState<AdPlacement[]>([]);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAd, setEditingAd] = useState<AdPlacement | null>(null);
  const [title, setTitle] = useState('');
  const [position, setPosition] = useState<AdPlacement['position']>('home_sidebar');
  const [imageUrl, setImageUrl] = useState('');
  const [targetUrl, setTargetUrl] = useState('');
  const [code, setCode] = useState('');
  const [active, setActive] = useState(true);
  const [saving, setSaving] = useState(false);

  // Delete State
  const [deleteTarget, setDeleteTarget] = useState<AdPlacement | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { showToast } = useToast();

  const loadData = async () => {
    setLoading(true);
    try {
      const [prof, adsList] = await Promise.all([getAdminProfile(), getAllAdsAdmin()]);
      setProfile(prof);
      setAds(adsList);
    } catch (err) {
      showToast('Gagal memuat data iklan', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleOpenAdd = () => {
    setEditingAd(null);
    setTitle('');
    setPosition('home_sidebar');
    setImageUrl('');
    setTargetUrl('');
    setCode('');
    setActive(true);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (ad: AdPlacement) => {
    setEditingAd(ad);
    setTitle(ad.title);
    setPosition(ad.position);
    setImageUrl(ad.image_url || '');
    setTargetUrl(ad.target_url || '');
    setCode(ad.code || '');
    setActive(ad.active);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Judul slot iklan wajib diisi', 'error');
      return;
    }

    setSaving(true);
    try {
      if (editingAd) {
        await updateAd(editingAd.id, {
          title: title.trim(),
          position,
          image_url: imageUrl.trim(),
          target_url: targetUrl.trim(),
          code: code.trim(),
          active,
        });
        showToast('Iklan berhasil diperbarui', 'success');
      } else {
        await createAd({
          title: title.trim(),
          position,
          image_url: imageUrl.trim(),
          target_url: targetUrl.trim(),
          code: code.trim(),
          active,
        });
        showToast('Iklan baru berhasil ditambahkan', 'success');
      }
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan iklan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await deleteAd(deleteTarget.id);
      showToast(`Iklan "${deleteTarget.title}" berhasil dihapus`, 'success');
      setDeleteTarget(null);
      loadData();
    } catch (err: any) {
      showToast(err.message || 'Gagal menghapus iklan', 'error');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 flex flex-col min-w-0">
        <AdminHeader
          title="Kelola Banner & Iklan"
          subtitle="Atur posisi banner promosi, Google AdSense, dan sponsorship"
          profile={profile}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-8 space-y-6 flex-1">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-extrabold text-slate-900">
              Daftar Slot Banner Iklan ({ads.length})
            </h2>
            <button
              onClick={handleOpenAdd}
              className="px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Banner Iklan</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading ? (
              <div className="col-span-full text-center py-12 text-slate-400">
                Memuat banner iklan...
              </div>
            ) : ads.length === 0 ? (
              <div className="col-span-full text-center py-12 text-slate-400 bg-white rounded-2xl border border-slate-200">
                Belum ada iklan yang dikonfigurasi.
              </div>
            ) : (
              ads.map((ad) => (
                <div
                  key={ad.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold text-red-600 uppercase tracking-wider">
                        {ad.position.replace('_', ' ')}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          ad.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {ad.active ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        <span>{ad.active ? 'Aktif' : 'Non-aktif'}</span>
                      </span>
                    </div>

                    <h3 className="font-bold text-slate-900 text-sm">{ad.title}</h3>

                    {ad.image_url ? (
                      <div className="h-32 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                        <img
                          src={ad.image_url}
                          alt={ad.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="h-24 bg-slate-100 rounded-xl flex items-center justify-center text-xs text-slate-400 font-mono">
                        [Script AdSense/Code]
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                    <button
                      onClick={() => handleOpenEdit(ad)}
                      className="px-3 py-1.5 text-xs font-bold text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteTarget(ad)}
                      className="px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </main>
      </div>

      {/* Ad Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl p-6 border border-slate-200">
            <h3 className="text-lg font-extrabold text-slate-900 mb-4">
              {editingAd ? 'Edit Banner Iklan' : 'Tambah Banner Iklan Baru'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Judul Iklan <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Iklan Banner Utama Sidebar"
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Posisi Penempatan
                </label>
                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value as AdPlacement['position'])}
                  className="w-full text-xs font-bold bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                >
                  <option value="home_top">Home Top Banner</option>
                  <option value="home_sidebar">Home Sidebar</option>
                  <option value="article_top">Artikel Atas</option>
                  <option value="article_bottom">Artikel Bawah</option>
                  <option value="footer">Footer Banner</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  URL Gambar Banner
                </label>
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  URL Link Target Klik
                </label>
                <input
                  type="url"
                  value={targetUrl}
                  onChange={(e) => setTargetUrl(e.target.value)}
                  placeholder="https://sponsor-website.com"
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Atau Kode HTML/AdSense (Opsional)
                </label>
                <textarea
                  rows={2}
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="<ins class='adsbygoogle' ...></ins>"
                  className="w-full text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                />
              </div>

              <label className="flex items-center gap-2 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-4 h-4 text-red-600 rounded"
                />
                <span className="text-xs font-bold text-slate-800">Aktifkan Iklan Ini</span>
              </label>

              <div className="flex gap-3 justify-end pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-red-600 text-white font-bold text-xs rounded-xl shadow-xs"
                >
                  {saving ? 'Menyimpan...' : 'Simpan Iklan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Hapus Iklan"
        message={`Apakah Anda yakin ingin menghapus iklan "${deleteTarget?.title}"?`}
        confirmLabel="Ya, Hapus"
        cancelLabel="Batal"
        loading={isDeleting}
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};
