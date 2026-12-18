import { useEffect, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Clock,
  FileText,
  LogOut,
  Search,
} from 'lucide-react';
import { api } from './lib/api';
import { useRequest } from './hooks/useRequest';
import AuthForm from './components/AuthForm';
import RphForm from './components/RphForm';
import RphList from './components/RphList';
import RphDetail from './components/RphDetail';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('rph_token') || '');
  const [teacherEmail, setTeacherEmail] = useState(() => localStorage.getItem('rph_email') || '');
  const [records, setRecords] = useState([]);
  const [loadingList, setLoadingList] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const { busy, error, message, run, setError } = useRequest();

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
    }, 'Berjaya log masuk!');
  }

  async function handleSignup(email, password) {
    return run(async () => {
      return api('/signup', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
    }, 'Akaun guru didaftarkan! Sila sahkan email (jika perlu) atau terus Log Masuk.');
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
    }, 'Rekod RPH berjaya disimpan!');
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
    }, 'Rekod RPH berjaya dikemaskini!');
  }

  async function handleDelete(item) {
    if (!window.confirm(`Padam RPH "${item.tajuk}" (${item.tarikh})?`)) return;
    await run(async () => {
      await api(`/rph/${item.id}`, { method: 'DELETE' }, token);
      setRecords((current) => current.filter((row) => row.id !== item.id));
      if (editing?.id === item.id) setEditing(null);
      if (selected?.id === item.id) setSelected(null);
      return true;
    }, 'Rekod RPH dipadam.');
  }

  const filteredRecords = records.filter((item) => {
    const query = search.trim().toLowerCase();
    const matchesSearch =
      !query ||
      item.tajuk.toLowerCase().includes(query) ||
      item.subjek.toLowerCase().includes(query) ||
      item.kelas.toLowerCase().includes(query);
    const matchesStatus = statusFilter === 'Semua' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const selesaiCount = records.filter((r) => r.status === 'Selesai').length;
  const drafCount = records.filter((r) => r.status === 'Draf').length;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Bar Navigasi Atas */}
      <nav className="no-print sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <BookOpenCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold leading-none text-slate-900">Mudah RPH</h1>
              <p className="text-xs text-slate-500">Nota &amp; Laporan RPH Guru</p>
            </div>
          </div>

          {token && (
            <div className="flex items-center gap-3">
              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 sm:inline-block">
                {teacherEmail}
              </span>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Log Keluar
              </button>
            </div>
          )}
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        {/* Notifikasi Status / Ralat */}
        {error && (
          <div
            role="alert"
            className="no-print mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
          >
            {error}
          </div>
        )}
        {(busy || message) && (
          <div
            role="status"
            className="no-print mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700"
          >
            {busy ? 'Sedang memproses...' : message}
          </div>
        )}

        {!token ? (
          <AuthForm onLogin={handleLogin} onSignup={handleSignup} busy={busy} />
        ) : (
          <div className="space-y-6">
            {/* Kad Statistik */}
            <section className="no-print grid gap-4 sm:grid-cols-3">
              <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Jumlah RPH</p>
                  <p className="text-2xl font-extrabold text-slate-900">{records.length}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Selesai</p>
                  <p className="text-2xl font-extrabold text-slate-900">{selesaiCount}</p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="rounded-xl bg-amber-50 p-3 text-amber-600">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-500">Draf</p>
                  <p className="text-2xl font-extrabold text-slate-900">{drafCount}</p>
                </div>
              </div>
            </section>

            {/* Susun Atur 2 Lajur: Borang Kiri, Senarai & Laporan Kanan */}
            <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-5">
                {editing ? (
                  <RphForm
                    key={editing.id}
                    initialData={editing}
                    onSubmit={handleUpdate}
                    onCancel={() => setEditing(null)}
                    busy={busy}
                  />
                ) : (
                  <RphForm onSubmit={handleCreate} busy={busy} />
                )}
              </div>

              <div className="space-y-5 lg:col-span-7">
                <RphDetail record={selected} onClose={() => setSelected(null)} />

                <section className="no-print rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="relative sm:col-span-2">
                      <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Cari tajuk, subjek atau kelas..."
                        className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
                      />
                    </div>
                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200"
                    >
                      <option value="Semua">Semua Status</option>
                      <option value="Draf">Draf</option>
                      <option value="Selesai">Selesai</option>
                    </select>
                  </div>
                </section>

                <RphList
                  records={filteredRecords}
                  loading={loadingList}
                  busy={busy}
                  onView={setSelected}
                  onEdit={(item) => {
                    setEditing(item);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onDelete={handleDelete}
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
