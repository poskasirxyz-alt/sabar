import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Newspaper, ChevronRight, Eye, Clock } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ArticleCardSkeleton } from '../components/LoadingSkeleton';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { getPublishedArticles } from '../services/articles';
import { getCategoryBySlug } from '../services/categories';
import { Article, Category } from '../types';

export const CategoryPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const [category, setCategory] = useState<Category | null>(null);
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadData() {
      if (!slug) return;
      setLoading(true);
      setError(false);

      try {
        const cat = await getCategoryBySlug(slug);
        if (!cat) {
          setError(true);
          return;
        }

        const arts = await getPublishedArticles(cat.id);
        setCategory(cat);
        setArticles(arts);
      } catch (err) {
        console.error('Error loading category:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />
        <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
            <ArticleCardSkeleton />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !category) {
    return (
      <div className="min-h-screen bg-white text-slate-900 flex flex-col">
        <Header />
        <main className="flex-1 max-w-4xl mx-auto px-4 py-16 w-full">
          <ErrorState message="Kategori berita tidak ditemukan." />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500">
          <Link to="/" className="hover:text-red-600">
            Beranda
          </Link>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold uppercase">{category.name}</span>
        </nav>

        {/* Category Header Banner */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl border border-slate-800 shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-2">
            <span className="text-[10px] uppercase font-bold tracking-widest text-red-500 bg-red-950/80 px-2.5 py-1 rounded-sm border border-red-800">
              Kanal Berita
            </span>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                {category.description}
              </p>
            )}
          </div>
        </div>

        {/* Articles List */}
        {articles.length === 0 ? (
          <EmptyState
            title={`Belum Ada Berita di Kanal ${category.name}`}
            description="Redaksi ZONA NETIZEN sedang menyiapkan liputan berita terbaru untuk kanal ini."
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((art) => (
              <div
                key={art.id}
                className="group flex flex-col justify-between p-4 bg-slate-50 hover:bg-white border border-slate-200/80 rounded-2xl transition-all hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="relative h-48 w-full rounded-xl overflow-hidden bg-slate-200">
                    <img
                      src={
                        art.image_url ||
                        'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=500'
                      }
                      alt={art.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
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
