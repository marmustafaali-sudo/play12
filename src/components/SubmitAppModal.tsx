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

const ACCENT_COLORS = ['#34d399', '#818cf8', '#38bdf8', '#fbbf24', '#f472b6', '#c084fc', '#2dd4bf'];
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

  const inputClass =
    'w-full rounded-xl border border-white/[0.1] bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-emerald-400/60 focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#151517] shadow-[0_24px_80px_rgba(0,0,0,0.85)]">
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-white/[0.08] bg-[#151517]/95 px-6 py-4 backdrop-blur-md">
          <div>
            <h2 className="text-lg font-semibold tracking-tight text-white">
              {t.submitModal.title}
            </h2>
            <p className="mt-0.5 text-xs text-[#a4a4ab]">{t.submitModal.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#a4a4ab] transition-colors hover:bg-white/[0.08] hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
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
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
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
                className={`${inputClass} font-mono`}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.submitModal.developerName}
              </label>
              <input
                type="text"
                value={developerName}
                onChange={(e) => setDeveloperName(e.target.value)}
                placeholder={t.submitModal.developerNamePlaceholder}
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.submitModal.category}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AppCategory)}
                className={inputClass}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat} className="bg-[#151517]">
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.submitModal.descriptionTr}
              </label>
              <textarea
                rows={2}
                value={descriptionTr}
                onChange={(e) => setDescriptionTr(e.target.value)}
                placeholder={t.submitModal.descriptionTrPlaceholder}
                className={inputClass}
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.submitModal.descriptionEn}
              </label>
              <textarea
                rows={2}
                value={descriptionEn}
                onChange={(e) => setDescriptionEn(e.target.value)}
                placeholder={t.submitModal.descriptionEnPlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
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
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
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
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                {t.submitModal.playAndroidUrl}
              </label>
              <input
                type="url"
                value={playAndroidUrl}
                onChange={(e) => setPlayAndroidUrl(e.target.value)}
                placeholder={t.submitModal.playAndroidPlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              {t.submitModal.accentColor}
            </label>
            <div className="flex items-center gap-2.5">
              {ACCENT_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setAccentColor(color)}
                  className={`h-7 w-7 rounded-full transition-transform ${
                    accentColor === color
                      ? 'scale-110 ring-2 ring-white ring-offset-2 ring-offset-[#151517]'
                      : ''
                  }`}
                  style={{ backgroundColor: color }}
                  aria-label={color}
                />
              ))}
            </div>
          </div>

          {/* Play Console Checklist */}
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.06] p-4">
            <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-300">
              <CheckSquare className="h-4 w-4 text-emerald-400" />
              {t.submitModal.checklistTitle}
            </div>
            <div className="space-y-2">
              {t.submitModal.checklistItems.map((item, idx) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-start gap-2.5 text-xs text-zinc-300"
                >
                  <input
                    type="checkbox"
                    checked={checkedItems[idx]}
                    onChange={() => handleToggleCheck(idx)}
                    className="mt-0.5 h-3.5 w-3.5 rounded border-emerald-400/40 bg-[#0b0b0c] text-emerald-400 focus:ring-emerald-400"
                  />
                  <span>{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/[0.1] bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-300 hover:bg-white/[0.09] hover:text-white"
            >
              {t.submitModal.cancel}
            </button>
            <button
              type="submit"
              className="rounded-xl bg-white px-5 py-2.5 text-xs font-semibold text-[#0b0b0c] transition-all hover:bg-emerald-300"
            >
              {t.submitModal.submit}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
