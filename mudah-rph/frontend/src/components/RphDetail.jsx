import { useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';

export default function RphDetail({ record, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!record) return null;

  function formatPlainText() {
    return [
      `RANCANGAN PENGAJARAN HARIAN (RPH)`,
      `Tarikh: ${record.tarikh} ${record.masa ? `(${record.masa})` : ''}`,
      `Subjek: ${record.subjek}`,
      `Kelas: ${record.kelas}`,
      `Status: ${record.status}`,
      `Tajuk: ${record.tajuk}`,
      ``,
      `Objektif Pembelajaran:`,
      record.objektif,
      ``,
      `Aktiviti PdP:`,
      record.aktiviti,
      ``,
      `Refleksi:`,
      record.refleksi || '-',
    ].join('\n');
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(formatPlainText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section className="print-card rounded-2xl border border-indigo-200 bg-white p-6 shadow-md">
      <div className="no-print mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Paparan Laporan RPH
        </span>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Disalin!' : 'Salin Teks'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-indigo-700"
          >
            <Printer className="h-3.5 w-3.5" />
            Cetak / PDF
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
          >
            <X className="h-3.5 w-3.5" />
            Tutup
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-extrabold text-slate-900">{record.tajuk}</h3>
          <p className="mt-1 text-sm text-slate-600">
            <strong>{record.subjek}</strong> · Kelas {record.kelas} · {record.tarikh}{' '}
            {record.masa ? `(${record.masa})` : ''} · Status: <strong>{record.status}</strong>
          </p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Objektif Pembelajaran
          </h4>
          <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-800">{record.objektif}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Aktiviti PdP
          </h4>
          <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-800">{record.aktiviti}</p>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200/80">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Refleksi</h4>
          <p className="mt-1.5 whitespace-pre-wrap text-sm text-slate-800">
            {record.refleksi || '-'}
          </p>
        </div>
      </div>
    </section>
  );
}
