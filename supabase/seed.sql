-- ====================================================================
-- ZONA NETIZEN - INITIAL SEED DATA
-- ====================================================================

-- 1. Insert Categories
INSERT INTO public.categories (id, name, slug, description, image_url) VALUES
('11111111-1111-1111-1111-111111111111', 'Nasional', 'nasional', 'Berita politik, hukum, pemerintahan, dan isu nasional Indonesia terkini', 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800'),
('22222222-2222-2222-2222-222222222222', 'Teknologi', 'teknologi', 'Perkembangan AI, gadget, startup, dan inovasi teknologi terbaru', 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'),
('33333333-3333-3333-3333-333333333333', 'Gaya Hidup', 'gaya-hidup', 'Tips kesehatan, kuliner, travel, fashion, dan tren masa kini', 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800'),
('44444444-4444-4444-4444-444444444444', 'Olahraga', 'olahraga', 'Berita sepak bola nasional, bulutangkis, otomotif, dan olahraga dunia', 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=800'),
('55555555-5555-5555-5555-555555555555', 'Hiburan', 'hiburan', 'Kabar selebriti, film, musik, dan fenomena pop culture viral', 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800'),
('66666666-6666-6666-6666-666666666666', 'Ekonomi', 'ekonomi', 'Pasar saham, bisnis, keuangan pribadi, UMKM, dan makro ekonomi', 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800')
ON CONFLICT (slug) DO NOTHING;

-- 2. Insert Site Settings
INSERT INTO public.site_settings (
    id,
    site_name,
    site_description,
    logo_url,
    favicon_url,
    contact_email,
    facebook_url,
    instagram_url,
    youtube_url,
    tiktok_url,
    telegram_url,
    whatsapp_url
) VALUES (
    'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
    'ZONA NETIZEN',
    'Portal Berita dan Informasi Terkini',
    'https://cdn.phototourl.com/member/2026-08-06-dd5c6385-3c9e-4ee1-9751-df2a871bde54.png',
    'https://cdn.phototourl.com/member/2026-08-06-c031a75e-778c-4193-9355-908627a652b3.jpg',
    'redaksi@zonanetizen.id',
    'https://facebook.com/zonanetizen',
    'https://instagram.com/zonanetizen',
    'https://youtube.com/@zonanetizen',
    'https://tiktok.com/@zonanetizen',
    'https://t.me/zonanetizen',
    'https://wa.me/6281234567890'
) ON CONFLICT DO NOTHING;

-- 3. Insert Advertisements
INSERT INTO public.ads (id, title, image_url, target_url, duration, active, position) VALUES
('ad111111-1111-1111-1111-111111111111', 'Promo Spesial Gadget Terbaru 2026', 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1200', 'https://zonanetizen.id', 5, true, 'popup'),
('ad222222-2222-2222-2222-222222222222', 'Iklan Banner Atas - Layanan Cloud Terpercaya', 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1200', 'https://zonanetizen.id', 0, true, 'home_top'),
('ad333333-3333-3333-3333-333333333333', 'Kemitraan UMKM Naik Kelas - Daftar Sekarang', 'https://images.unsplash.com/photo-1542744094-3a31b272c490?auto=format&fit=crop&q=80&w=1200', 'https://zonanetizen.id', 0, true, 'home_middle'),
('ad444444-4444-4444-4444-444444444444', 'Diskon Tiket Konser & Festival Musik', 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=800', 'https://zonanetizen.id', 0, true, 'sidebar')
ON CONFLICT DO NOTHING;

-- 4. Insert Sample Articles
INSERT INTO public.articles (
    id, title, slug, excerpt, content, image_url, category_id, author_name, status, published_at, is_featured, is_breaking, is_trending, views, tags, meta_title, meta_description
) VALUES 
(
    'a1111111-1111-1111-1111-111111111111',
    'Pemerintah Luncurkan Inisiatif Digitalisasi Nasional untuk Percepatan Ekonomi 2026',
    'pemerintah-luncurkan-inisiatif-digitalisasi-nasional-2026',
    'Pemerintah secara resmi meluncurkan program percepatan transformasi digital yang menyasar jutaan UMKM di seluruh wilayah Indonesia.',
    'JAKARTA — Dalam langkah strategis memperkuat pilar ekonomi digital, pemerintah secara resmi meluncurkan Inisiatif Digitalisasi Nasional 2026. Program ini bertujuan mengakselerasi adopsi teknologi bagi usaha mikro, kecil, dan menengah (UMKM) serta memperluas konektivitas pita lebar di pelosok Nusantara.

Menteri Komunikasi dan Digital menekankan bahwa integrasi kecerdasan buatan (AI) dan platform transaksi digital yang aman menjadi prioritas utama. "Target kami adalah mencetak 10 juta UMKM terdigitalisasi penuh dalam dua tahun mendatang," tegasnya dalam peluncuran resmi di Jakarta.

Selain pendampingan teknis, program ini menyediakan insentif infrastruktur internet berkecepatan tinggi bagi daerah terdepan, terluar, dan tertinggal (3T). Langkah ini mendapat apresiasi luas dari pelaku industri teknologi dan ekonomi kreatif.',
    'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200',
    '11111111-1111-1111-1111-111111111111',
    'Tim Redaksi Nasional',
    'published',
    NOW() - INTERVAL '1 hour',
    true,
    true,
    true,
    1420,
    ARRAY['Digitalisasi', 'Pemerintah', 'UMKM', 'Ekonomi Digital'],
    'Pemerintah Luncurkan Inisiatif Digitalisasi Nasional 2026 - Zona Netizen',
    'Portal berita Zona Netizen - Pemerintah resmi luncurkan percepatan transformasi digital untuk jutaan UMKM Indonesia.'
),
(
    'a2222222-2222-2222-2222-222222222222',
    'Revolusi AI Generatif Terkini: Model Terbaru Mampu Menulis Kode dan Analisis Data Secara Real-Time',
    'revolusi-ai-generatif-terkini-model-terbaru-2026',
    'Perkembangan pesat kecerdasan buatan kini merambah otomatisasi pemrograman kompleks dan prediksi bisnis berbasis data.',
    'Dunia teknologi kembali dihebohkan dengan kemunculan generasi terbaru kecerdasan buatan yang mampu mengeksekusi tugas analitis berkecepatan tinggi tanpa latency berarti.

Para peneliti merekayasa arsitektur pemrosesan bahasa alami yang memungkinkan pemahaman konteks multimodal secara simultan. Tidak hanya menghasilkan teks dan gambar berkualitas tinggi, sistem ini kini sanggup memeriksa keamanan sintaksis perangkat lunak dan merekomendasikan optimasi arsitektur data secara otomatis.

Chief Technology Officer salah satu startup teknologi terkemuka menyatakan, "Teknologi ini memberikan dorongan produktivitas luar biasa bagi para pengembang software, memungkinkan efisiensi hingga lima kali lipat."',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200',
    '22222222-2222-2222-2222-222222222222',
    'Rian Prasetya',
    'published',
    NOW() - INTERVAL '3 hours',
    false,
    false,
    true,
    980,
    ARRAY['AI', 'Teknologi', 'Coding', 'Inovasi'],
    'Revolusi AI Generatif Terkini - Zona Netizen',
    'Berita teknologi Zona Netizen mengenai perkembangan AI generatif terbaru tahun 2026.'
),
(
    'a3333333-3333-3333-3333-333333333333',
    'Tips Menjaga Keseimbangan Kerja dan Hidup (Work-Life Balance) Bagi Generasi Muda',
    'tips-menjaga-keseimbangan-kerja-dan-hidup-work-life-balance',
    'Simak langkah praktis mengelola stres pekerjaan, waktu beristirahat, dan menjaga kesehatan mental di tengah hiruk-pikuk karier modern.',
    'Menerapkan work-life balance bukanlah hal yang mustahil jika dilakukan dengan komitmen dan disiplin pribadi yang baik. Di era kerja hibrida, batas antara urusan kantor dan ruang pribadi sering kali kabur.

Berikut adalah beberapa rekomendasi dari praktisi kesehatan mental:

1. Tetapkan Batas Waktu Komunikasi Kerja: Matikan notifikasi pesan pekerjaan setelah jam operasional usai.
2. Sediakan Waktu Khusus untuk Hobinya: Melakukan aktivitas non-pekerjaan sangat efektif memulihkan energi otak.
3. Rutin Berolahraga Ringan: Jalan kaki 20 menit sehari mampu menekan hormon kortisol penyebab stres.
4. Jangan Ragu Meminta Bantuan: Komunikasikan kapasitas kerja dengan atasan secara transparan.',
    'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=1200',
    '33333333-3333-3333-3333-333333333333',
    'Siti Rahmawati',
    'published',
    NOW() - INTERVAL '5 hours',
    false,
    false,
    false,
    650,
    ARRAY['Gaya Hidup', 'Kesehatan Mental', 'Work Life Balance'],
    'Tips Work Life Balance Generasi Muda - Zona Netizen',
    'Kumpulan tips gaya hidup sehat dan menjaga mental di dunia kerja bersama Zona Netizen.'
),
(
    'a4444444-4444-4444-4444-444444444444',
    'Timnas Indonesia Tampil Memukau di Kualifikasi Pertandingan Internasional',
    'timnas-indonesia-tampil-memukau-di-kualifikasi-internasional',
    'Skuat Garuda berhasil menundukkan tim unggulan melalui aksi cemerlang lini serang dan pertahanan solid sepanjang 90 menit.',
    'Stadion Gelora Bung Karno kembali bergemuruh setelah Tim Nasional Indonesia mencatatkan kemenangan gemilang dalam pertandingan Kualifikasi Internasional.

Sejak peluit pertama dibunyikan, anak asuh pelatih kepala tampil menekan dengan kombinasi umpan pendek dan serangan balik cepat. Gol pembuka tercipta di menit ke-34 melalui sundulan mematikan memanfaatkan umpan silang akurat dari sisi kanan.

Dukungan puluhan ribu suporter setia menjadi pemain ke-12 yang membakar semangat Garuda hingga peluit panjang berbunyi. Kemenangan ini memperbesar peluang Indonesia melangkah ke babak selanjutnya.',
    'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&q=80&w=1200',
    '44444444-4444-4444-4444-444444444444',
    'Budi Santoso',
    'published',
    NOW() - INTERVAL '8 hours',
    false,
    true,
    true,
    3120,
    ARRAY['Timnas', 'Sepak Bola', 'Olahraga', 'Indonesia'],
    'Timnas Indonesia Memukau di Kualifikasi - Zona Netizen',
    'Kabar berita olahraga terbaru seputar kemenangan luar biasa Timnas Indonesia.'
),
(
    'a5555555-5555-5555-5555-555555555555',
    'Sektor Ekonomi Kreatif dan Pariwisata Mengalami Peningkatan Signifikan',
    'sektor-ekonomi-kreatif-dan-pariwisata-mengalami-peningkatan-signifikan',
    'Laporan kuartal pertama menunjukkan kenaikan kunjungan wisatawan domestik dan pertumbuhan produk lokal hingga 25 persen.',
    'Geliat pariwisata nusantara kian menunjukkan tren positif seiring dengan meningkatnya minat masyarakat terhadap destinasi wisata lokal berkonsep keberlanjutan (eco-tourism).

Data terbaru menunjukkan bahwa penjualan produk ekonomi kreatif khas daerah, mulai dari kriya hingga kuliner tradisional, naik secara konsisten. "Masyarakat kini semakin bangga menggunakan dan mengonsumsi produk buatan Indonesia," tutur Ketua Asosiasi Industri Kreatif.',
    'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200',
    '66666666-6666-6666-6666-666666666666',
    'Dewi Lestari',
    'published',
    NOW() - INTERVAL '12 hours',
    false,
    false,
    false,
    430,
    ARRAY['Ekonomi', 'Pariwisata', 'UMKM', 'Kreatif'],
    'Ekonomi Kreatif & Pariwisata Mendorong Pertumbuhan - Zona Netizen',
    'Ulasan perkembangan ekonomi dan sektor pariwisata nasional terbaru.'
)
ON CONFLICT (slug) DO NOTHING;
