import { supabase } from '../lib/supabase';
import { Article, ArticleStatus } from '../types';
import { INITIAL_CATEGORIES } from './categories';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'a1111111-1111-1111-1111-111111111111',
    title: 'Pemerintah Luncurkan Inisiatif Digitalisasi Nasional untuk Percepatan Ekonomi 2026',
    slug: 'pemerintah-luncurkan-inisiatif-digitalisasi-nasional-2026',
    excerpt: 'Pemerintah secara resmi meluncurkan program percepatan transformasi digital yang menyasar jutaan UMKM di seluruh wilayah Indonesia.',
    content: `JAKARTA — Dalam langkah strategis memperkuat pilar ekonomi digital, pemerintah secara resmi meluncurkan Inisiatif Digitalisasi Nasional 2026. Program ini bertujuan mengakselerasi adopsi teknologi bagi usaha mikro, kecil, dan menengah (UMKM) serta memperluas konektivitas pita lebar di pelosok Nusantara.

Menteri Komunikasi dan Digital menekankan bahwa integrasi kecerdasan buatan (AI) dan platform transaksi digital yang aman menjadi prioritas utama. "Target kami adalah mencetak 10 juta UMKM terdigitalisasi penuh dalam dua tahun mendatang," tegasnya dalam peluncuran resmi di Jakarta.

Selain pendampingan teknis, program ini menyediakan insentif infrastruktur internet berkecepatan tinggi bagi daerah terdepan, terluar, dan tertinggal (3T). Langkah ini mendapat apresiasi luas dari pelaku industri teknologi dan ekonomi kreatif.`,
    image_url: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
    category_id: '11111111-1111-1111-1111-111111111111',
    category: INITIAL_CATEGORIES[0],
    author_name: 'Tim Redaksi Nasional',
    status: 'published',
    published_at: new Date(Date.now() - 3600000).toISOString(),
    is_featured: true,
    is_breaking: true,
    is_trending: true,
    views: 1420,
    tags: ['Digitalisasi', 'Pemerintah', 'UMKM', 'Ekonomi Digital'],
    meta_title: 'Pemerintah Luncurkan Inisiatif Digitalisasi Nasional 2026 - Zona Netizen',
    meta_description: 'Portal berita Zona Netizen - Pemerintah resmi luncurkan percepatan transformasi digital untuk jutaan UMKM Indonesia.',
    created_at: new Date().toISOString()
  },
  {
    id: 'a2222222-2222-2222-2222-222222222222',
    title: 'Revolusi AI Generatif Terkini: Model Terbaru Mampu Menulis Kode dan Analisis Data Real-Time',
    slug: 'revolusi-ai-generatif-terkini-model-terbaru-2026',
    excerpt: 'Perkembangan pesat kecerdasan buatan kini merambah otomatisasi pemrograman kompleks dan prediksi bisnis berbasis data.',
    content: `Dunia teknologi kembali dihebohkan dengan kemunculan generasi terbaru kecerdasan buatan yang mampu mengeksekusi tugas analitis berkecepatan tinggi tanpa latency berarti.

Para peneliti merekayasa arsitektur pemrosesan bahasa alami yang memungkinkan pemahaman konteks multimodal secara simultan. Tidak hanya menghasilkan teks dan gambar berkualitas tinggi, sistem ini kini sanggup memeriksa keamanan sintaksis perangkat lunak dan merekomendasikan optimasi arsitektur data secara otomatis.

Chief Technology Officer salah satu startup teknologi terkemuka menyatakan, "Teknologi ini memberikan dorongan produktivitas luar biasa bagi para pengembang software, memungkinkan efisiensi hingga lima kali lipat."`,
    image_url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    category_id: '22222222-2222-2222-2222-222222222222',
    category: INITIAL_CATEGORIES[1],
    author_name: 'Rian Prasetya',
    status: 'published',
    published_at: new Date(Date.now() - 3600000 * 3).toISOString(),
    is_featured: false,
    is_breaking: false,
    is_trending: true,
    views: 980,
    tags: ['AI', 'Teknologi', 'Coding', 'Inovasi'],
    meta_title: 'Revolusi AI Generatif Terkini - Zona Netizen',
    meta_description: 'Berita teknologi Zona Netizen mengenai perkembangan AI generatif terbaru tahun 2026.',
    created_at: new Date().toISOString()
  },
  {
    id: 'a3333333-3333-3333-3333-333333333333',
    title: 'Tips Menjaga Keseimbangan Kerja dan Hidup (Work-Life Balance) Bagi Generasi Muda',
    slug: 'tips-menjaga-keseimbangan-kerja-dan-hidup-work-life-balance',
    excerpt: 'Simak langkah praktis mengelola stres pekerjaan, waktu beristirahat, dan menjaga kesehatan mental di tengah hiruk-pikuk karier modern.',
    content: `Menerapkan work-life balance bukanlah hal yang mustahil jika dilakukan dengan komitmen dan disiplin pribadi yang baik. Di era kerja hibrida, batas antara urusan kantor dan ruang pribadi sering kali kabur.

Berikut adalah beberapa rekomendasi dari praktisi kesehatan mental:
1. Tetapkan Batas Waktu Komunikasi Kerja: Matikan notifikasi pesan pekerjaan setelah jam operasional usai.
2. Sediakan Waktu Khusus untuk Hobinya: Melakukan aktivitas non-pekerjaan sangat efektif memulihkan energi otak.
3. Rutin Berolahraga Ringan: Jalan kaki 20 menit sehari mampu menekan hormon kortisol penyebab stres.
4. Jangan Ragu Meminta Bantuan: Komunikasikan kapasitas kerja dengan atasan secara transparan.`,
    image_url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200',
    category_id: '33333333-3333-3333-3333-333333333333',
    category: INITIAL_CATEGORIES[2],
    author_name: 'Siti Rahmawati',
    status: 'published',
    published_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    is_featured: false,
    is_breaking: false,
    is_trending: false,
    views: 650,
    tags: ['Gaya Hidup', 'Kesehatan Mental', 'Work Life Balance'],
    meta_title: 'Tips Work Life Balance Generasi Muda - Zona Netizen',
    meta_description: 'Kumpulan tips gaya hidup sehat dan menjaga mental di dunia kerja bersama Zona Netizen.',
    created_at: new Date().toISOString()
  },
  {
    id: 'a4444444-4444-4444-4444-444444444444',
    title: 'Timnas Indonesia Tampil Memukau di Kualifikasi Pertandingan Internasional',
    slug: 'timnas-indonesia-tampil-memukau-di-kualifikasi-internasional',
    excerpt: 'Skuat Garuda berhasil menundukkan tim unggulan melalui aksi cemerlang lini serang dan pertahanan solid sepanjang 90 menit.',
    content: `Stadion Gelora Bung Karno kembali bergemuruh setelah Tim Nasional Indonesia mencatatkan kemenangan gemilang dalam pertandingan Kualifikasi Internasional.

Sejak peluit pertama dibunyikan, anak asuh pelatih kepala tampil menekan dengan kombinasi umpan pendek dan serangan balik cepat. Gol pembuka tercipta di menit ke-34 melalui sundulan mematikan memanfaatkan umpan silang akurat dari sisi kanan.

Dukungan puluhan ribu suporter setia menjadi pemain ke-12 yang membakar semangat Garuda hingga peluit panjang berbunyi. Kemenangan ini memperbesar peluang Indonesia melangkah ke babak selanjutnya.`,
    image_url: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200',
    category_id: '44444444-4444-4444-4444-444444444444',
    category: INITIAL_CATEGORIES[3],
    author_name: 'Budi Santoso',
    status: 'published',
    published_at: new Date(Date.now() - 3600000 * 8).toISOString(),
    is_featured: false,
    is_breaking: true,
    is_trending: true,
    views: 3120,
    tags: ['Timnas', 'Sepak Bola', 'Olahraga', 'Indonesia'],
    meta_title: 'Timnas Indonesia Memukau di Kualifikasi - Zona Netizen',
    meta_description: 'Kabar berita olahraga terbaru seputar kemenangan luar biasa Timnas Indonesia.',
    created_at: new Date().toISOString()
  },
  {
    id: 'a5555555-5555-5555-5555-555555555555',
    title: 'Sektor Ekonomi Kreatif dan Pariwisata Mengalami Peningkatan Signifikan',
    slug: 'sektor-ekonomi-kreatif-dan-pariwisata-mengalami-peningkatan-signifikan',
    excerpt: 'Laporan kuartal pertama menunjukkan kenaikan kunjungan wisatawan domestik dan pertumbuhan produk lokal hingga 25 persen.',
    content: `Geliat pariwisata nusantara kian menunjukkan tren positif seiring dengan meningkatnya minat masyarakat terhadap destinasi wisata lokal berkonsep keberlanjutan (eco-tourism).

Data terbaru menunjukkan bahwa penjualan produk ekonomi kreatif khas daerah, mulai dari kriya hingga kuliner tradisional, naik secara konsisten. "Masyarakat kini semakin bangga menggunakan dan mengonsumsi produk buatan Indonesia," tutur Ketua Asosiasi Industri Kreatif.`,
    image_url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200',
    category_id: '66666666-6666-6666-6666-666666666666',
    category: INITIAL_CATEGORIES[5],
    author_name: 'Dewi Lestari',
    status: 'published',
    published_at: new Date(Date.now() - 3600000 * 12).toISOString(),
    is_featured: false,
    is_breaking: false,
    is_trending: false,
    views: 430,
    tags: ['Ekonomi', 'Pariwisata', 'UMKM', 'Kreatif'],
    meta_title: 'Ekonomi Kreatif & Pariwisata Mendorong Pertumbuhan - Zona Netizen',
    meta_description: 'Ulasan perkembangan ekonomi dan sektor pariwisata nasional terbaru.',
    created_at: new Date().toISOString()
  }
];

let memoryArticles = [...INITIAL_ARTICLES];

function mapCategory(art: any): Article {
  if (art.category) return art;
  const found = INITIAL_CATEGORIES.find(c => c.id === art.category_id);
  return { ...art, category: found };
}

export async function getPublishedArticles(
  categoryIdOrLimit?: string | number,
  limitOrQuery?: number | string,
  offsetParam: number = 0
): Promise<Article[]> {
  let categoryId: string | undefined = undefined;
  let query: string | undefined = undefined;
  let limit: number = 20;
  let offset: number = offsetParam;

  if (typeof categoryIdOrLimit === 'string') {
    categoryId = categoryIdOrLimit;
  } else if (typeof categoryIdOrLimit === 'number') {
    limit = categoryIdOrLimit;
  }

  if (typeof limitOrQuery === 'string') {
    query = limitOrQuery;
  } else if (typeof limitOrQuery === 'number') {
    limit = limitOrQuery;
  }

  if (query) {
    return searchArticles(query, categoryId);
  }

  try {
    let q = supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('status', 'published');

    if (categoryId) {
      q = q.eq('category_id', categoryId);
    }

    const { data, error } = await q
      .order('published_at', { ascending: false })
      .range(offset, offset + limit - 1);

    if (error || !data || data.length === 0) {
      return memoryArticles
        .filter(a => a.status === 'published' && (!categoryId || a.category_id === categoryId))
        .sort((a, b) => new Date(b.published_at || b.created_at || '').getTime() - new Date(a.published_at || a.created_at || '').getTime())
        .slice(offset, offset + limit)
        .map(mapCategory);
    }

    return data.map(mapCategory);
  } catch (err) {
    return memoryArticles
      .filter(a => a.status === 'published' && (!categoryId || a.category_id === categoryId))
      .slice(offset, offset + limit)
      .map(mapCategory);
  }
}

export async function getFeaturedArticle(): Promise<Article | null> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('status', 'published')
      .eq('is_featured', true)
      .order('published_at', { ascending: false })
      .limit(1)
      .single();

    if (error || !data) {
      const feat = memoryArticles.find(a => a.status === 'published' && a.is_featured);
      return feat ? mapCategory(feat) : (memoryArticles[0] ? mapCategory(memoryArticles[0]) : null);
    }

    return mapCategory(data);
  } catch (err) {
    const feat = memoryArticles.find(a => a.status === 'published' && a.is_featured);
    return feat ? mapCategory(feat) : (memoryArticles[0] ? mapCategory(memoryArticles[0]) : null);
  }
}

export async function getBreakingArticles(): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('status', 'published')
      .eq('is_breaking', true)
      .order('published_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return memoryArticles.filter(a => a.status === 'published' && a.is_breaking).map(mapCategory);
    }
    return data.map(mapCategory);
  } catch (err) {
    return memoryArticles.filter(a => a.status === 'published' && a.is_breaking).map(mapCategory);
  }
}

export async function getTrendingArticles(limit: number = 5): Promise<Article[]> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('status', 'published')
      .order('views', { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) {
      return memoryArticles
        .filter(a => a.status === 'published')
        .sort((a, b) => b.views - a.views)
        .slice(0, limit)
        .map(mapCategory);
    }
    return data.map(mapCategory);
  } catch (err) {
    return memoryArticles
      .filter(a => a.status === 'published')
      .sort((a, b) => b.views - a.views)
      .slice(0, limit)
      .map(mapCategory);
  }
}

export async function getArticlesByCategory(categorySlug: string, limit: number = 20): Promise<{ articles: Article[]; category: any }> {
  try {
    // get category first
    const { data: cat } = await supabase
      .from('categories')
      .select('*')
      .eq('slug', categorySlug)
      .single();

    if (!cat) {
      const foundCat = INITIAL_CATEGORIES.find(c => c.slug === categorySlug);
      if (!foundCat) return { articles: [], category: null };
      const filtered = memoryArticles.filter(a => a.category_id === foundCat.id && a.status === 'published').map(mapCategory);
      return { articles: filtered, category: foundCat };
    }

    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('status', 'published')
      .eq('category_id', cat.id)
      .order('published_at', { ascending: false })
      .limit(limit);

    if (error || !data) {
      const filtered = memoryArticles.filter(a => a.category_id === cat.id && a.status === 'published').map(mapCategory);
      return { articles: filtered, category: cat };
    }

    return { articles: data.map(mapCategory), category: cat };
  } catch (err) {
    const foundCat = INITIAL_CATEGORIES.find(c => c.slug === categorySlug);
    if (!foundCat) return { articles: [], category: null };
    const filtered = memoryArticles.filter(a => a.category_id === foundCat.id && a.status === 'published').map(mapCategory);
    return { articles: filtered, category: foundCat };
  }
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('slug', slug)
      .single();

    if (error || !data) {
      const found = memoryArticles.find(a => a.slug === slug);
      return found ? mapCategory(found) : null;
    }
    return mapCategory(data);
  } catch (err) {
    const found = memoryArticles.find(a => a.slug === slug);
    return found ? mapCategory(found) : null;
  }
}

export async function searchArticles(query: string, categoryId?: string): Promise<Article[]> {
  const cleanQ = query.trim().toLowerCase();
  try {
    let q = supabase
      .from('articles')
      .select('*, category:categories(*)')
      .eq('status', 'published');

    if (categoryId) {
      q = q.eq('category_id', categoryId);
    }

    if (cleanQ) {
      q = q.ilike('title', `%${cleanQ}%`);
    }

    const { data, error } = await q.order('published_at', { ascending: false });

    if (error || !data) {
      return memoryArticles
        .filter(a => {
          if (a.status !== 'published') return false;
          if (categoryId && a.category_id !== categoryId) return false;
          if (!cleanQ) return true;
          return a.title.toLowerCase().includes(cleanQ) || (a.content && a.content.toLowerCase().includes(cleanQ));
        })
        .map(mapCategory);
    }
    return data.map(mapCategory);
  } catch (err) {
    return memoryArticles
      .filter(a => {
        if (a.status !== 'published') return false;
        if (categoryId && a.category_id !== categoryId) return false;
        if (!cleanQ) return true;
        return a.title.toLowerCase().includes(cleanQ);
      })
      .map(mapCategory);
  }
}

export async function incrementViews(articleId: string): Promise<void> {
  try {
    // Fetch current view count first
    const { data } = await supabase.from('articles').select('views').eq('id', articleId).single();
    if (data) {
      await supabase
        .from('articles')
        .update({ views: (data.views || 0) + 1 })
        .eq('id', articleId);
    }
  } catch (err) {
    const found = memoryArticles.find(a => a.id === articleId);
    if (found) {
      found.views = (found.views || 0) + 1;
    }
  }
}

// ADMIN FUNCTIONS
export async function getAdminArticles(status?: ArticleStatus, categoryId?: string, searchQuery?: string): Promise<Article[]> {
  try {
    let q = supabase.from('articles').select('*, category:categories(*)');

    if (status) {
      q = q.eq('status', status);
    }
    if (categoryId) {
      q = q.eq('category_id', categoryId);
    }
    if (searchQuery) {
      q = q.ilike('title', `%${searchQuery.trim()}%`);
    }

    const { data, error } = await q.order('created_at', { ascending: false });

    if (error || !data) {
      return memoryArticles
        .filter(a => {
          if (status && a.status !== status) return false;
          if (categoryId && a.category_id !== categoryId) return false;
          if (searchQuery && !a.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
          return true;
        })
        .map(mapCategory);
    }
    return data.map(mapCategory);
  } catch (err) {
    return memoryArticles.map(mapCategory);
  }
}

export async function createArticle(article: Omit<Article, 'id' | 'views' | 'created_at' | 'updated_at'>): Promise<Article> {
  try {
    const newArt = {
      ...article,
      views: 0,
      published_at: article.status === 'published' ? (article.published_at || new Date().toISOString()) : null
    };

    const { data, error } = await supabase
      .from('articles')
      .insert([newArt])
      .select('*, category:categories(*)')
      .single();

    if (error) {
      console.warn('Supabase article insert failed, fallback to local memory:', error);
      const created: Article = {
        ...newArt,
        id: crypto.randomUUID(),
        views: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      memoryArticles.unshift(created);
      return mapCategory(created);
    }
    return mapCategory(data);
  } catch (err) {
    const created: Article = {
      ...article,
      id: crypto.randomUUID(),
      views: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    memoryArticles.unshift(created);
    return mapCategory(created);
  }
}

export async function updateArticle(id: string, article: Partial<Article>): Promise<Article | null> {
  try {
    const { data, error } = await supabase
      .from('articles')
      .update(article)
      .eq('id', id)
      .select('*, category:categories(*)')
      .single();

    if (error) {
      const idx = memoryArticles.findIndex(a => a.id === id);
      if (idx !== -1) {
        memoryArticles[idx] = { ...memoryArticles[idx], ...article, updated_at: new Date().toISOString() };
        return mapCategory(memoryArticles[idx]);
      }
      return null;
    }
    return mapCategory(data);
  } catch (err) {
    const idx = memoryArticles.findIndex(a => a.id === id);
    if (idx !== -1) {
      memoryArticles[idx] = { ...memoryArticles[idx], ...article, updated_at: new Date().toISOString() };
      return mapCategory(memoryArticles[idx]);
    }
    return null;
  }
}

export async function deleteArticle(id: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('articles')
      .delete()
      .eq('id', id);

    if (error) {
      memoryArticles = memoryArticles.filter(a => a.id !== id);
      return true;
    }
    return true;
  } catch (err) {
    memoryArticles = memoryArticles.filter(a => a.id !== id);
    return true;
  }
}

export const getBreakingNews = getBreakingArticles;
export const incrementArticleViews = incrementViews;
