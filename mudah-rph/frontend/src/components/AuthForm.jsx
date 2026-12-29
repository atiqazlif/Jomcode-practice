import { useState } from 'react';
import {
  BookOpenCheck,
  Eye,
  EyeOff,
  Languages,
  Lock,
  LogIn,
  Mail,
  Printer,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { TEXT } from '../lib/i18n';

export default function AuthForm({ onLogin, onSignup, busy, lang }) {
  const t = TEXT[lang];
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const isSignup = mode === 'signup';

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSignup) {
      await onSignup(email.trim(), password);
    } else {
      await onLogin(email.trim(), password);
    }
  }

  return (
    <div className="no-print mx-auto mt-6 grid max-w-5xl gap-8 lg:grid-cols-12 lg:items-center">
      {/* Bahagian Penerangan Mesra Guru */}
      <div className="space-y-6 lg:col-span-6">
        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
          <BookOpenCheck className="h-4 w-4 text-emerald-700" />
          {t.badge}
        </span>

        <div className="space-y-3">
          <h2 className="text-3xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
            {t.heroTitle}
          </h2>
          <p className="text-base leading-relaxed text-stone-600">{t.heroDesc}</p>
        </div>

        <div className="space-y-3 pt-1">
          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-3.5 shadow-xs">
            <div className="rounded-xl bg-emerald-50 p-2.5 text-emerald-700 ring-1 ring-emerald-200/70">
              <Languages className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-800">{t.feat1Title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-500">{t.feat1Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-3.5 shadow-xs">
            <div className="rounded-xl bg-amber-50 p-2.5 text-amber-700 ring-1 ring-amber-200/70">
              <Printer className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-800">{t.feat2Title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-500">{t.feat2Desc}</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5 rounded-2xl border border-stone-200/80 bg-white p-3.5 shadow-xs">
            <div className="rounded-xl bg-teal-50 p-2.5 text-teal-700 ring-1 ring-teal-200/70">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-bold text-stone-800">{t.feat3Title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-stone-500">{t.feat3Desc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Kad Borang Log Masuk / Daftar */}
      <section className="rounded-3xl border border-stone-200/90 bg-white p-6 shadow-md sm:p-8 lg:col-span-6">
        <div
          role="group"
          aria-label={t.tabLogin}
          className="mb-6 grid grid-cols-2 rounded-2xl bg-stone-100 p-1"
        >
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
              !isSignup
                ? 'bg-white text-emerald-800 shadow-xs ring-1 ring-stone-200/80'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {t.tabLogin}
          </button>
          <button
            type="button"
            onClick={() => setMode('signup')}
            className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
              isSignup
                ? 'bg-white text-emerald-800 shadow-xs ring-1 ring-stone-200/80'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            {t.tabSignup}
          </button>
        </div>

        <div className="mb-6">
          <h3 id="auth-form-heading" className="text-xl font-extrabold text-stone-900">
            {isSignup ? t.signupHeading : t.loginHeading}
          </h3>
          <p className="mt-1 text-sm text-stone-500">
            {isSignup ? t.signupSub : t.loginSub}
          </p>
        </div>

        <form onSubmit={handleSubmit} aria-labelledby="auth-form-heading" className="space-y-4">
          <div>
            <label htmlFor="auth-email" className="mb-1.5 block text-sm font-semibold text-stone-700">
              {t.emailLabel}
            </label>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
              <input
                id="auth-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                spellCheck={false}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-3 text-base text-stone-900 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label htmlFor="auth-password" className="mb-1.5 block text-sm font-semibold text-stone-700">
              {t.passwordLabel}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-stone-400" />
              <input
                id="auth-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                aria-describedby="auth-password-hint"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2.5 pl-10 pr-11 text-base text-stone-900 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 sm:text-sm"
              />
              <button
                type="button"
                aria-pressed={showPassword}
                aria-label={showPassword ? t.hidePassword : t.showPassword}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2 top-2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-stone-500 transition hover:bg-stone-200/70 hover:text-stone-800"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            <p id="auth-password-hint" className="mt-1.5 text-xs text-stone-500">
              {t.passwordHint}
            </p>
          </div>

          <button
            type="submit"
            disabled={busy}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isSignup ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
            {isSignup ? t.signupBtn : t.loginBtn}
          </button>

          <div className="pt-1 text-center">
            <button
              type="button"
              onClick={() => setMode(isSignup ? 'login' : 'signup')}
              className="text-xs font-semibold text-emerald-700 transition hover:text-emerald-900 hover:underline"
            >
              {isSignup ? t.switchToLogin : t.switchToSignup}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
