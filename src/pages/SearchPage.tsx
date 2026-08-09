import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ChevronRight, Eye, Clock } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArticleCardSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { getPublishedArticles } from '../services/articles';
import { Article } from '../types';

export const SearchPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';

  const [searchTerm, setSearchTerm] = useState(queryParam);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setSearchTerm(queryParam);

    async function doSearch() {
      setLoading(true);
      try {
        const results = await getPublishedArticles(undefined, queryParam);
        setArticles(results);
      } catch (err) {
        console.error('Search error:', err);
      } finally {
        setLoading(false);
      }
    }

    doSearch();
  }, [queryParam]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      setSearchParams({ q: searchTerm.trim() });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="hover:text-red-600">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold">Pencarian Berita</span>
        </nav>

        {/* Search Header Form */}
        <div className="bg-slate-50 p-6 sm:p-8 rounded-3xl border border-slate-200">
          <h1 className="text-xl font-extrabold text-slate-900 mb-2">
            Hasil Pencarian Kata Kunci
          </h1>
          {queryParam && (
            <p className="text-xs text-slate-500 mb-4">
              Menampilkan hasil untuk: <strong className="text-red-600">"{queryParam}"</strong> ({articles.length} berita ditemukan)
            </p>
          )}

          <form onSubmit={handleSearchSubmit} className="flex gap-2 max-w-2xl">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari berita berdasarkan judul..."
                className="w-full bg-white border border-slate-300 focus:border-red-600 rounded-xl pl-11 pr-4 py-3 text-sm text-slate-900 outline-hidden"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-colors shadow-xs"
            >
              Cari
            </button>
          </form>
        </div>

        {/* Search Results Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
          </div>
        ) : articles.length === 0 ? (
          <EmptyState
            title="Tidak Ada Berita Ditemukan"
            description={`Maaf, tidak ditemukan artikel berita dengan kata kunci "${queryParam}". Coba gunakan kata kunci lain.`}
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((art) => (
              <div
                key={art.id}
                className="group flex flex-col justify-between p-4 bg-slate-50 hover:bg-white border border-slate-200/80 rounded-2xl transition-all hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-200">
                    <img
                      src={
                        art.image_url ||
                        'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=500'
                      }
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 bg-red-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-xs">
                      {art.category?.name || 'Berita'}
                    </span>
                  </div>

                  <Link to={`/article/${art.slug}`}>
                    <h3 className="text-sm font-extrabold text-slate-900 group-hover:text-red-600 transition-colors line-clamp-2 leading-snug">
                      {art.title}
                    </h3>
                  </Link>

                  {art.excerpt && (
                    <p className="text-slate-600 text-xs line-clamp-2 leading-relaxed">
                      {art.excerpt}
                    </p>
                  )}
                </div>

                <div className="pt-3 mt-4 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {art.published_at
                      ? new Date(art.published_at).toLocaleDateString('id-ID')
                      : 'Terbaru'}
                  </span>
                  <span className="flex items-center gap-1 font-mono">
                    <Eye className="w-3 h-3" />
                    {art.views || 0}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
};
