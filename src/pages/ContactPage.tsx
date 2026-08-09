import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useToast } from '../context/ToastContext';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const { showToast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast('Harap isi semua kolom formulir kontak', 'error');
      return;
    }

    setSubmitted(true);
    showToast('Pesan Anda berhasil terkirim ke redaksi!', 'success');
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 py-12 space-y-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-black uppercase text-red-600 tracking-widest bg-red-50 px-3 py-1 rounded-full">
            Hubungi Kami
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Kontak & Layanan Redaksi
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
            Sampaikan pers rilis, hak jawab, kritik, saran, atau kerja sama iklan kepada tim redaksi ZONA NETIZEN.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Contact Details Card (Left) */}
          <div className="md:col-span-5 bg-slate-900 text-white p-8 rounded-3xl space-y-6 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-lg font-bold border-b border-slate-800 pb-3">
                Informasi Kantor Redaksi
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Alamat Redaksi</span>
                    <p className="text-slate-400">
                      Gedung Pers ZONA NETIZEN, Lantai 5, Jakarta Pusat, Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Email Redaksi & Iklan</span>
                    <p className="text-slate-400 font-mono">redaksi@zonanetizen.id</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-300 block mb-0.5">Hotline Redaksi</span>
                    <p className="text-slate-400 font-mono">+62 812-3456-7890</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-400">
              Jam Operasional Redaksi:<br />
              Senin - Jumat (08:00 - 20:00 WIB)
            </div>
          </div>

          {/* Form Area (Right) */}
          <div className="md:col-span-7 bg-slate-50 p-8 rounded-3xl border border-slate-200">
            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-bold text-slate-900">Pesan Terkirim!</h3>
                <p className="text-xs text-slate-600 max-w-sm mx-auto">
                  Terima kasih telah menghubungi ZONA NETIZEN. Tim redaksi kami akan merespons pesan Anda secepatnya.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-base font-extrabold text-slate-900 mb-4">
                  Kirim Pesan Ke Redaksi
                </h3>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Nama Lengkap <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda..."
                    className="w-full text-xs bg-white border border-slate-300 rounded-xl p-3 outline-hidden focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Email Aktif <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@contoh.com"
                    className="w-full text-xs bg-white border border-slate-300 rounded-xl p-3 outline-hidden focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Subjek / Keperluan
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Siaran Pers / Kerjasama / Hak Jawab"
                    className="w-full text-xs bg-white border border-slate-300 rounded-xl p-3 outline-hidden focus:border-red-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">
                    Isi Pesan <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tuliskan pesan lengkap di sini..."
                    className="w-full text-xs bg-white border border-slate-300 rounded-xl p-3 outline-hidden focus:border-red-600"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
};
