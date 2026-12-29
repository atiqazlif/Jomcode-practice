import { useState } from 'react';
import { Check, CheckCircle2, Clock, Copy, Printer, X } from 'lucide-react';
import { TEXT, statusLabel, subjectLabel } from '../lib/i18n';

export default function RphDetail({ record, onClose, lang }) {
  const [copied, setCopied] = useState(false);
  const t = TEXT[lang];

  if (!record) return null;

  const isDone = record.status === 'Selesai';
  const translatedSubject = subjectLabel(record.subjek, lang);
  const translatedStatus = statusLabel(record.status, lang);

  function formatPlainText() {
    return [
      t.sheetHeader,
      `${t.metaDate}: ${record.tarikh}${record.masa ? ` (${record.masa})` : ''}`,
      `${t.metaSubject}: ${translatedSubject}`,
      `${t.metaClass}: ${record.kelas}`,
      `${t.metaStatus}: ${translatedStatus}`,
      `${t.metaTopic}: ${record.tajuk}`,
      '',
      `${t.secObjective}:`,
      record.objektif,
      '',
      `${t.secActivity}:`,
      record.aktiviti,
      '',
      `${t.secReflection}:`,
      record.refleksi || '-',
    ].join('\n');
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(formatPlainText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="print-card rounded-3xl border border-emerald-200 bg-white p-6 shadow-md sm:p-7">
      <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
          {t.sheetBadge}
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:bg-stone-50"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copied ? t.copiedBtn : t.copyBtn}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
            <Printer className="h-3.5 w-3.5" />
            {t.printBtn}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-600 transition hover:bg-stone-50"
          >
            <X className="h-3.5 w-3.5" />
            {t.closeBtn}
          </button>
        </div>
      </div>

      <div className="space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-stone-200 pb-4">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-stone-400">
              {t.sheetHeader}
            </p>
            <h3 className="mt-1 text-xl font-extrabold text-stone-900">{record.tajuk}</h3>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
              isDone
                ? 'bg-emerald-50 text-emerald-800 ring-emerald-200'
                : 'bg-amber-50 text-amber-800 ring-amber-200'
            }`}
          >
            {isDone ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Clock className="h-3.5 w-3.5" />}
            {translatedStatus}
          </span>
        </div>

        <dl className="grid grid-cols-2 gap-3 rounded-2xl bg-stone-50 p-4 ring-1 ring-stone-200/80 sm:grid-cols-4">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              {t.metaDate}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-stone-900">{record.tarikh}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              {t.metaTime}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-stone-900">{record.masa || '-'}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              {t.metaSubject}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-stone-900">{translatedSubject}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
              {t.metaClass}
            </dt>
            <dd className="mt-0.5 text-sm font-bold text-stone-900">{record.kelas}</dd>
          </div>
        </dl>

        <div className="space-y-3.5">
          <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              01 · {t.secObjective}
            </h4>
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-stone-800">
              {record.objektif}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              02 · {t.secActivity}
            </h4>
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-stone-800">
              {record.aktiviti}
            </p>
          </div>

          <div className="rounded-2xl border border-stone-200/80 bg-stone-50/70 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              03 · {t.secReflection}
            </h4>
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-stone-800">
              {record.refleksi || '-'}
            </p>
          </div>
        </div>

        {/* Ruangan tandatangan rasmi — hanya muncul semasa Cetak / Simpan PDF */}
        <div className="print-only mt-10 grid-cols-2 gap-10 border-t border-stone-200 pt-8 text-xs text-stone-700">
          <div>
            <p>{t.preparedBy}</p>
            <div className="mt-12 border-b border-stone-400" />
            <p className="mt-1.5 font-semibold">{t.signatureRoleTeacher}</p>
          </div>
          <div>
            <p>{t.verifiedBy}</p>
            <div className="mt-12 border-b border-stone-400" />
            <p className="mt-1.5 font-semibold">{t.signatureRoleAdmin}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
