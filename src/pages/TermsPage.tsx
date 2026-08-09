import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 space-y-6">
        <h1 className="text-3xl font-black text-slate-900 border-b border-slate-200 pb-4">
          Syarat & Ketentuan Layanan (Terms of Service)
        </h1>

        <div className="prose prose-slate max-w-none text-slate-700 text-sm leading-relaxed space-y-4">
          <p>
            Selamat datang di ZONA NETIZEN. Dengan mengakses dan menggunakan portal berita ini, Anda menyetujui untuk terikat oleh Syarat dan Ketentuan berikut.
          </p>

          <h2 className="text-base font-bold text-slate-900">1. Hak Cipta & Kekayaan Intelektual</h2>
          <p>
            Seluruh konten teks, gambar, video, logo, dan tata letak di ZONA NETIZEN dilindungi oleh Undang-Undang Hak Cipta. Pengutipan berita diperbolehkan dengan mencantumkan sumber dan tautan aktif menuju artikel asli.
          </p>

          <h2 className="text-base font-bold text-slate-900">2. Tanggung Jawab Pengguna</h2>
          <p>
            Pengguna dilarang menyebarkan konten bermuatan SARA, pornografi, ujaran kebencian, atau informasi hoaks di kolom komentar maupun saluran partisipasi warga.
          </p>

          <h2 className="text-base font-bold text-slate-900">3. Sanggahan (Disclaimer)</h2>
          <p>
            Meskipun kami berupaya menyajikan informasi seakurat mungkin, ZONA NETIZEN tidak bertanggung jawab atas kerugian materiil maupun non-materiil yang timbul akibat penggunaan informasi di situs ini.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};
