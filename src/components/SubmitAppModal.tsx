import { useState } from 'react';
import { CheckSquare, X, AlertCircle } from 'lucide-react';
import type { Translations } from '../i18n';
import type { AppCategory, NewAppInput } from '../types';

interface SubmitAppModalProps {
  t: Translations;
  defaultDeveloperName: string;
  onClose: () => void;
  onSubmit: (input: NewAppInput) => void;
}

const ACCENT_COLORS = ['#10b981', '#6366f1', '#0ea5e9', '#f59e0b', '#ec4899', '#8b5cf6', '#14b8a6'];
const CATEGORIES: AppCategory[] = ['games', 'tools', 'productivity', 'education', 'lifestyle', 'finance'];

export function SubmitAppModal({
  t,
  defaultDeveloperName,
  onClose,
  onSubmit,
}: SubmitAppModalProps) {
  const [name, setName] = useState('');
  const [packageId, setPackageId] = useState('');
  const [developerName, setDeveloperName] = useState(defaultDeveloperName);
  const [category, setCategory] = useState<AppCategory>('games');
  const [descriptionTr, setDescriptionTr] = useState('');
  const [descriptionEn, setDescriptionEn] = useState('');
  const [googleGroupUrl, setGoogleGroupUrl] = useState('');
  const [playWebUrl, setPlayWebUrl] = useState('');
  const [playAndroidUrl, setPlayAndroidUrl] = useState('');
  const [accentColor, setAccentColor] = useState(ACCENT_COLORS[0]);
  const [checkedItems, setCheckedItems] = useState<boolean[]>([false, false, false]);
  const [error, setError] = useState('');

  const handleToggleCheck = (idx: number) => {
    setCheckedItems((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkgValid = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(packageId.trim());
    if (
      !name.trim() ||
      !pkgValid ||
      !googleGroupUrl.trim().startsWith('http') ||
      !playWebUrl.trim().startsWith('http')
    ) {
      setError(t.submitModal.validationError);
      return;
    }

    onSubmit({
      name: name.trim(),
      packageId: packageId.trim(),
      developerName: developerName.trim() || defaultDeveloperName,
      category,
      descriptionTr: descriptionTr.trim() || descriptionEn.trim() || name.trim(),
      descriptionEn: descriptionEn.trim() || descriptionTr.trim() || name.trim(),
      googleGroupUrl: googleGroupUrl.trim(),
      playWebUrl: playWebUrl.trim(),
      playAndroidUrl: playAndroidUrl.trim() || playWebUrl.trim(),
      accentColor,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-slate-200 bg-white px-6 py-4">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">{t.submitModal.title}</h2>
            <p className="mt-0.5 text-xs text-slate-500">{t.submitModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.appName} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError('');
                }}
                placeholder={t.submitModal.appNamePlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.packageId} *
              </label>
              <input
                type="text"
                required
                value={packageId}
                onChange={(e) => {
                  setPackageId(e.target.value);
                  setError('');
                }}
                placeholder={t.submitModal.packageIdPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 font-mono text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.developerName}
              </label>
              <input
                type="text"
                value={developerName}
                onChange={(e) => setDeveloperName(e.target.value)}
                placeholder={t.submitModal.developerNamePlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.category}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AppCategory)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.descriptionTr}
              </label>
              <textarea
                rows={2}
                value={descriptionTr}
                onChange={(e) => setDescriptionTr(e.target.value)}
                placeholder={t.submitModal.descriptionTrPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.descriptionEn}
              </label>
              <textarea
                rows={2}
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                placeholder={t.submitModal.descriptionEnPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.googleGroupUrl} *
              </label>
              <input
                type="url"
                required
                value={googleGroupUrl}
                onChange={(e) => {
                  setGoogleGroupUrl(e.target.value);
                  setError('');
                }}
                placeholder={t.submitModal.googleGroupPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.playWebUrl} *
              </label>
              <input
                type="url"
                required
                value={playWebUrl}
                onChange={(e) => {
                  setPlayWebUrl(e.target.value);
                  setError('');
                }}
                placeholder={t.submitModal.playWebPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-slate-700">
                {t.submitModal.playAndroidUrl}
              </label>
              <input
                type="url"
                value={playAndroidUrl}
                onChange={(e) => setPlayAndroidUrl(e.target.value)}
                placeholder={t.submitModal.playAndroidPlaceholder}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold text-slate-700">
              {t.submitModal.accentColor}
            </label>
            <div className="flex items-center gap-2">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setAccentColor(color)}
                  className={`h-7 w-7 rounded-full transition-transform ${
                    accentColor === color ? 'scale-110 ring-2 ring-slate-900 ring-offset-2' : ''
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={color}
                />
              ))}
            </div>
          </div>

          {/* Play Console Checklist */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-emerald-900">
              <CheckSquare className="h-4 w-4 text-emerald-600" />
              {t.submitModal.checklistTitle}
            </div>
            <div className="space-y-2">
              {t.submitModal.checklistItems.map((item, idx) => (
                <label key={item} className="flex cursor-pointer items-start gap-2.5 text-xs text-emerald-950/90">
                  <input
                    type="checkbox"
                    checked={checkedItems[idx]}
                    onChange={() => handleToggleCheck(idx)}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-emerald-400 text-emerald-600 focus:ring-emerald-500"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              {t.submitModal.cancel}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-all hover:bg-emerald-700"
            >
              {t.submitModal.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
