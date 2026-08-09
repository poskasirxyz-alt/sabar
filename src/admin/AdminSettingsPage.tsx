import React, { useState, useEffect } from 'react';
import { Save, Settings, Globe, Mail, Phone, MapPin, Share2 } from 'lucide-react';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import { getSiteSettings, updateSiteSettings } from '../services/settings';
import { getAdminProfile } from '../services/auth';
import { SiteSettings, AdminProfile } from '../types';
import { useToast } from '../context/ToastContext';

export const AdminSettingsPage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>({
    siteName: 'ZONA NETIZEN',
    tagline: 'Portal Berita Terkini dan Terpercaya',
    description: 'Portal berita independen menyajikan berita nasional, teknologi, olahraga, hiburan, dan ekonomi terkini.',
    contactEmail: 'redaksi@zonanetizen.id',
    contactPhone: '+62 812-3456-7890',
    address: 'Gedung Pers ZONA NETIZEN, Jakarta Pusat, Indonesia',
    facebookUrl: 'https://facebook.com/zonanetizen',
    twitterUrl: 'https://twitter.com/zonanetizen',
    instagramUrl: 'https://instagram.com/zonanetizen',
    youtubeUrl: 'https://youtube.com/zonanetizen',
  });

  const { showToast } = useToast();

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const [prof, setts] = await Promise.all([getAdminProfile(), getSiteSettings()]);
        setProfile(prof);
        if (setts) setSettings(setts);
      } catch (err) {
        showToast('Gagal memuat pengaturan website', 'error');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateSiteSettings(settings);
      showToast('Pengaturan website berhasil diperbarui!', 'success');
    } catch (err) {
      showToast('Gagal menyimpan pengaturan', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 flex flex-col min-w-0">
        <AdminHeader
          title="Pengaturan Website"
          subtitle="Identitas situs, kontak redaksi, serta tautan media sosial"
          profile={profile}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-8 max-w-4xl space-y-6 flex-1">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Site Info Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Globe className="w-5 h-5 text-red-600" />
                <span>Identitas Website</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Nama Website
                  </label>
                  <input
                    type="text"
                    value={settings.siteName}
                    onChange={(e) => setSettings({ ...settings, siteName: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Slogan / Tagline
                  </label>
                  <input
                    type="text"
                    value={settings.tagline}
                    onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Deskripsi Website (SEO Footer)
                </label>
                <textarea
                  rows={3}
                  value={settings.description}
                  onChange={(e) => setSettings({ ...settings, description: e.target.value })}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                />
              </div>
            </div>

            {/* Contact Info Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Mail className="w-5 h-5 text-red-600" />
                <span>Kontak & Alamat Redaksi</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Redaksi
                  </label>
                  <input
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Nomor Telepon / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={settings.contactPhone}
                    onChange={(e) => setSettings({ ...settings, contactPhone: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                  Alamat Kantor Redaksi
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                />
              </div>
            </div>

            {/* Social Links Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <Share2 className="w-5 h-5 text-red-600" />
                <span>Tautan Media Sosial</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Facebook URL
                  </label>
                  <input
                    type="url"
                    value={settings.facebookUrl}
                    onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Twitter / X URL
                  </label>
                  <input
                    type="url"
                    value={settings.twitterUrl}
                    onChange={(e) => setSettings({ ...settings, twitterUrl: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Instagram URL
                  </label>
                  <input
                    type="url"
                    value={settings.instagramUrl}
                    onChange={(e) => setSettings({ ...settings, instagramUrl: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    YouTube URL
                  </label>
                  <input
                    type="url"
                    value={settings.youtubeUrl}
                    onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-3 outline-hidden"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'Menyimpan...' : 'Simpan Pengaturan'}</span>
            </button>

          </form>
        </main>
      </div>
    </div>
  );
};
