import React from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Eye } from 'lucide-react';
import { Article } from '../types';

interface TrendingNewsProps {
  articles: Article[];
}

export const TrendingNews: React.FC<TrendingNewsProps> = ({ articles }) => {
  if (!articles || articles.length === 0) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-2xs">
      <div className="flex items-center gap-2 mb-5 pb-3 border-b border-slate-100">
        <div className="p-2 bg-red-100 text-red-600 rounded-lg">
          <TrendingUp className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 leading-none">Berita Trending</h2>
          <span className="text-xs text-slate-500 font-medium">Paling banyak dibaca pembaca</span>
        </div>
      </div>

      <div className="space-y-4">
        {articles.slice(0, 5).map((article, index) => (
          <Link
            key={article.id}
            to={`/artikel/${article.slug}`}
            className="group flex gap-3 sm:gap-4 items-start pb-3 border-b border-slate-100 last:border-0 last:pb-0 hover:bg-slate-50 p-2 rounded-xl transition-colors"
          >
            <span className={`font-black text-2xl sm:text-3xl shrink-0 w-8 text-center leading-none mt-1 ${
              index === 0 ? 'text-red-600' : index === 1 ? 'text-amber-500' : index === 2 ? 'text-blue-500' : 'text-slate-300'
            }`}>
              {String(index + 1).padStart(2, '0')}
            </span>

            <div className="flex-1 min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 block mb-0.5">
                {article.category?.name || 'Utama'}
              </span>
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                {article.title}
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                <span className="flex items-center gap-1 font-medium">
                  <Eye className="w-3 h-3 text-slate-400" />
                  {article.views || 0} views
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
