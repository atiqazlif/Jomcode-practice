import { useState } from 'react';
import { CheckCircle2, Clock, FilePlus2, Save, Sparkles, X } from 'lucide-react';
import { SAMPLE_RPH, SUBJECTS, TEXT, statusLabel } from '../lib/i18n';

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

const inputClass =
  'w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-base text-stone-900 transition focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-200 sm:text-sm';

export default function RphForm({ initialData, onSubmit, onCancel, busy, lang }) {
  const t = TEXT[lang];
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
  const hasCustomSubject = subjek && !SUBJECTS.some((item) => item.value === subjek);

  function handleFillSample() {
    const sample = SAMPLE_RPH[lang];
    setTarikh(todayIso());
    setMasa(sample.masa);
    setSubjek(sample.subjek);
    setKelas(sample.kelas);
    setTajuk(sample.tajuk);
    setObjektif(sample.objektif);
    setAktiviti(sample.aktiviti);
    setRefleksi(sample.refleksi);
    setStatus(sample.status);
  }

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
    <section className="no-print overflow-hidden rounded-3xl border border-stone-200/90 bg-white shadow-sm">
      <div
        className={`h-1.5 w-full ${
          isEditing ? 'bg-amber-400' : 'bg-gradient-to-r from-emerald-700 via-teal-600 to-emerald-500'
        }`}
      />
      <div className="p-5 sm:p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h2 id="rph-form-heading" className="flex items-center gap-2 text-lg font-extrabold text-stone-900">
            <FilePlus2 className={`h-5 w-5 ${isEditing ? 'text-amber-600' : 'text-emerald-700'}`} />
            {isEditing ? `${t.editTitle} #${initialData.id}` : t.createTitle}
          </h2>

          {isEditing ? (
            <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800 ring-1 ring-amber-200">
              {t.editBadge}
            </span>
          ) : (
            <button
              type="button"
              onClick={handleFillSample}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 disabled:opacity-50"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.fillSample}
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} aria-labelledby="rph-form-heading" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="rph-tarikh" className="mb-1 block text-xs font-semibold text-stone-700">
                {t.dateLabel} *
              </label>
              <input
                id="rph-tarikh"
                name="tarikh"
                type="date"
                required
                value={tarikh}
                onChange={(e) => setTarikh(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="rph-masa" className="mb-1 block text-xs font-semibold text-stone-700">
                {t.timeLabel}
              </label>
              <input
                id="rph-masa"
                name="masa"
                type="text"
                value={masa}
                onChange={(e) => setMasa(e.target.value)}
                placeholder={t.timePlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="rph-subjek" className="mb-1 block text-xs font-semibold text-stone-700">
              {t.subjectLabel} *
            </label>
            <select
              id="rph-subjek"
              name="subjek"
              value={subjek}
              onChange={(e) => setSubjek(e.target.value)}
              className={inputClass}
            >
              {hasCustomSubject && <option value={subjek}>{subjek}</option>}
              {SUBJECTS.map((item) => (
                <option key={item.value} value={item.value}>
                  {item[lang]}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="mb-1.5 block text-xs font-semibold text-stone-700">
              {t.statusLegend}
            </legend>
            <div className="grid grid-cols-2 gap-2.5">
              <label
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  status === 'Draf'
                    ? 'border-amber-400 bg-amber-50 text-amber-900 ring-2 ring-amber-200/70'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value="Draf"
                  checked={status === 'Draf'}
                  onChange={(e) => setStatus(e.target.value)}
                  className="sr-only"
                />
                <Clock className="h-3.5 w-3.5 text-amber-600" />
                {statusLabel('Draf', lang)}
              </label>

              <label
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                  status === 'Selesai'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-200/70'
                    : 'border-stone-200 bg-stone-50 text-stone-600 hover:bg-stone-100'
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value="Selesai"
                  checked={status === 'Selesai'}
                  onChange={(e) => setStatus(e.target.value)}
                  className="sr-only"
                />
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                {statusLabel('Selesai', lang)}
              </label>
            </div>
          </fieldset>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="rph-kelas" className="mb-1 block text-xs font-semibold text-stone-700">
                {t.classLabel} *
              </label>
              <input
                id="rph-kelas"
                name="kelas"
                required
                maxLength={60}
                value={kelas}
                onChange={(e) => setKelas(e.target.value)}
                placeholder={t.classPlaceholder}
                className={inputClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="rph-tajuk" className="mb-1 block text-xs font-semibold text-stone-700">
                {t.topicLabel} *
              </label>
              <input
                id="rph-tajuk"
                name="tajuk"
                required
                maxLength={160}
                value={tajuk}
                onChange={(e) => setTajuk(e.target.value)}
                placeholder={t.topicPlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label htmlFor="rph-objektif" className="mb-1 block text-xs font-semibold text-stone-700">
              {t.objectiveLabel} *
            </label>
            <textarea
              id="rph-objektif"
              name="objektif"
              required
              rows={3}
              value={objektif}
              onChange={(e) => setObjektif(e.target.value)}
              placeholder={t.objectivePlaceholder}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="rph-aktiviti" className="mb-1 block text-xs font-semibold text-stone-700">
              {t.activityLabel} *
            </label>
            <textarea
              id="rph-aktiviti"
              name="aktiviti"
              required
              rows={4}
              value={aktiviti}
              onChange={(e) => setAktiviti(e.target.value)}
              placeholder={t.activityPlaceholder}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="rph-refleksi" className="mb-1 block text-xs font-semibold text-stone-700">
              {t.reflectionLabel}{' '}
              <span className="font-normal text-stone-400">({t.reflectionOptional})</span>
            </label>
            <textarea
              id="rph-refleksi"
              name="refleksi"
              rows={2}
              value={refleksi}
              onChange={(e) => setRefleksi(e.target.value)}
              placeholder={t.reflectionPlaceholder}
              className={inputClass}
            />
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Save className="h-4 w-4" />
              {isEditing ? t.saveEditBtn : t.saveNewBtn}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={onCancel}
                disabled={busy}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50"
              >
                <X className="h-4 w-4" />
                {t.cancelBtn}
              </button>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
