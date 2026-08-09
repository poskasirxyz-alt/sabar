import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Eye, Sparkles, TrendingUp, ChevronRight, Newspaper } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { BreakingNewsTicker } from '../components/BreakingNewsTicker';
import { AdBanner } from '../components/AdBanner';
import { ArticleCardSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import { EmptyState } from '../components/EmptyState';
import { getPublishedArticles, getBreakingNews, getTrendingArticles } from '../services/articles';
import { getActiveAdByPosition } from '../services/ads';
import { Article, AdPlacement } from '../types';

export const HomePage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [breakingNews, setBreakingNews] = useState<Article[]>([]);
  const [trendingArticles, setTrendingArticles] = useState<Article[]>([]);
  const [sidebarAd, setSidebarAd] = useState<AdPlacement | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setError(false);
    try {
      const [allArts, breaking, trending, ad] = await Promise.all([
        getPublishedArticles(),
        getBreakingNews(),
        getTrendingArticles(),
        getActiveAdByPosition('home_sidebar'),
      ]);

      setArticles(allArts);
      setBreakingNews(breaking);
      setTrendingArticles(trending);
      setSidebarAd(ad);
    } catch (err) {
      console.error('Error loading home data:', err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Find Featured Hero Article
  const heroArticle = articles.find((a) => a.is_featured) || articles[0];
  const secondaryArticles = articles.filter((a) => a.id !== heroArticle?.id);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      {/* Breaking News Ticker */}
      <BreakingNewsTicker items={breakingNews} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {loading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <ArticleCardSkeleton />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <ArticleCardSkeleton />
                <ArticleCardSkeleton />
              </div>
            </div>
            <div className="lg:col-span-4 space-y-6">
              <div className="h-96 bg-slate-100 rounded-2xl animate-pulse"></div>
            </div>
          </div>
        ) : error ? (
          <ErrorState onRetry={loadData} />
        ) : articles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Main Content Area (Left 8 Cols) */}
            <section className="lg:col-span-8 space-y-8">
              
              {/* Hero Article Section */}
              {heroArticle && (
                <div className="relative group overflow-hidden rounded-2xl border border-slate-200/80 shadow-md transition-all">
                  <div className="relative h-[380px] sm:h-[440px] w-full overflow-hidden bg-slate-900">
                    <img
                      src={
                        heroArticle.image_url ||
                        'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=1000'
                      }
                      alt={heroArticle.title}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent p-6 sm:p-8 flex flex-col justify-end">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="bg-red-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-xs">
                          {heroArticle.category?.name || 'Utama'}
                        </span>
                        {heroArticle.is_breaking && (
                          <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-xs">
                            BREAKING
                          </span>
                        )}
                      </div>

                      <Link to={`/article/${heroArticle.slug}`}>
                        <h1 className="text-white text-2xl sm:text-4xl font-extrabold leading-tight mb-3 group-hover:text-red-400 transition-colors line-clamp-3">
                          {heroArticle.title}
                        </h1>
                      </Link>

                      {heroArticle.excerpt && (
                        <p className="text-slate-300 text-xs sm:text-sm line-clamp-2 max-w-2xl mb-4 leading-relaxed">
                          {heroArticle.excerpt}
                        </p>
                      )}

                      <div className="flex items-center gap-4 text-[11px] text-slate-300 font-medium">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {heroArticle.published_at
                            ? new Date(heroArticle.published_at).toLocaleDateString('id-ID', {
                                day: 'numeric',
                                month: 'short',
                                year: 'numeric',
                              })
                            : 'Baru saja'}
                        </span>
                        <span>Oleh: {heroArticle.author_name || 'Redaksi'}</span>
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          {heroArticle.views || 0} views
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Secondary Articles Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2">
                  <h2 className="text-base font-black uppercase tracking-wider text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 bg-red-600 rounded-full inline-block"></span>
                    <span>Berita Terkini Hari Ini</span>
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {secondaryArticles.slice(0, 6).map((art) => (
                    <div
                      key={art.id}
                      className="group flex flex-col justify-between p-4 bg-slate-50 hover:bg-white border border-slate-200/80 rounded-2xl transition-all hover:shadow-md"
                    >
                      <div className="space-y-3">
                        <div className="relative h-44 w-full rounded-xl overflow-hidden bg-slate-200">
                          <img
                            src={
                              art.image_url ||
                              'https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?auto=format&fit=crop&q=80&w=500'
                            }
                            alt={art.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute top-2 left-2 bg-red-600 text-white text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-xs shadow-xs">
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

                      <div className="pt-3 mt-3 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                        <span>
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
              </div>

            </section>

            {/* Sidebar Widgets (Right 4 Cols) */}
            <aside className="lg:col-span-4 space-y-8">
              
              {/* Trending Widget */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                <div className="flex items-center justify-between border-b-2 border-red-600 pb-3 mb-6">
                  <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-red-600" />
                    <span>Berita Trending</span>
                  </h2>
                </div>

                <div className="flex flex-col gap-5">
                  {trendingArticles.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4 text-center">
                      Belum ada berita trending.
                    </p>
                  ) : (
                    trendingArticles.slice(0, 5).map((item, idx) => (
                      <Link
                        key={item.id}
                        to={`/article/${item.slug}`}
                        className="flex items-start gap-4 group cursor-pointer"
                      >
                        <span className="text-3xl font-black text-slate-300 group-hover:text-red-600 transition-colors leading-none font-mono">
                          0{idx + 1}
                        </span>
                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] font-black uppercase tracking-wider text-red-600 block mb-1">
                            {item.category?.name || 'Populer'}
                          </span>
                          <h4 className="text-xs font-bold leading-snug text-slate-900 group-hover:underline line-clamp-2">
                            {item.title}
                          </h4>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </div>

              {/* Advertisement Banner Slot */}
              <AdBanner placement={sidebarAd} label="Space Iklan (Home Sidebar)" />

            </aside>

          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
