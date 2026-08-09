import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Clock, User } from 'lucide-react';
import { Article } from '../types';
import { SITE_CONFIG } from '../config/site';

interface ArticleCardProps {
  article: Article;
  variant?: 'grid' | 'horizontal' | 'compact' | 'large';
  showCategory?: boolean;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  article,
  variant = 'grid',
  showCategory = true,
}) => {
  const formattedDate = article.published_at
    ? new Date(article.published_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Terbaru';

  const categoryName = article.category?.name || 'Berita';
  const categorySlug = article.category?.slug || 'nasional';
  const imageUrl = article.image_url || SITE_CONFIG.fallbackArticleImage;

  if (variant === 'compact') {
    return (
      <Link
        to={`/artikel/${article.slug}`}
        className="group flex gap-3 items-center py-2.5 border-b border-slate-100 last:border-0 hover:bg-slate-50/80 p-2 rounded-lg transition-colors"
      >
        <div className="w-20 h-16 shrink-0 rounded-md overflow-hidden bg-slate-100">
          <img
            src={imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              (e.target as HTMLImageElement).src = SITE_CONFIG.fallbackArticleImage;
            }}
          />
        </div>
        <div className="flex-1 min-w-0">
          <span className="text-[10px] uppercase font-bold text-red-600 block mb-0.5">
            {categoryName}
          </span>
          <h4 className="text-sm font-semibold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
            {article.title}
          </h4>
          <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {formattedDate}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3 h-3" />
              {article.views || 0}
            </span>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <div className="group bg-white rounded-xl border border-slate-200/80 shadow-2xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col sm:flex-row">
        <Link
          to={`/artikel/${article.slug}`}
          className="sm:w-2/5 h-48 sm:h-auto shrink-0 relative overflow-hidden bg-slate-100 block"
        >
          <img
            src={imageUrl}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = SITE_CONFIG.fallbackArticleImage;
            }}
          />
          {showCategory && (
            <span className="absolute top-3 left-3 bg-red-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs">
              {categoryName}
            </span>
          )}
        </Link>
        <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 text-xs text-slate-500 mb-2">
              <span className="flex items-center gap-1 font-medium">
                <User className="w-3.5 h-3.5 text-slate-400" />
                {article.author_name || 'Redaksi'}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                {formattedDate}
              </span>
            </div>
            <Link to={`/artikel/${article.slug}`}>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-2 leading-snug">
                {article.title}
              </h3>
            </Link>
            {article.excerpt && (
              <p className="text-slate-600 text-sm line-clamp-2 mb-3 leading-relaxed">
                {article.excerpt}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
            <span className="flex items-center gap-1 font-medium">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              {article.views || 0} Pembaca
            </span>
            <Link
              to={`/artikel/${article.slug}`}
              className="font-bold text-red-600 hover:text-red-700 flex items-center gap-1 text-xs"
            >
              Baca Selengkapnya &rarr;
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Default Grid Variant
  return (
    <div className="group bg-white rounded-xl border border-slate-200/80 shadow-2xs hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full">
      <Link to={`/artikel/${article.slug}`} className="relative h-48 sm:h-52 overflow-hidden bg-slate-100 block shrink-0">
        <img
          src={imageUrl}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = SITE_CONFIG.fallbackArticleImage;
          }}
        />
        {showCategory && (
          <Link
            to={`/kategori/${categorySlug}`}
            onClick={(e) => e.stopPropagation()}
            className="absolute top-3 left-3 bg-red-600 hover:bg-slate-900 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-md shadow-xs transition-colors z-10"
          >
            {categoryName}
          </Link>
        )}
      </Link>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] text-slate-500 mb-2">
            <span className="font-semibold text-slate-700">
              {article.author_name || 'Redaksi'}
            </span>
            <span>•</span>
            <span>{formattedDate}</span>
          </div>

          <Link to={`/artikel/${article.slug}`}>
            <h3 className="text-base font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 mb-2 leading-snug">
              {article.title}
            </h3>
          </Link>

          {article.excerpt && (
            <p className="text-slate-600 text-xs sm:text-sm line-clamp-2 mb-4 leading-relaxed">
              {article.excerpt}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500 pt-3 border-t border-slate-100 mt-auto">
          <span className="flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-slate-400" />
            {article.views || 0} views
          </span>
          <Link
            to={`/artikel/${article.slug}`}
            className="text-red-600 font-bold hover:underline"
          >
            Baca
          </Link>
        </div>
      </div>
    </div>
  );
};
