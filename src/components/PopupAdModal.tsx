import React, { useState, useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { Ad } from '../types';
import { getAdsByPosition } from '../services/ads';
import { SITE_CONFIG } from '../config/site';

export const PopupAdModal: React.FC = () => {
  const [ad, setAd] = useState<Ad | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [canClose, setCanClose] = useState(false);

  useEffect(() => {
    // Check if popup ad was already dismissed in this session
    const hasSeenPopup = sessionStorage.getItem('zn_popup_ad_seen');
    if (hasSeenPopup) return;

    getAdsByPosition('popup').then((ads) => {
      if (ads && ads.length > 0) {
        const popupAd = ads[0];
        setAd(popupAd);
        const duration = popupAd.duration && popupAd.duration > 0 ? popupAd.duration : 5;
        setCountdown(duration);
        setIsVisible(true);
      }
    });
  }, []);

  useEffect(() => {
    if (!isVisible || countdown <= 0) {
      if (countdown <= 0) setCanClose(true);
      return;
    }

    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setCanClose(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isVisible, countdown]);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem('zn_popup_ad_seen', 'true');
  };

  if (!isVisible || !ad) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 animate-scaleUp">
        
        {/* Header */}
        <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-red-600 text-white font-extrabold text-[10px] uppercase px-2 py-0.5 rounded-md">
              Sponsor
            </span>
            <span className="text-xs font-medium text-slate-300 truncate max-w-[200px]">
              {ad.title}
            </span>
          </div>

          {canClose ? (
            <button
              onClick={handleClose}
              className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs px-3 py-1.5 rounded-lg transition-colors"
            >
              <span>Tutup</span>
              <X className="w-4 h-4" />
            </button>
          ) : (
            <div className="text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1.5 rounded-lg">
              Tutup dalam <span className="text-red-400 font-mono font-bold">{countdown}</span>s
            </div>
          )}
        </div>

        {/* Ad Image Content */}
        <a
          href={ad.target_url || 'https://zonanetizen.id'}
          target="_blank"
          rel="noopener noreferrer"
          className="block relative group overflow-hidden bg-slate-900"
          onClick={handleClose}
        >
          <img
            src={ad.image_url}
            alt={ad.title}
            className="w-full h-auto max-h-[380px] object-cover group-hover:scale-102 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = SITE_CONFIG.fallbackAdImage;
            }}
          />
          <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white font-bold text-sm gap-2">
            <span>Kunjungi Iklan</span>
            <ExternalLink className="w-4 h-4" />
          </div>
        </a>

        {/* Footer */}
        <div className="bg-slate-50 px-4 py-2.5 flex items-center justify-between text-xs text-slate-500 border-t border-slate-100">
          <span>Pesan Sponsor ZONA NETIZEN</span>
          {canClose && (
            <button
              onClick={handleClose}
              className="text-slate-600 hover:text-red-600 underline font-medium"
            >
              Abaikan
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
