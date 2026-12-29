import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Eye,
  Pencil,
  Trash2,
} from 'lucide-react';
import { TEXT, statusLabel, subjectLabel } from '../lib/i18n';

export default function RphList({ records, loading, busy, lang, onView, onEdit, onDelete }) {
  const t = TEXT[lang];

  if (loading) {
    return (
      <section className="no-print rounded-3xl border border-stone-200 bg-white p-10 text-center shadow-xs">
        <p role="status" className="text-sm font-medium text-stone-500">
          {t.loadingList}
        </p>
      </section>
    );
  }

  return (
    <section className="no-print space-y-3.5">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-base font-extrabold text-stone-900">
          {t.listTitle}{' '}
          <span className="ml-1 rounded-full bg-stone-200/80 px-2 py-0.5 text-xs font-bold text-stone-700">
            {records.length}
          </span>
        </h2>
      </div>

      {!records.length ? (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-white p-10 text-center">
          <BookOpen className="mx-auto mb-3 h-9 w-9 text-stone-300" />
          <p className="text-sm font-bold text-stone-800">{t.emptyTitle}</p>
          <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-stone-500">
            {t.emptyDesc}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {records.map((item) => {
            const isDone = item.status === 'Selesai';
            return (
              <article
                key={item.id}
                className={`rounded-2xl border border-stone-200/90 border-l-4 bg-white p-4 shadow-xs transition hover:border-emerald-200 hover:shadow-md sm:p-5 ${
                  isDone ? 'border-l-emerald-600' : 'border-l-amber-400'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200/80">
                        {subjectLabel(item.subjek, lang)}
                      </span>
                      <span className="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-semibold text-stone-600">
                        {t.classPrefix} {item.kelas}
                      </span>
                    </div>

                    <h3 className="text-base font-extrabold text-stone-900">{item.tajuk}</h3>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-stone-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-stone-400" />
                        {item.tarikh}
                      </span>
                      {item.masa && (
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-stone-400" />
                          {item.masa}
                        </span>
                      )}
                    </div>

                    <p className="line-clamp-2 pt-0.5 text-xs leading-relaxed text-stone-600">
                      {item.objektif}
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${
                      isDone
                        ? 'bg-emerald-50 text-emerald-800 ring-emerald-200'
                        : 'bg-amber-50 text-amber-800 ring-amber-200'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    {statusLabel(item.status, lang)}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-stone-100 pt-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onView(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-900 disabled:opacity-50"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    {t.viewPrintBtn}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onEdit(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50 disabled:opacity-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    {t.editBtn}
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onDelete(item)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 disabled:opacity-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {t.deleteBtn}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
