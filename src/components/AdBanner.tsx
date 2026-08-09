import React, { useState, useEffect } from 'react';
import { Ad, AdPosition } from '../types';
import { getAdsByPosition } from '../services/ads';
import { SITE_CONFIG } from '../config/site';

interface AdBannerProps {
  position: AdPosition;
  className?: string;
}

export const AdBanner: React.FC<AdBannerProps> = ({ position, className = '' }) => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    getAdsByPosition(position)
      .then((res) => {
        if (isMounted) setAds(res);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });
    return () => {
      isMounted = false;
    };
  }, [position]);

  if (loading || ads.length === 0) return null;

  const ad = ads[0]; // pick first active ad for position

  return (
    <div className={`my-6 rounded-xl overflow-hidden border border-slate-200/80 shadow-2xs bg-slate-50 relative group ${className}`}>
      <div className="absolute top-2 right-2 bg-slate-900/80 text-slate-300 font-mono text-[9px] uppercase tracking-wider px-2 py-0.5 rounded-md z-10">
        Iklan
      </div>
      <a
        href={ad.target_url || 'https://zonanetizen.id'}
        target="_blank"
        rel="noopener noreferrer"
        className="block relative overflow-hidden"
      >
        <img
          src={ad.image_url}
          alt={ad.title}
          className="w-full h-auto max-h-[180px] sm:max-h-[220px] object-cover group-hover:scale-102 transition-transform duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = SITE_CONFIG.fallbackAdImage;
          }}
        />
      </a>
    </div>
  );
};
