import { useMemo, useState } from 'react';
import { X, AlertCircle, HelpCircle, Copy, Check } from 'lucide-react';
import type { AppCategory, Language, NewAppInput } from '../types';

const OFFICIAL_GROUP_URL = 'https://groups.google.com/g/play12testerc';
const OFFICIAL_GROUP_EMAIL = 'play12testerc@googlegroups.com';

interface SubmitAppModalProps {
  lang: Language;
  defaultDeveloperName: string;
  listNowByDefault?: boolean;
  onClose: () => void;
  onSubmit: (input: NewAppInput) => Promise<void>;
}

const CATEGORIES: Array<{ id: AppCategory; tr: string; en: string }> = [
  { id: 'games', tr: 'Oyun', en: 'Games' },
  { id: 'tools', tr: 'Araçlar', en: 'Tools' },
  { id: 'productivity', tr: 'Üretkenlik', en: 'Productivity' },
  { id: 'education', tr: 'Eğitim', en: 'Education' },
  { id: 'lifestyle', tr: 'Yaşam', en: 'Lifestyle' },
  { id: 'finance', tr: 'Finans', en: 'Finance' },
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
  lang,
  defaultDeveloperName,
  listNowByDefault = true,
  onClose,
  onSubmit,
}: SubmitAppModalProps) {
  const [name, setName] = useState('');
  const [playWebUrl, setPlayWebUrl] = useState('');
  const [manualPackageId, setManualPackageId] = useState('');
  const [googleGroupUrl, setGoogleGroupUrl] = useState(OFFICIAL_GROUP_URL);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [iconUrl, setIconUrl] = useState('');
  const [category, setCategory] = useState<AppCategory>('games');
  const [instructions, setInstructions] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const isTr = lang === 'tr';
  const detectedPackageId = useMemo(() => extractPackageIdFromUrl(playWebUrl), [playWebUrl]);
  const finalPackageId = detectedPackageId || manualPackageId.trim();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const pkgValid = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(finalPackageId);

    if (!name.trim() || !playWebUrl.trim().startsWith('http')) {
      setError(
        isTr
          ? 'Uygulama adı ve Google Play test linkini doldur.'
          : 'Please enter your app name and Google Play test link.'
      );
      return;
    }

    if (!pkgValid) {
      setError(
        isTr
          ? 'Play linkinden paket adı algılanamadı. Örnek: https://play.google.com/apps/testing/com.adiniz.uygulama'
          : 'Could not detect package ID from Play URL.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const note =
        instructions.trim() ||
        (isTr
          ? 'Uygulamayı kurup 14 gün cihazında tutman yeterli.'
          : 'Install and keep the app for 14 days.');

      await onSubmit({
        name: name.trim(),
        packageId: finalPackageId,
        developerName: defaultDeveloperName,
        category,
        descriptionTr: note,
        descriptionEn: note,
        googleGroupUrl: googleGroupUrl.trim() || OFFICIAL_GROUP_URL,
        playWebUrl: playWebUrl.trim(),
        playAndroidUrl: `https://play.google.com/store/apps/details?id=${finalPackageId}`,
        accentColor: '#4f5bff',
        iconUrl: iconUrl.trim(),
        instructions: instructions.trim(),
        listNow: listNowByDefault,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-xl border border-white/[0.1] bg-[#12161d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#4f5bff] focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-white/[0.1] bg-[#181d24] shadow-2xl sm:rounded-3xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
          <div>
            <h2 className="text-base font-bold text-white">
              {isTr ? 'Kütüphaneye Uygulama Ekle' : 'Add App to Library'}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {isTr
                ? 'Bir kez kaydet; Ana Sayfa ve 16’lı Gruplarda tek tıkla kullan.'
                : 'Save once and reuse across Home & 16-dev Packs in one tap.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/[0.08] hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5 p-5">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              {isTr ? 'Uygulama Adı *' : 'App Name *'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder={isTr ? 'Örn: Böcük Rallisi' : 'e.g. Word Forge'}
              className={inputClass}
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              {isTr ? 'Google Play Test Linki *' : 'Google Play Opt-in URL *'}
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
              <p className="mt-1 font-mono text-[11px] text-emerald-400">
                ✓ {detectedPackageId}
              </p>
            ) : playWebUrl.trim().length > 10 ? (
              <input
                type="text"
                value={manualPackageId}
                onChange={(e) => setManualPackageId(e.target.value)}
                placeholder="com.adiniz.uygulama"
                className={`${inputClass} mt-2 font-mono text-xs`}
              />
            ) : null}
          </div>

          {/* Official Shared Google Group Box */}
          <div className="rounded-xl border border-emerald-400/20 bg-emerald-500/[0.07] p-3.5">
            <p className="text-xs font-bold text-emerald-300">
              {isTr ? 'Ortak Play12 Google Grubu (Hazır)' : 'Official Play12 Google Group (Ready)'}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
              {isTr
                ? 'Yeni grup kurmana gerek yok! Play Console → Kapalı Test → Deneyiciler kısmına aşağıdaki e-postayı eklemen yeterli:'
                : 'No need to create a new group! Just paste this email into Play Console → Closed Testing → Testers:'}
            </p>
            <div className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#12161d] px-3 py-2">
              <code className="truncate font-mono text-xs text-white">{OFFICIAL_GROUP_EMAIL}</code>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(OFFICIAL_GROUP_EMAIL);
                  setCopiedEmail(true);
                  window.setTimeout(() => setCopiedEmail(false), 2000);
                }}
                className="inline-flex shrink-0 items-center gap-1 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-white/20"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3 w-3 text-emerald-400" />
                    {isTr ? 'Kopyalandı' : 'Copied'}
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" />
                    {isTr ? 'Kopyala' : 'Copy'}
                  </>
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              {isTr ? 'Google Group Linki' : 'Google Group URL'}
            </label>
            <input
              type="url"
              value={googleGroupUrl}
              onChange={(e) => setGoogleGroupUrl(e.target.value)}
              placeholder={OFFICIAL_GROUP_URL}
              className={inputClass}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                {isTr ? 'Kategori' : 'Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AppCategory)}
                className={inputClass}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id} className="bg-[#181d24]">
                    {isTr ? c.tr : c.en}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-300">
                {isTr ? 'İkon URL (opsiyonel)' : 'Icon URL (optional)'}
              </label>
              <input
                type="url"
                value={iconUrl}
                onChange={(e) => setIconUrl(e.target.value)}
                placeholder="https://..."
                className={inputClass}
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-300">
              {isTr ? 'Test Talimatları (opsiyonel)' : 'Test Instructions (optional)'}
            </label>
            <input
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder={
                isTr
                  ? 'Örn: Açıp 1 bölüm oynamanız yeterli'
                  : 'e.g. Open and play 1 quick level'
              }
              className={inputClass}
            />
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowHelp((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {isTr ? 'Play test linkini nereden bulurum?' : 'Where do I find my Play test URL?'}
            </button>
            {showHelp && (
              <p className="mt-2 rounded-xl border border-white/[0.07] bg-[#12161d] p-3 text-xs leading-relaxed text-slate-300">
                {isTr
                  ? 'Play Console → Kapalı Test → Deneyiciler sekmesinde Google Grubunu ekle; hemen altındaki "Deneyiciler nasıl katılır?" bölümündeki Web bağlantısını buraya yapıştır.'
                  : 'In Play Console → Closed Testing → Testers, attach your Google Group and copy the Web opt-in URL at the bottom of the page.'}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 flex h-12 w-full items-center justify-center rounded-2xl bg-[#4f5bff] text-sm font-bold text-white transition-colors hover:bg-[#5f6aff] disabled:opacity-60"
          >
            {submitting
              ? isTr
                ? 'Kaydediliyor...'
                : 'Saving...'
              : isTr
                ? 'Kaydet'
                : 'Save App'}
          </button>
        </form>
      </div>
    </div>
  );
}
