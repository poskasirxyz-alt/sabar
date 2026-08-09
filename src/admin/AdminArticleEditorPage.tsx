import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  Eye,
  Image as ImageIcon,
  Sparkles,
  Zap,
  TrendingUp,
  Tag,
  Clock,
  HelpCircle
} from 'lucide-react';
import { AdminHeader } from './AdminHeader';
import { AdminSidebar } from './AdminSidebar';
import {
  getArticleBySlug,
  getAdminArticles,
  createArticle,
  updateArticle
} from '../services/articles';
import { getCategories } from '../services/categories';
import { getAdminProfile } from '../services/auth';
import { Article, Category, ArticleStatus, AdminProfile } from '../types';
import { useToast } from '../context/ToastContext';

export const AdminArticleEditorPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profile, setProfile] = useState<AdminProfile | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [autoSlug, setAutoSlug] = useState(true);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [authorName, setAuthorName] = useState('Redaksi Zona Netizen');
  const [status, setStatus] = useState<ArticleStatus>('published');
  const [isFeatured, setIsFeatured] = useState(false);
  const [isBreaking, setIsBreaking] = useState(false);
  const [isTrending, setIsTrending] = useState(false);
  const [tagsInput, setTagsInput] = useState('');
  const [metaTitle, setMetaTitle] = useState('');
  const [metaDescription, setMetaDescription] = useState('');

  useEffect(() => {
    async function init() {
      try {
        const [prof, cats] = await Promise.all([getAdminProfile(), getCategories()]);
        setProfile(prof);
        setCategories(cats);

        if (cats.length > 0 && !categoryId) {
          setCategoryId(cats[0].id);
        }

        if (isEdit && id) {
          const arts = await getAdminArticles();
          const target = arts.find((a) => a.id === id);
          if (target) {
            setTitle(target.title);
            setSlug(target.slug);
            setAutoSlug(false);
            setExcerpt(target.excerpt || '');
            setContent(target.content || '');
            setImageUrl(target.image_url || '');
            setCategoryId(target.category_id || (cats[0] ? cats[0].id : ''));
            setAuthorName(target.author_name || 'Redaksi Zona Netizen');
            setStatus(target.status);
            setIsFeatured(target.is_featured);
            setIsBreaking(target.is_breaking);
            setIsTrending(target.is_trending);
            setTagsInput(target.tags ? target.tags.join(', ') : '');
            setMetaTitle(target.meta_title || '');
            setMetaDescription(target.meta_description || '');
          } else {
            showToast('Artikel tidak ditemukan', 'error');
            navigate('/admin/articles');
          }
        }
      } catch (err) {
        showToast('Gagal memuat form editor', 'error');
      } finally {
        setLoading(false);
      }
    }
    init();
  }, [id, isEdit]);

  // Helper for slug generation
  const generateSlug = (text: string) => {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (autoSlug) {
      setSlug(generateSlug(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !slug.trim() || !content.trim()) {
      showToast('Judul, slug, dan isi konten artikel wajib diisi', 'error');
      return;
    }

    const tagsArray = tagsInput
      ? tagsInput.split(',').map((t) => t.trim()).filter(Boolean)
      : [];

    const articleData = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      image_url: imageUrl.trim(),
      category_id: categoryId,
      author_name: authorName.trim() || 'Redaksi Zona Netizen',
      status,
      is_featured: isFeatured,
      is_breaking: isBreaking,
      is_trending: isTrending,
      tags: tagsArray,
      meta_title: metaTitle.trim() || title.trim(),
      meta_description: metaDescription.trim() || excerpt.trim(),
    };

    setSaving(true);
    try {
      if (isEdit && id) {
        await updateArticle(id, articleData);
        showToast('Artikel berhasil diperbarui!', 'success');
      } else {
        await createArticle(articleData);
        showToast('Artikel baru berhasil diterbitkan!', 'success');
      }
      navigate('/admin/articles');
    } catch (err: any) {
      showToast(err.message || 'Gagal menyimpan artikel', 'error');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>
          <p className="text-xs font-bold text-slate-600">Memuat Editor Artikel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex">
      <AdminSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex-1 md:ml-64 flex flex-col min-w-0">
        <AdminHeader
          title={isEdit ? 'Edit Artikel' : 'Tambah Artikel Baru'}
          subtitle="Form penyuntingan artikel, gambar, SEO, dan status publikasi"
          profile={profile}
          onOpenSidebar={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-8 space-y-6 flex-1">
          <div className="flex items-center justify-between">
            <Link
              to="/admin/articles"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-red-600 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Daftar Artikel</span>
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Main Content Form (Left) */}
            <div className="lg:col-span-8 space-y-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-5">
                
                {/* Title */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2">
                    Judul Artikel <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={handleTitleChange}
                    placeholder="Masukkan judul berita utama..."
                    className="w-full text-base font-bold text-slate-900 bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white rounded-xl px-4 py-3 outline-hidden"
                  />
                </div>

                {/* Slug */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="text-xs font-bold uppercase text-slate-700">
                      URL Slug (SEO) <span className="text-red-600">*</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setAutoSlug(!autoSlug);
                        if (!autoSlug) setSlug(generateSlug(title));
                      }}
                      className="text-[11px] font-semibold text-red-600 hover:underline"
                    >
                      {autoSlug ? 'Edit Manual' : 'Otomatis dari Judul'}
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={slug}
                    onChange={(e) => {
                      setAutoSlug(false);
                      setSlug(e.target.value);
                    }}
                    placeholder="judul-artikel-berita"
                    className="w-full text-xs font-mono text-slate-800 bg-slate-50 border border-slate-300 focus:border-red-500 rounded-xl px-4 py-2.5 outline-hidden"
                  />
                </div>

                {/* Excerpt */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2">
                    Ringkasan Berita (Excerpt)
                  </label>
                  <textarea
                    rows={2}
                    value={excerpt}
                    onChange={(e) => setExcerpt(e.target.value)}
                    placeholder="Ringkasan singkat berita untuk ditampilkan pada kartu berita..."
                    className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white rounded-xl p-3 outline-hidden"
                  />
                </div>

                {/* Main Content */}
                <div>
                  <label className="block text-xs font-extrabold uppercase text-slate-700 mb-2">
                    Isi Konten Berita Lengkap <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    rows={12}
                    required
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Tuliskan berita lengkap di sini..."
                    className="w-full text-sm leading-relaxed text-slate-900 bg-slate-50 border border-slate-300 focus:border-red-500 focus:bg-white rounded-xl p-4 outline-hidden font-sans"
                  />
                </div>

              </div>

              {/* SEO Meta Box */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                  Optimasi SEO & Meta
                </h3>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={metaTitle}
                    onChange={(e) => setMetaTitle(e.target.value)}
                    placeholder={title || 'Judul Meta Search Engine'}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={metaDescription}
                    onChange={(e) => setMetaDescription(e.target.value)}
                    placeholder={excerpt || 'Deskripsi singkat untuk mesin pencari Google...'}
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-hidden"
                  />
                </div>
              </div>

            </div>

            {/* Sidebar Controls (Right) */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Status & Submit Card */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                  Publikasi & Status
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status Artikel
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                    className="w-full bg-slate-50 border border-slate-300 text-xs font-bold rounded-xl p-3 outline-hidden"
                  >
                    <option value="published">Published (Terbit Publik)</option>
                    <option value="draft">Draft (Simpan Penyuntingan)</option>
                    <option value="archived">Archived (Arsip)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kategori Berita
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 text-xs font-bold rounded-xl p-3 outline-hidden"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Penulis / Redaksi
                  </label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="Nama penulis..."
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-hidden"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-md shadow-red-900/30 flex items-center justify-center gap-2"
                >
                  {saving ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>{isEdit ? 'Simpan Perubahan' : 'Terbitkan Artikel'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Featured Flags */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2">
                  Penyematan Konten
                </h3>

                <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                  />
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-bold text-slate-800">Artikel Utama (Hero)</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={isBreaking}
                    onChange={(e) => setIsBreaking(e.target.checked)}
                    className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                  />
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-red-600" />
                    <span className="text-xs font-bold text-slate-800">Breaking News</span>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={isTrending}
                    onChange={(e) => setIsTrending(e.target.checked)}
                    className="w-4 h-4 text-red-600 rounded focus:ring-red-500"
                  />
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-amber-600" />
                    <span className="text-xs font-bold text-slate-800">Berita Trending</span>
                  </div>
                </label>
              </div>

              {/* Featured Image URL */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2">
                  Gambar Sampul Artikel
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    URL Gambar Sampul
                  </label>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-hidden"
                  />
                </div>

                {imageUrl && (
                  <div className="mt-2 rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-36">
                    <img
                      src={imageUrl}
                      alt="Preview Sampul"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Tags Input */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900 border-b border-slate-100 pb-2">
                  Tag Berita
                </h3>

                <div>
                  <input
                    type="text"
                    value={tagsInput}
                    onChange={(e) => setTagsInput(e.target.value)}
                    placeholder="Nasional, Politik, AI, UMKM..."
                    className="w-full text-xs bg-slate-50 border border-slate-300 rounded-xl p-2.5 outline-hidden"
                  />
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    Pisahkan setiap kata kunci tag dengan tanda koma (,)
                  </span>
                </div>
              </div>

            </div>

          </form>
        </main>
      </div>
    </div>
  );
};
