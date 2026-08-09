import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, ChevronRight } from 'lucide-react';
import { Article } from '../types';

interface BreakingNewsTickerProps {
  articles: Article[];
}

export const BreakingNewsTicker: React.FC<BreakingNewsTickerProps> = ({ articles }) => {
  if (!articles || articles.length === 0) return null;

  return (
    <div className="bg-slate-900 text-white border-y border-slate-800 py-2.5 px-4 overflow-hidden shadow-inner">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        {/* Label Badge */}
        <div className="flex items-center gap-1.5 bg-red-600 text-white text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-sm shrink-0 shadow-xs">
          <Zap className="w-3.5 h-3.5 fill-current animate-pulse text-amber-300" />
          <span>BREAKING</span>
        </div>

        {/* Marquee Ticker */}
        <div className="overflow-hidden relative flex-1">
          <div className="animate-marquee whitespace-nowrap flex items-center gap-8">
            {articles.concat(articles).map((art, idx) => (
              <Link
                key={`${art.id}-${idx}`}
                to={`/article/${art.slug}`}
                className="inline-flex items-center gap-2 hover:text-red-400 text-xs font-semibold tracking-wide transition-colors"
              >
                <span className="text-slate-400 font-mono text-[10px]">
                  [{art.published_at ? new Date(art.published_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : 'Terbaru'}]
                </span>
                <span className="text-slate-100">{art.title}</span>
                <ChevronRight className="w-3 h-3 text-red-500 shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
