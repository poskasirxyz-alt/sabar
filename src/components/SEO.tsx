import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export const SEO: React.FC<SEOProps> = ({ title, description, image, url }) => {
  useEffect(() => {
    const siteTitle = title ? `${title} | ${SITE_CONFIG.name}` : `${SITE_CONFIG.name} - ${SITE_CONFIG.tagline}`;
    const siteDesc = description || SITE_CONFIG.description;
    const siteImg = image || SITE_CONFIG.fallbackArticleImage;
    const siteUrl = url || window.location.href;

    document.title = siteTitle;

    const setMeta = (name: string, content: string, attrName: string = 'name') => {
      let el = document.querySelector(`meta[${attrName}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attrName, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', siteDesc);
    setMeta('og:title', siteTitle, 'property');
    setMeta('og:description', siteDesc, 'property');
    setMeta('og:image', siteImg, 'property');
    setMeta('og:url', siteUrl, 'property');
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', siteTitle);
    setMeta('twitter:description', siteDesc);
    setMeta('twitter:image', siteImg);
  }, [title, description, image, url]);

  return null;
};
