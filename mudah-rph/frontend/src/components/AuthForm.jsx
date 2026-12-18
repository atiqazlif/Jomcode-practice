import { useState } from 'react';
import { BookOpenCheck, Lock, Mail, Printer, ShieldCheck, Sparkles, UserPlus, LogIn } from 'lucide-react';

export default function AuthForm({ onLogin, onSignup, busy }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  async function handleLogin(event) {
    event.preventDefault();
    await onLogin(email.trim(), password);
  }

  return (
    <div className="no-print mx-auto mt-6 grid max-w-4xl gap-8 lg:grid-cols-12 lg:items-center">
      {/* Bahagian Penerangan Mesra Guru */}
      <div className="space-y-5 lg:col-span-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
          <BookOpenCheck className="h-4 w-4" />
          Workspace Guru Malaysia
        </span>
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          Tulis, susun &amp; cetak laporan RPH dalam beberapa minit.
        </h2>
        <p className="text-base leading-relaxed text-slate-600">
          Direka ringkas supaya guru boleh fokus pada pengajaran.
        </p>

        <div className="space-y-3 pt-2">
          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600 ring-1 ring-emerald-200">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Borang Teratur &amp; Pantas</p>
              <p className="text-xs text-slate-500">Tarikh, subjek, objektif, aktiviti dan refleksi dalam satu paparan.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-sky-50 p-2 text-sky-600 ring-1 ring-sky-200">
              <Printer className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Salin &amp; Cetak PDF 1-Klik</p>
              <p className="text-xs text-slate-500">Terus salin teks ke WhatsApp/Word atau cetak laporan kemas.</p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600 ring-1 ring-indigo-200">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Privasi Akaun Terjamin</p>
              <p className="text-xs text-slate-500">Rekod anda hanya boleh dilihat dan diubah oleh akaun anda sendiri.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Kad Borang Log Masuk / Daftar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-6">
        <div className="mb-6">
          <h3 className="text-xl font-bold text-slate-900">Log Masuk Akaun Guru</h3>
          <p className="mt-1 text-sm text-slate-500">
            Masukkan email dan kata laluan anda untuk mula mengurus RPH.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Email Guru
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="cikgu@sekolah.edu.my"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-semibold text-slate-700">
              Kata Laluan
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 aksara"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-3 text-sm text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <button
              type="submit"
              disabled={busy || !email.trim() || !password}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LogIn className="h-4 w-4" />
              Log Masuk
            </button>
            <button
              type="button"
              disabled={busy || !email.trim() || password.length < 6}
              onClick={() => onSignup(email.trim(), password)}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <UserPlus className="h-4 w-4" />
              Daftar Baru
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
