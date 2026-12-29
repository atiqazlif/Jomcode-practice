import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  LogOut,
  Search,
  X,
} from 'lucide-react';
import { api } from './lib/api';
import { TEXT, statusLabel, subjectLabel } from './lib/i18n';
import { useRequest } from './hooks/useRequest';
import AuthForm from './components/AuthForm';
import RphForm from './components/RphForm';
import RphList from './components/RphList';
import RphDetail from './components/RphDetail';

export default function App() {
  const [lang, setLang] = useState(() => (localStorage.getItem('rph_lang') === 'en' ? 'en' : 'ms'));
  const [token, setToken] = useState(() => localStorage.getItem('rph_token') || '');
  const [teacherEmail, setTeacherEmail] = useState(() => localStorage.getItem('rph_email') || '');
  const [records, setRecords] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const deleteDialogRef = useRef(null);
  const { busy, error, message, run, setError } = useRequest();

  const t = TEXT[lang];

  useEffect(() => {
    localStorage.setItem('rph_lang', lang);
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Mudah RPH — Bilingual Lesson Plan Studio'
        : 'Mudah RPH — Studio Nota & Laporan RPH Guru';
  }, [lang]);

  useEffect(() => {
    if (!token) {
      setRecords([]);
      return;
    }
    let active = true;
    setLoadingList(true);
    api('/rph', {}, token)
      .then((data) => {
        if (active) setRecords(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoadingList(false);
      });
    return () => {
      active = false;
    };
  }, [token, setError]);

  async function handleLogin(email, password) {
    return run(async () => {
      const data = await api('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
      localStorage.setItem('rph_token', data.access_token);
      localStorage.setItem('rph_email', data.email || email);
      setToken(data.access_token);
      setTeacherEmail(data.email || email);
      return data;
    }, t.msgLoginSuccess);
  }

  async function handleSignup(email, password) {
    return run(async () => {
      return api('/signup', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
    }, t.msgSignupSuccess);
  }

  function handleLogout() {
    localStorage.removeItem('rph_token');
    localStorage.removeItem('rph_email');
    setToken('');
    setTeacherEmail('');
    setEditing(null);
    setSelected(null);
  }

  async function handleCreate(payload) {
    return run(async () => {
      const created = await api(
        '/rph',
        { method: 'POST', body: JSON.stringify(payload) },
        token
      );
      setRecords((current) => [created, ...current]);
      return created;
    }, t.msgCreated);
  }

  async function handleUpdate(payload) {
    return run(async () => {
      const updated = await api(
        `/rph/${editing.id}`,
        { method: 'PUT', body: JSON.stringify(payload) },
        token
      );
      setRecords((current) =>
        current.map((item) => (item.id === editing.id ? updated : item))
      );
      if (selected?.id === editing.id) setSelected(updated);
      setEditing(null);
      return updated;
    }, t.msgUpdated);
  }

  function requestDelete(item) {
    setPendingDelete(item);
    deleteDialogRef.current?.showModal();
  }

  async function confirmDelete() {
    const item = pendingDelete;
    deleteDialogRef.current?.close();
    if (!item) return;
    await run(async () => {
      await api(`/rph/${item.id}`, { method: 'DELETE' }, token);
      setRecords((current) => current.filter((row) => row.id !== item.id));
      if (editing?.id === item.id) setEditing(null);
      if (selected?.id === item.id) setSelected(null);
      return true;
    }, t.msgDeleted);
  }

  const filteredRecords = records.filter((item) => {
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.tajuk.toLowerCase().includes(query) ||
      item.subjek.toLowerCase().includes(query) ||
      subjectLabel(item.subjek, lang).toLowerCase().includes(query) ||
      item.kelas.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selesaiCount = records.filter((r) => r.status === 'Selesai').length;
  const drafCount = records.filter((r) => r.status === 'Draf').length;

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      {/* Bar Navigasi Atas */}
      <nav className="no-print sticky top-0 z-10 border-b border-stone-200/90 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-700 text-white shadow-sm">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold leading-none tracking-tight text-stone-900">
                {t.appTitle}
              </h1>
              <p className="mt-0.5 text-xs text-stone-500">{t.appSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Penukar Bahasa BM | EN */}
            <div
              role="group"
              aria-label={t.langLabel}
              className="inline-flex items-center rounded-xl border border-stone-200 bg-stone-100 p-0.5"
            >
              <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-stone-400 sm:block" />
              <button
                type="button"
                aria-pressed={lang === 'ms'}
                onClick={() => setLang('ms')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  lang === 'ms'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                BM
              </button>
              <button
                type="button"
                aria-pressed={lang === 'en'}
                onClick={() => setLang('en')}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                  lang === 'en'
                    ? 'bg-emerald-700 text-white shadow-xs'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                EN
              </button>
            </div>

            {token && (
              <>
                <span className="hidden rounded-full bg-stone-100 px-3 py-1.5 text-xs font-semibold text-stone-700 md:inline-block">
                  {teacherEmail}
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.logout}
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        {/* Notifikasi Status / Ralat */}
        {error && (
          <div
            role="alert"
            className="no-print mb-5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-800"
          >
            {error}
          </div>
        )}
        {(busy || message) && (
          <div
            role="status"
            className="no-print mb-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          >
            {busy ? t.processing : message}
          </div>
        )}

        {!token ? (
          <AuthForm onLogin={handleLogin} onSignup={handleSignup} busy={busy} lang={lang} />
        ) : (
          <div className="space-y-6">
            {/* Kad Statistik Interaktif (Klik untuk Tapis) */}
            <section className="no-print space-y-2">
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  {t.welcomeLabel}
                </p>
                <p className="hidden text-xs text-stone-400 sm:block">{t.statHint}</p>
              </div>
              <div className="grid gap-3.5 sm:grid-cols-3">
                <button
                  type="button"
                  onClick={() => setStatusFilter('Semua')}
                  className={`flex items-center gap-3.5 rounded-2xl border bg-white p-4 text-left shadow-xs transition hover:shadow-sm ${
                    statusFilter === 'Semua'
                      ? 'border-emerald-500 ring-2 ring-emerald-200/70'
                      : 'border-stone-200'
                  }`}
                >
                  <div className="rounded-xl bg-stone-100 p-3 text-stone-700">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-stone-500">{t.statTotal}</p>
                    <p className="text-2xl font-extrabold text-stone-900">{records.length}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setStatusFilter('Selesai')}
                  className={`flex items-center gap-3.5 rounded-2xl border bg-white p-4 text-left shadow-xs transition hover:shadow-sm ${
                    statusFilter === 'Selesai'
                      ? 'border-emerald-500 ring-2 ring-emerald-200/70'
                      : 'border-stone-200'
                  }`}
                >
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-stone-500">{t.statCompleted}</p>
                    <p className="text-2xl font-extrabold text-stone-900">{selesaiCount}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setStatusFilter('Draf')}
                  className={`flex items-center gap-3.5 rounded-2xl border bg-white p-4 text-left shadow-xs transition hover:shadow-sm ${
                    statusFilter === 'Draf'
                      ? 'border-amber-400 ring-2 ring-amber-200/70'
                      : 'border-stone-200'
                  }`}
                >
                  <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-stone-500">{t.statDraft}</p>
                    <p className="text-2xl font-extrabold text-stone-900">{drafCount}</p>
                  </div>
                </button>
              </div>
            </section>

            {/* Susun Atur 2 Lajur: Borang Kiri, Senarai & Laporan Kanan */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:sticky lg:top-20 lg:col-span-5">
                {editing ? (
                  <RphForm
                    key={editing.id}
                    initialData={editing}
                    onSubmit={handleUpdate}
                    onCancel={() => setEditing(null)}
                    busy={busy}
                    lang={lang}
                  />
                ) : (
                  <RphForm onSubmit={handleCreate} busy={busy} lang={lang} />
                )}
              </div>

              <div className="space-y-5 lg:col-span-7">
                <RphDetail record={selected} onClose={() => setSelected(null)} lang={lang} />

                <search className="no-print block rounded-2xl border border-stone-200/90 bg-white p-4 shadow-xs">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-stone-400" />
                      <input
                        type="search"
                        aria-label={t.searchAriaLabel}
                        spellCheck={false}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder={t.searchPlaceholder}
                        className="w-full rounded-xl border border-stone-300 bg-stone-50 py-2 pl-9 pr-9 text-sm text-stone-900 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200"
                      />
                      {search && (
                        <button
                          type="button"
                          aria-label={t.clearSearch}
                          onClick={() => setSearch('')}
                          className="absolute right-2 top-2 rounded-lg p-1 text-stone-400 hover:bg-stone-200/70 hover:text-stone-700"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {['Semua', 'Selesai', 'Draf'].map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setStatusFilter(value)}
                          className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                            statusFilter === value
                              ? 'bg-emerald-700 text-white shadow-xs'
                              : 'border border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                          }`}
                        >
                          {value === 'Semua' ? t.filterAll : statusLabel(value, lang)}
                        </button>
                      ))}
                    </div>
                  </div>
                </search>

                <RphList
                  records={filteredRecords}
                  loading={loadingList}
                  busy={busy}
                  lang={lang}
                  onView={setSelected}
                  onEdit={(item) => {
                    setEditing(item);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onDelete={requestDelete}
                />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Dialog Pengesahan Padam (Native <dialog> mengikut Modern Web Guidance) */}
      <dialog
        ref={deleteDialogRef}
        aria-labelledby="delete-dialog-title"
        onClose={() => setPendingDelete(null)}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-stone-200 bg-white p-6 text-stone-900 shadow-2xl"
      >
        <div className="flex items-start gap-3.5">
          <div className="rounded-2xl bg-rose-50 p-2.5 text-rose-600 ring-1 ring-rose-200">
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h1 id="delete-dialog-title" className="text-base font-extrabold text-stone-900">
              {t.deleteTitle}
            </h1>
            {pendingDelete && (
              <p className="text-sm font-semibold text-stone-800">
                “{pendingDelete.tajuk}” ({pendingDelete.tarikh})
              </p>
            )}
            <p className="text-xs leading-relaxed text-stone-500">{t.deleteDesc}</p>
          </div>
        </div>

        <form method="dialog" className="mt-6 flex justify-end gap-2.5">
          <button
            value="cancel"
            autoFocus
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            {t.deleteCancel}
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            className="rounded-xl bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-rose-700"
          >
            {t.deleteConfirm}
          </button>
        </form>
      </dialog>
    </div>
  );
}
