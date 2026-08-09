import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ChevronRight, ChevronLeft } from 'lucide-react';
import { Article } from '../types';

interface BreakingNewsProps {
  articles: Article[];
}

export const BreakingNews: React.FC<BreakingNewsProps> = ({ articles }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (articles.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [articles.length]);

  if (!articles || articles.length === 0) {
    return null;
  }

  const currentArticle = articles[currentIndex];

  return (
    <div className="bg-red-600 text-white shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        <div className="flex items-center gap-3">
          
          {/* Badge */}
          <div className="flex items-center gap-1.5 bg-slate-950 text-red-400 font-extrabold text-xs tracking-wider uppercase px-2.5 py-1 rounded-md shrink-0 animate-pulse">
            <Zap className="w-3.5 h-3.5 fill-red-400" />
            <span>BREAKING NEWS</span>
          </div>

          {/* Scrolling Headline */}
          <div className="flex-1 overflow-hidden">
            <Link
              to={`/artikel/${currentArticle.slug}`}
              className="text-sm font-semibold hover:underline block truncate transition-all duration-300"
            >
              {currentArticle.title}
            </Link>
          </div>

          {/* Controls */}
          {articles.length > 1 && (
            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setCurrentIndex((prev) => (prev - 1 + articles.length) % articles.length)}
                className="p-1 hover:bg-red-700 rounded transition-colors"
                aria-label="Sebelumnya"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-medium opacity-90 px-1">
                {currentIndex + 1}/{articles.length}
              </span>
              <button
                onClick={() => setCurrentIndex((prev) => (prev + 1) % articles.length)}
                className="p-1 hover:bg-red-700 rounded transition-colors"
                aria-label="Selanjutnya"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
