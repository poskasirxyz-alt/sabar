import React from 'react';
import { ShieldCheck, Award, Users, Globe } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 space-y-10">
        <div className="text-center space-y-3">
          <span className="text-xs font-black uppercase text-red-600 tracking-widest bg-red-50 px-3 py-1 rounded-full">
            Tentang Kami
          </span>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            ZONA NETIZEN
          </h1>
          <p className="text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Portal berita digital terdepan di Indonesia yang berkomitmen menyajikan informasi akurat, berimbang, objektif, dan aktual.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-slate-200">
          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-2">
            <ShieldCheck className="w-8 h-8 text-red-600 mx-auto" />
            <h3 className="font-extrabold text-slate-900 text-base">Integritas Redaksi</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mematuhi Kode Etik Jurnalistik dan Undang-Undang Pers Republik Indonesia secara independen.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-2">
            <Users className="w-8 h-8 text-red-600 mx-auto" />
            <h3 className="font-extrabold text-slate-900 text-base">Jurnalisme Warga</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Mewadahi aspirasi dan suara warganet dari seluruh penjuru Indonesia secara konstruktif.
            </p>
          </div>

          <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-center space-y-2">
            <Globe className="w-8 h-8 text-red-600 mx-auto" />
            <h3 className="font-extrabold text-slate-900 text-base">Cakupan Nasional</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Menjangkau isu politik, nasional, teknologi, olahraga, hiburan, dan ekonomi secara realtime.
            </p>
          </div>
        </div>

        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4">
          <h2 className="text-xl font-bold text-slate-900">Visi Redaksi ZONA NETIZEN</h2>
          <p>
            Menjadi media berita digital independen tepercaya di era informasi cepat, berdedikasi menangkal disinformasi serta memberikan pencerahan publik melalui liputan mendalam dan beretika.
          </p>

          <h2 className="text-xl font-bold text-slate-900">Pedoman Media Cyber</h2>
          <p>
            Seluruh wartawan dan jurnalis ZONA NETIZEN dibekali kartu identitas resmi pers dan dilarang meminta atau menerima imbalan dalam bentuk apa pun dari narasumber terkait tugas jurnalisme.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};
