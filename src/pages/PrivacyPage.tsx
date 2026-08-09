import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const PrivacyPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 space-y-6">
        <h1 className="text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
          Kebijakan Privasi (Privacy Policy)
        </h1>

        <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-4">
          <p>
            Kebijakan Privasi ini menjelaskan bagaimana ZONA NETIZEN mengumpulkan, menggunakan, dan melindungi informasi pribadi pengguna saat mengakses layanan berita kami.
          </p>

          <h2 className="text-base font-bold text-slate-900">1. Pengumpulan Informasi</h2>
          <p>
            Kami mengumpulkan informasi non-pribadi seperti data agregat jumlah pengunjung, jenis peramban, dan riwayat halaman yang diakses untuk analisis peningkatan kualitas konten dan statistik portal.
          </p>

          <h2 className="text-base font-bold text-slate-900">2. Penggunaan Cookie</h2>
          <p>
            ZONA NETIZEN menggunakan cookie untuk mengoptimalkan pengalaman navigasi Anda, menyimpan preferensi tampilan, serta menyajikan iklan yang relevan melalui mitra penyedia iklan terpercaya.
          </p>

          <h2 className="text-base font-bold text-slate-900">3. Keamanan Data</h2>
          <p>
            Kami menerapkan langkah-langkah keamanan teknis untuk melindungi data pengunjung dari akses tanpa izin atau pengungkapan yang tidak sah.
          </p>

          <h2 className="text-base font-bold text-slate-900">4. Perubahan Kebijakan</h2>
          <p>
            ZONA NETIZEN berhak memperbarui Kebijakan Privasi ini sewaktu-waktu tanpa pemberitahuan sebelumnya. Perubahan akan langsung berlaku setelah ditayangkan pada halaman ini.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};
