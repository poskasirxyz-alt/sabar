import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye, User, Sparkles } from 'lucide-react';
import { Article } from '../types';
import { SITE_CONFIG } from '../config/site';

interface HeroArticleProps {
  article: Article;
}

export const HeroArticle: React.FC<HeroArticleProps> = ({ article }) => {
  if (!article) return null;

  const categoryName = article.category?.name || 'Utama';
  const categorySlug = article.category?.slug || 'nasional';
  const imageUrl = article.image_url || SITE_CONFIG.fallbackArticleImage;

  const formattedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Terbaru';

  return (
    <div className="relative bg-slate-900 rounded-2xl overflow-hidden shadow-xl group border border-slate-800">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 min-h-[420px] lg:min-h-[480px]">
        
        {/* Main Image */}
        <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] lg:min-h-full overflow-hidden bg-slate-950">
          <img
            src={imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            onError={(e) => {
              (e.target as HTMLImageElement).src = SITE_CONFIG.fallbackArticleImage;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-slate-950/20 lg:to-slate-900"></div>

          {/* Featured Badge */}
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="bg-red-600 text-white font-black text-xs uppercase tracking-widest px-3 py-1 rounded-full shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 fill-white" />
              UTAMA
            </span>
            <Link
              to={`/kategori/${categorySlug}`}
              className="bg-slate-900/80 backdrop-blur-md text-white hover:text-red-400 font-bold text-xs uppercase px-3 py-1 rounded-full border border-slate-700 transition-colors"
            >
              {categoryName}
            </Link>
          </div>
        </div>

        {/* Article Details Content */}
        <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-slate-900 text-white">
          <div>
            <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
              <span className="flex items-center gap-1.5 font-medium text-slate-300">
                <User className="w-3.5 h-3.5 text-red-400" />
                {article.author_name || 'Redaksi Zona Netizen'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {formattedDate}
              </span>
            </div>

            <Link to={`/artikel/${article.slug}`}>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white group-hover:text-red-400 transition-colors leading-tight mb-4 line-clamp-3">
                {article.title}
              </h2>
            </Link>

            {article.excerpt && (
              <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 sm:line-clamp-4 mb-6">
                {article.excerpt}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs text-slate-400">
              <Eye className="w-4 h-4 text-slate-500" />
              {article.views || 0} Pembaca
            </span>

            <Link
              to={`/artikel/${article.slug}`}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-red-900/40"
            >
              Baca Selengkapnya
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
