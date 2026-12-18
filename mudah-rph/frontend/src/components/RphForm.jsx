import { useState } from 'react';
import { FilePlus2, Save, X } from 'lucide-react';

const SUBJEK_PILIHAN = [
  'Bahasa Melayu',
  'Bahasa Inggeris',
  'Matematik',
  'Sains',
  'Sejarah',
  'Pendidikan Islam',
  'Pendidikan Moral',
  'Reka Bentuk & Teknologi',
  'Lain-lain',
];

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

const inputClass =
  'w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-200';

export default function RphForm({ initialData, onSubmit, onCancel, busy }) {
  const [tarikh, setTarikh] = useState(initialData ? initialData.tarikh : todayIso());
  const [masa, setMasa] = useState(initialData ? initialData.masa : '08:00 - 09:00');
  const [subjek, setSubjek] = useState(initialData ? initialData.subjek : 'Bahasa Melayu');
  const [kelas, setKelas] = useState(initialData ? initialData.kelas : '');
  const [tajuk, setTajuk] = useState(initialData ? initialData.tajuk : '');
  const [objektif, setObjektif] = useState(initialData ? initialData.objektif : '');
  const [aktiviti, setAktiviti] = useState(initialData ? initialData.aktiviti : '');
  const [refleksi, setRefleksi] = useState(initialData ? initialData.refleksi : '');
  const [status, setStatus] = useState(initialData ? initialData.status : 'Draf');

  const isEditing = Boolean(initialData);

  async function handleSubmit(event) {
    event.preventDefault();
    const saved = await onSubmit({
      tarikh,
      masa: masa.trim(),
      subjek,
      kelas: kelas.trim(),
      tajuk: tajuk.trim(),
      objektif: objektif.trim(),
      aktiviti: aktiviti.trim(),
      refleksi: refleksi.trim(),
      status,
    });
    if (saved && !isEditing) {
      setTajuk('');
      setObjektif('');
      setAktiviti('');
      setRefleksi('');
      setStatus('Draf');
    }
  }

  return (
    <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <FilePlus2 className="h-5 w-5 text-indigo-600" />
          {isEditing ? `Edit RPH #${initialData.id}` : 'Tulis RPH Baru'}
        </h2>
        {isEditing && (
          <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
            Mod Edit
          </span>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Tarikh</label>
            <input
              type="date"
              required
              value={tarikh}
              onChange={(e) => setTarikh(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Masa</label>
            <input
              value={masa}
              onChange={(e) => setMasa(e.target.value)}
              placeholder="08:00 - 09:00"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">Subjek</label>
            <select
              value={subjek}
              onChange={(e) => setSubjek(e.target.value)}
              className={inputClass}
            >
              {SUBJEK_PILIHAN.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={inputClass}
            >
              <option value="Draf">Draf</option>
              <option value="Selesai">Selesai</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Kelas</label>
            <input
              required
              maxLength={60}
              value={kelas}
              onChange={(e) => setKelas(e.target.value)}
              placeholder="4 Bestari"
              className={inputClass}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Tajuk / Topik
            </label>
            <input
              required
              maxLength={160}
              value={tajuk}
              onChange={(e) => setTajuk(e.target.value)}
              placeholder="Kata Nama Am & Khas"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Objektif Pembelajaran
          </label>
          <textarea
            required
            rows={2}
            value={objektif}
            onChange={(e) => setObjektif(e.target.value)}
            placeholder="Pada akhir PdP, murid dapat..."
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Aktiviti PdP</label>
          <textarea
            required
            rows={3}
            value={aktiviti}
            onChange={(e) => setAktiviti(e.target.value)}
            placeholder={'1. Set induksi...\n2. Aktiviti kumpulan...\n3. Penutup...'}
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">
            Refleksi (Pilihan)
          </label>
          <textarea
            rows={2}
            value={refleksi}
            onChange={(e) => setRefleksi(e.target.value)}
            placeholder="25/30 murid mencapai objektif..."
            className={inputClass}
          />
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <button
            type="submit"
            disabled={
              busy || !kelas.trim() || !tajuk.trim() || !objektif.trim() || !aktiviti.trim()
            }
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save className="h-4 w-4" />
            {isEditing ? 'Simpan Perubahan' : 'Simpan RPH'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={onCancel}
              disabled={busy}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              <X className="h-4 w-4" />
              Batal
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
