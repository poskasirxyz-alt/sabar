import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Clock,
  Eye,
  Share2,
  Bookmark,
  ChevronRight,
  TrendingUp,
  Tag,
  MessageSquare,
  Facebook,
  Twitter,
  Send
} from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { AdBanner } from '../components/AdBanner';
import { ArticleDetailSkeleton } from '../components/LoadingSkeleton';
import { ErrorState } from '../components/ErrorState';
import {
  getArticleBySlug,
  getPublishedArticles,
  getTrendingArticles,
  incrementArticleViews
} from '../services/articles';
import { getActiveAdByPosition } from '../services/ads';
import { Article, AdPlacement } from '../types';
import { useToast } from '../context/ToastContext';

export const ArticlePage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { showToast } = useToast();

  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<Article[]>([]);
  const [trendingArticles, setTrendingArticles] = useState<Article[]>([]);
  const [articleAd, setArticleAd] = useState<AdPlacement | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      if (!slug) return;
      setLoading(true);
      setError(false);

      try {
        const art = await getArticleBySlug(slug);
        if (!art) {
          if (isMounted) setError(true);
          return;
        }

        // Increment Views counter
        await incrementArticleViews(art.id);
        art.views = (art.views || 0) + 1;

        const [allArts, trending, ad] = await Promise.all([
          getPublishedArticles(art.category_id),
          getTrendingArticles(),
          getActiveAdByPosition('article_bottom'),
        ]);

        if (isMounted) {
          setArticle(art);
          setRelatedArticles(allArts.filter((a) => a.id !== art.id).slice(0, 3));
          setTrendingArticles(trending);
          setArticleAd(ad);
        }
      } catch (err) {
        console.error('Error loading article:', err);
        if (isMounted) setError(true);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleShare = (platform: string) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(article?.title || '');

    let shareUrl = '';
    if (platform === 'facebook') {
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
    } else if (platform === 'twitter') {
      shareUrl = `https://twitter.com/intent/tweet?text=${title}&url=${url}`;
    } else if (platform === 'whatsapp') {
      shareUrl = `https://api.whatsapp.com/send?text=${title}%20${url}`;
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Tautan berita berhasil disalin ke clipboard!', 'info');
      return;
    }

    window.open(shareUrl, '_blank', 'width=600,height=400');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />
        <ArticleDetailSkeleton />
        <Footer />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />
        <main className="flex-1 max-w-4xl mx-auto px-4 py-16 w-full">
          <ErrorState message="Artikel berita tidak ditemukan atau telah dihapus." />
          <div className="text-center mt-6">
            <Link
              to="/"
              className="px-5 py-2.5 bg-red-600 text-white font-bold text-xs rounded-xl shadow-xs inline-block"
            >
              Kembali ke Halaman Utama
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Breadcrumb Navigation */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 overflow-x-auto pb-2 border-b border-slate-100">
          <Link to="/" className="hover:text-red-600 transition-colors shrink-0">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <Link
            to={`/category/${article.category?.slug}`}
            className="hover:text-red-600 transition-colors shrink-0 font-bold text-slate-800"
          >
            {article.category?.name || 'Utama'}
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="text-slate-400 truncate max-w-xs">{article.title}</span>
        </nav>

        {/* Article Layout (Main + Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Main Article Article Content */}
          <article className="lg:col-span-8 space-y-6">
            
            {/* Category Tag & Flags */}
            <div className="flex items-center gap-2">
              <span className="bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-xs">
                {article.category?.name || 'Berita Utama'}
              </span>
              {article.is_breaking && (
                <span className="bg-amber-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-xs">
                  BREAKING NEWS
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">
              {article.title}
            </h1>

            {/* Excerpt */}
            {article.excerpt && (
              <p className="text-slate-600 text-base leading-relaxed font-medium italic border-l-4 border-red-600 pl-4 py-1">
                {article.excerpt}
              </p>
            )}

            {/* Meta Row (Author, Date, Views, Share) */}
            <div className="flex flex-wrap items-center justify-between gap-4 py-3 border-y border-slate-200 text-xs font-semibold text-slate-500">
              <div className="flex items-center gap-4">
                <span>Oleh: <strong className="text-slate-900">{article.author_name || 'Redaksi'}</strong></span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  {article.published_at
                    ? new Date(article.published_at).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })
                    : 'Baru saja'}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Eye className="w-3.5 h-3.5 text-slate-400" />
                  {article.views || 0} views
                </span>
              </div>

              {/* Quick Share Buttons */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 mr-1">Bagikan:</span>
                <button
                  onClick={() => handleShare('facebook')}
                  className="p-1.5 bg-blue-600 text-white rounded-lg hover:opacity-90"
                  title="Facebook"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleShare('twitter')}
                  className="p-1.5 bg-sky-500 text-white rounded-lg hover:opacity-90"
                  title="Twitter"
                >
                  <Twitter className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleShare('whatsapp')}
                  className="p-1.5 bg-emerald-600 text-white rounded-lg hover:opacity-90"
                  title="WhatsApp"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleShare('copy')}
                  className="p-1.5 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300"
                  title="Salin Tautan"
                >
                  <Share2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Featured Hero Image */}
            {article.image_url && (
              <div className="rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs">
                <img
                  src={article.image_url}
                  alt={article.title}
                  className="w-full h-auto max-h-[480px] object-cover"
                />
                <div className="p-2.5 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500 italic">
                  Foto: Dokumentasi ZONA NETIZEN / Grafis Redaksi
                </div>
              </div>
            )}

            {/* Article Body Content */}
            <div className="prose prose-slate max-w-none text-slate-800 text-base leading-relaxed space-y-4 pt-2">
              {article.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="text-justify leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Tags Section */}
            {article.tags && article.tags.length > 0 && (
              <div className="pt-6 border-t border-slate-200 flex items-center gap-2 flex-wrap">
                <Tag className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="text-xs font-bold text-slate-500 uppercase mr-1">Tag:</span>
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-slate-100 text-slate-700 font-semibold text-xs rounded-full border border-slate-200"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Article Bottom Ad Banner */}
            <AdBanner placement={articleAd} label="Space Iklan (Artikel Bawah)" />

            {/* Related Articles Section */}
            {relatedArticles.length > 0 && (
              <div className="pt-8 border-t-2 border-slate-900 space-y-4">
                <h3 className="text-base font-black uppercase tracking-wider text-slate-900">
                  Berita Terkait Lainnya
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {relatedArticles.map((rel) => (
                    <Link
                      key={rel.id}
                      to={`/article/${rel.slug}`}
                      className="group p-3 bg-slate-50 border border-slate-200 rounded-xl hover:bg-white hover:shadow-xs transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-2">
                        {rel.image_url && (
                          <div className="h-28 rounded-lg overflow-hidden bg-slate-200">
                            <img
                              src={rel.image_url}
                              alt={rel.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                        )}
                        <h4 className="text-xs font-bold text-slate-900 group-hover:text-red-600 line-clamp-2 leading-snug">
                          {rel.title}
                        </h4>
                      </div>
                      <span className="text-[10px] text-slate-400 mt-2 block">
                        {rel.published_at ? new Date(rel.published_at).toLocaleDateString('id-ID') : ''}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

          </article>

          {/* Sidebar Area */}
          <aside className="lg:col-span-4 space-y-8">
            
            {/* Trending Articles Widget */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
              <div className="flex items-center justify-between border-b-2 border-red-600 pb-3 mb-6">
                <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-red-600" />
                  <span>Trending Lainnya</span>
                </h2>
              </div>

              <div className="flex flex-col gap-4">
                {trendingArticles.slice(0, 5).map((t, idx) => (
                  <Link
                    key={t.id}
                    to={`/article/${t.slug}`}
                    className="flex items-start gap-3 group cursor-pointer"
                  >
                    <span className="text-2xl font-black text-slate-300 group-hover:text-red-600 transition-colors font-mono">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-xs font-bold leading-snug text-slate-900 group-hover:underline line-clamp-2">
                        {t.title}
                      </h4>
                      <span className="text-[10px] text-slate-400 mt-0.5 block uppercase">
                        {t.category?.name}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

          </aside>

        </div>
      </main>

      <Footer />
    </div>
  );
};
