import { useMemo, useState } from 'react';
import { X, AlertCircle, HelpCircle } from 'lucide-react';
import type { Translations } from '../i18n';
import type { AppCategory, Language, NewAppInput } from '../types';

interface SubmitAppModalProps {
  t: Translations;
  lang: Language;
  defaultDeveloperName: string;
  onClose: () => void;
  onSubmit: (input: NewAppInput) => void;
}

const CATEGORIES: AppCategory[] = [
  'games',
  'tools',
  'productivity',
  'education',
  'lifestyle',
  'finance',
];

function extractPackageIdFromUrl(url: string): string {
  const trimmed = url.trim();
  const testingMatch = trimmed.match(/play\.google\.com\/apps\/testing\/([a-zA-Z0-9_.]+)/);
  if (testingMatch?.[1]) return testingMatch[1];
  const detailsMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_.]+)/);
  if (detailsMatch?.[1]) return detailsMatch[1];
  return '';
}

export function SubmitAppModal({
  t,
  lang,
  defaultDeveloperName,
  onClose,
  onSubmit,
}: SubmitAppModalProps) {
  const [name, setName] = useState('');
  const [playWebUrl, setPlayWebUrl] = useState('');
  const [manualPackageId, setManualPackageId] = useState('');
  const [googleGroupUrl, setGoogleGroupUrl] = useState('');
  const [category, setCategory] = useState<AppCategory>('games');
  const [note, setNote] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [error, setError] = useState('');

  const isTr = lang === 'tr';
  const detectedPackageId = useMemo(() => extractPackageIdFromUrl(playWebUrl), [playWebUrl]);
  const finalPackageId = detectedPackageId || manualPackageId.trim();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pkgValid = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(finalPackageId);

    if (
      !name.trim() ||
      !googleGroupUrl.trim().startsWith('http') ||
      !playWebUrl.trim().startsWith('http')
    ) {
      setError(
        isTr
          ? 'Uygulama adı, Google Group linki ve Play test linkini doldur.'
          : 'Please enter your app name, Google Group link, and Play opt-in link.'
      );
      return;
    }

    if (!pkgValid) {
      setError(
        isTr
          ? 'Play linkinden paket adı algılanamadı. Örnek: https://play.google.com/apps/testing/com.adiniz.uygulama'
          : 'Could not detect package ID from Play URL. Example: https://play.google.com/apps/testing/com.name.app'
      );
      return;
    }

    const description =
      note.trim() ||
      (isTr
        ? `${name.trim()} kapalı testine katılarak 14 gün destek olabilirsiniz.`
        : `Join the ${name.trim()} closed test for 14 days.`);

    onSubmit({
      name: name.trim(),
      packageId: finalPackageId,
      developerName: defaultDeveloperName,
      category,
      descriptionTr: description,
      descriptionEn: description,
      googleGroupUrl: googleGroupUrl.trim(),
      playWebUrl: playWebUrl.trim(),
      playAndroidUrl: `https://play.google.com/store/apps/details?id=${finalPackageId}`,
      accentColor: '#34d399',
    });
  };

  const inputClass =
    'w-full rounded-[10px] border border-white/[0.1] bg-[#0b0b0c] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-600 focus:border-white/30 focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-white/[0.1] bg-[#151517] shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
          <div>
            <h2 className="text-base font-semibold text-[#fafafa]">
              {isTr ? 'Uygulamanı Ekle' : 'Submit Your App'}
            </h2>
            <p className="mt-0.5 text-xs text-[#a4a4ab]">
              {isTr
                ? 'Sadece 4 bilgi yeterli — paket adı linkten otomatik alınır.'
                : 'Just 4 quick fields — package ID is auto-detected from your Play link.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-[#a4a4ab] hover:bg-white/[0.08] hover:text-white"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-5">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. App Name */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              1. {t.submitModal.appName}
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

          {/* 2. Google Group URL */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              2. {t.submitModal.googleGroupUrl}
            </label>
            <input
              type="url"
              required
              value={googleGroupUrl}
              onChange={(e) => {
                setGoogleGroupUrl(e.target.value);
                setError('');
              }}
              placeholder="https://groups.google.com/g/uygulaman-test"
              className={inputClass}
            />
          </div>

          {/* 3. Play Web Opt-in URL */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-zinc-300">
              3. {t.submitModal.playWebUrl}
            </label>
            <input
              type="url"
              required
              value={playWebUrl}
              onChange={(e) => {
                setPlayWebUrl(e.target.value);
                setError('');
              }}
              placeholder="https://play.google.com/apps/testing/com.adiniz.uygulama"
              className={inputClass}
            />
            {detectedPackageId ? (
              <p className="mt-1.5 font-mono text-[11px] text-emerald-400">
                ✓ {isTr ? 'Paket adı algılandı:' : 'Detected package:'} {detectedPackageId}
              </p>
            ) : playWebUrl.trim().length > 10 ? (
              <input
                type="text"
                value={manualPackageId}
                onChange={(e) => setManualPackageId(e.target.value)}
                placeholder={t.submitModal.packageIdPlaceholder}
                className={`${inputClass} mt-2 font-mono text-xs`}
              />
            ) : null}
          </div>

          {/* 4. Category + Short Note */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="sm:col-span-1">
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
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-zinc-300">
                4. {isTr ? 'Kısa Not (opsiyonel)' : 'Short Note (optional)'}
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  isTr ? 'Örn: Günlük kelime oyunu, koyu modu test eder misiniz?' : 'e.g. Daily word game, please test dark mode'
                }
                className={inputClass}
              />
            </div>
          </div>

          {/* Collapsible quick help */}
          <div>
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-[#a4a4ab] hover:text-white"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {isTr ? 'Bu iki linki nereden bulurum?' : 'Where do I get these two links?'}
            </button>
            {showHelp && (
              <ol className="mt-2 space-y-1.5 rounded-xl border border-white/[0.07] bg-[#0e0e10] p-3.5 text-xs text-[#a4a4ab]">
                <li>
                  <strong className="text-zinc-200">1.</strong>{' '}
                  {isTr
                    ? 'groups.google.com üzerinden grup aç ve "Web’deki herkes katılabilir" yap.'
                    : 'Create a group on groups.google.com and allow "Anyone on the web" to join.'}
                </li>
                <li>
                  <strong className="text-zinc-200">2.</strong>{' '}
                  {isTr
                    ? 'Play Console → Kapalı Test → Deneyiciler kısmında bu grubun e-postasını ekle.'
                    : 'In Play Console → Closed Testing → Testers, add that Google Group email.'}
                </li>
                <li>
                  <strong className="text-zinc-200">3.</strong>{' '}
                  {isTr
                    ? 'Aynı sayfanın altındaki Web test bağlantısını buraya yapıştır.'
                    : 'Copy the Web opt-in URL from the bottom of that page and paste it above.'}
                </li>
              </ol>
            )}
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-white/[0.08] pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-[10px] border border-white/[0.08] bg-transparent px-4 text-xs font-medium text-zinc-300 hover:bg-white/[0.06]"
            >
              {t.submitModal.cancel}
            </button>
            <button
              type="submit"
              className="h-10 rounded-[10px] bg-[#fafafa] px-5 text-xs font-medium text-[#0b0b0c] hover:bg-white"
            >
              {isTr ? 'Yayınla' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
