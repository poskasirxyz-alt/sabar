import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Youtube, Send, MessageSquare, PhoneCall } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { getSiteSettings } from '../services/settings';
import { SiteSettings } from '../types';

export const Footer: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    getSiteSettings().then(setSettings);
  }, []);

  const logoUrl = settings?.logo_url || SITE_CONFIG.logoUrl;
  const siteName = settings?.site_name || SITE_CONFIG.name;
  const siteDesc = settings?.site_description || SITE_CONFIG.description;

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          
          {/* Brand & Info Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3 group inline-flex">
              <img
                src={logoUrl}
                alt={siteName}
                className="h-10 sm:h-12 w-auto object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
              <span className="font-extrabold text-2xl tracking-tight text-white">
                ZONA <span className="text-red-500">NETIZEN</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              {siteDesc}
            </p>
            <div className="pt-2 text-xs text-slate-500">
              Email Redaksi: <span className="text-slate-300">{settings?.contact_email || SITE_CONFIG.contactEmail}</span>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-red-500 pl-2.5">
              Kategori Berita
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/kategori/nasional" className="hover:text-red-400 transition-colors">Nasional</Link></li>
              <li><Link to="/kategori/teknologi" className="hover:text-red-400 transition-colors">Teknologi</Link></li>
              <li><Link to="/kategori/gaya-hidup" className="hover:text-red-400 transition-colors">Gaya Hidup</Link></li>
              <li><Link to="/kategori/olahraga" className="hover:text-red-400 transition-colors">Olahraga</Link></li>
              <li><Link to="/kategori/hiburan" className="hover:text-red-400 transition-colors">Hiburan</Link></li>
              <li><Link to="/kategori/ekonomi" className="hover:text-red-400 transition-colors">Ekonomi</Link></li>
            </ul>
          </div>

          {/* Information Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-red-500 pl-2.5">
              Informasi Portal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/tentang" className="hover:text-red-400 transition-colors">Tentang Kami</Link></li>
              <li><Link to="/kontak" className="hover:text-red-400 transition-colors">Kontak & Redaksi</Link></li>
              <li><Link to="/privacy" className="hover:text-red-400 transition-colors">Kebijakan Privasi</Link></li>
              <li><Link to="/terms" className="hover:text-red-400 transition-colors">Syarat & Ketentuan</Link></li>
              <li><Link to="/admin/login" className="hover:text-red-400 transition-colors font-medium text-slate-400">Masuk Admin</Link></li>
            </ul>
          </div>

          {/* Social Media Column */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-l-2 border-red-500 pl-2.5">
              Ikuti Kami
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Dapatkan update berita tercepat melalui kanal media sosial resmi ZONA NETIZEN.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {(settings?.facebook_url || SITE_CONFIG.facebookUrl) && (
                <a
                  href={settings?.facebook_url || SITE_CONFIG.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white hover:bg-blue-600 transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {(settings?.instagram_url || SITE_CONFIG.instagramUrl) && (
                <a
                  href={settings?.instagram_url || SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white hover:bg-pink-600 transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {(settings?.youtube_url || SITE_CONFIG.youtubeUrl) && (
                <a
                  href={settings?.youtube_url || SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white hover:bg-red-600 transition-all"
                  aria-label="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              )}
              {(settings?.telegram_url || SITE_CONFIG.telegramUrl) && (
                <a
                  href={settings?.telegram_url || SITE_CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white hover:bg-sky-500 transition-all"
                  aria-label="Telegram"
                >
                  <Send className="w-4 h-4" />
                </a>
              )}
              {(settings?.whatsapp_url || SITE_CONFIG.whatsappUrl) && (
                <a
                  href={settings?.whatsapp_url || SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-slate-900 text-slate-300 hover:text-white hover:bg-emerald-600 transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageSquare className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 ZONA NETIZEN. All rights reserved.</p>
          <p className="text-slate-600">Portal Berita Indonesia Modern & Terpercaya</p>
        </div>
      </div>
    </footer>
  );
};
