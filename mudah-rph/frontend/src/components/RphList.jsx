import { Calendar, Clock, Eye, Pencil, Trash2, BookOpen } from 'lucide-react';

export default function RphList({ records, loading, busy, onView, onEdit, onDelete }) {
  if (loading) {
    return (
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p role="status" className="text-sm font-medium text-slate-500">
          Memuatkan senarai RPH...
        </p>
      </section>
    );
  }

  return (
    <section className="no-print space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">
          Senarai Rekod RPH <span className="text-slate-400">({records.length})</span>
        </h2>
      </div>

      {!records.length ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <BookOpen className="mx-auto mb-2 h-8 w-8 text-slate-300" />
          <p className="text-sm font-semibold text-slate-700">Tiada rekod RPH ditemui</p>
          <p className="mt-1 text-xs text-slate-500">
            Isi borang di sebelah kiri untuk menulis nota RPH pertama anda.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md sm:p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-200">
                      {item.subjek}
                    </span>
                    <span className="text-xs font-medium text-slate-500">
                      Kelas {item.kelas}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">{item.tajuk}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {item.tarikh}
                    </span>
                    {item.masa && (
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {item.masa}
                      </span>
                    )}
                  </div>
                </div>

                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ${
                    item.status === 'Selesai'
                      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                      : 'bg-amber-50 text-amber-700 ring-amber-200'
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onView(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Lihat &amp; Cetak
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onEdit(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onDelete(item)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Padam
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
