import { useMemo, useRef, useState } from 'react';
import { ArrowLeft, AlertCircle, Trash2, Upload, Copy, Check } from 'lucide-react';
import type { AppCategory, Language, NewAppInput, TestApp } from '../types';
import { AppIcon } from './AppIcon';

const OFFICIAL_GROUP_URL = 'https://groups.google.com/g/play12testerc';

interface SubmitAppModalProps {
  lang: Language;
  defaultDeveloperName: string;
  listNowByDefault?: boolean;
  editingApp?: TestApp | null;
  onClose: () => void;
  onSubmit: (input: NewAppInput) => Promise<void>;
  onUpdate?: (
    appId: string,
    input: {
      name: string;
      developerName: string;
      packageId: string;
      playWebUrl: string;
      iconUrl: string;
      instructions: string;
      category: string;
    }
  ) => Promise<void>;
  onDelete?: (appId: string) => Promise<void>;
}

function extractPackageIdFromUrl(url: string): string {
  const trimmed = url.trim();
  const testingMatch = trimmed.match(/play\.google\.com\/apps\/testing\/([a-zA-Z0-9_.]+)/);
  if (testingMatch?.[1]) return testingMatch[1];
  const detailsMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_.]+)/);
  if (detailsMatch?.[1]) return detailsMatch[1];
  return '';
}

async function compressIconToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('READ_FAILED'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('IMAGE_INVALID'));
      img.onload = () => {
        const size = 128;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('CANVAS_UNAVAILABLE'));
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        const webp = canvas.toDataURL('image/webp', 0.85);
        if (webp.startsWith('data:image/webp')) {
          resolve(webp);
        } else {
          resolve(canvas.toDataURL('image/png'));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export function SubmitAppModal({
  lang,
  defaultDeveloperName,
  listNowByDefault = true,
  editingApp = null,
  onClose,
  onSubmit,
  onUpdate,
  onDelete,
}: SubmitAppModalProps) {
  const [name, setName] = useState(editingApp?.name ?? '');
  const [developerName, setDeveloperName] = useState(
    editingApp?.developerName ?? defaultDeveloperName
  );
  const [playWebUrl, setPlayWebUrl] = useState(editingApp?.playWebUrl ?? '');
  const [manualPackageId, setManualPackageId] = useState(editingApp?.packageId ?? '');
  const [iconUrl, setIconUrl] = useState(editingApp?.iconUrl ?? '');
  const [includeInstructions, setIncludeInstructions] = useState(
    Boolean(editingApp?.instructions)
  );
  const [instructions, setInstructions] = useState(editingApp?.instructions ?? '');
  const [copiedLink, setCopiedLink] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const isTr = lang === 'tr';
  const isEditing = Boolean(editingApp);

  const detectedPackageId = useMemo(() => extractPackageIdFromUrl(playWebUrl), [playWebUrl]);
  const finalPackageId = detectedPackageId || manualPackageId.trim();

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressIconToDataUrl(file);
      setIconUrl(dataUrl);
    } catch {
      setError(isTr ? 'Görsel yüklenemedi, başka bir dosya dene.' : 'Could not read image file.');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const pkgValid = /^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z0-9_]+)+$/.test(finalPackageId);

    if (!name.trim() || !developerName.trim() || !playWebUrl.trim().startsWith('http')) {
      setError(
        isTr
          ? 'Uygulama adı, geliştirici adı ve Play Store linkini eksiksiz doldur.'
          : 'Please fill in app name, developer name, and Play Store link.'
      );
      return;
    }

    if (!pkgValid) {
      setError(
        isTr
          ? 'Linkten paket adı algılanamadı. Örnek: https://play.google.com/store/apps/details?id=com.adiniz.uygulama'
          : 'Could not detect package ID from link.'
      );
      return;
    }

    const cleanInstructions = includeInstructions ? instructions.trim() : '';

    setSubmitting(true);
    try {
      if (isEditing && editingApp && onUpdate) {
        await onUpdate(editingApp.id, {
          name: name.trim(),
          developerName: developerName.trim(),
          packageId: finalPackageId,
          playWebUrl: playWebUrl.trim(),
          iconUrl,
          instructions: cleanInstructions,
          category: editingApp.category,
        });
      } else {
        const note =
          cleanInstructions ||
          (isTr
            ? 'Uygulamayı kurup 14 gün cihazında tutman yeterli.'
            : 'Install and keep the app for 14 days.');

        await onSubmit({
          name: name.trim(),
          packageId: finalPackageId,
          developerName: developerName.trim(),
          category: 'games' as AppCategory,
          descriptionTr: note,
          descriptionEn: note,
          googleGroupUrl: OFFICIAL_GROUP_URL,
          playWebUrl: playWebUrl.trim(),
          playAndroidUrl: `https://play.google.com/store/apps/details?id=${finalPackageId}`,
          accentColor: '#4f5bff',
          iconUrl,
          instructions: cleanInstructions,
          listNow: listNowByDefault,
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!editingApp || !onDelete) return;
    setSubmitting(true);
    try {
      await onDelete(editingApp.id);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'h-12 w-full rounded-xl border border-white/[0.1] bg-[#141920] px-4 text-sm text-white placeholder:text-slate-500 focus:border-[#4f5bff] focus:outline-none';

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0f1318]">
      {/* Header matching 07_library_app_detail.png */}
      <div className="border-b border-white/[0.07] bg-[#12161d]">
        <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between px-4">
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/[0.06] hover:text-white"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-white">
            {isEditing
              ? isTr
                ? 'Uygulamayı Düzenle'
                : 'Edit App'
              : isTr
                ? 'Yeni Uygulama Ekle'
                : 'Add App'}
          </h1>
          {isEditing && onDelete ? (
            <button
              type="button"
              disabled={submitting}
              onClick={() => void handleDelete()}
              className="flex h-9 w-9 items-center justify-center rounded-xl text-rose-400 hover:bg-rose-500/15"
              title={isTr ? 'Sil' : 'Delete'}
            >
              <Trash2 className="h-5 w-5" />
            </button>
          ) : (
            <div className="w-9" />
          )}
        </div>
      </div>

      {/* Form Body */}
      <form
        id="play12-app-form"
        onSubmit={(e) => void handleSubmit(e)}
        className="flex-1 overflow-y-auto"
      >
        <div className="mx-auto max-w-[680px] space-y-5 px-4 py-6 pb-32">
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-3 text-xs text-rose-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. App Icon Picker (direct file upload) */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {isTr ? 'Uygulama İkonu' : 'App Icon'}
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(e) => void handleFileChange(e)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex w-full items-center justify-between rounded-2xl border border-white/[0.08] bg-[#141920] px-4 py-3 text-left transition-colors hover:bg-[#1a2029]"
            >
              <div className="flex items-center gap-3.5">
                <AppIcon name={name || 'App'} iconUrl={iconUrl} accentColor="#4f5bff" size="sm" />
                <span className="text-sm font-medium text-white">
                  {iconUrl
                    ? isTr
                      ? 'İkonu değiştir'
                      : 'Change icon'
                    : isTr
                      ? 'Galeriden / dosyadan ikon seç'
                      : 'Upload app icon'}
                </span>
              </div>
              <Upload className="h-4 w-4 text-slate-400" />
            </button>
          </div>

          {/* 2. App Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {isTr ? 'Uygulama Adı' : 'App Name'} <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError('');
              }}
              placeholder={isTr ? 'Örn: Dungeon Of Erlik' : 'e.g. Dungeon Of Erlik'}
              className={inputClass}
            />
          </div>

          {/* 3. Developer Name */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {isTr ? 'Geliştirici Adı' : 'Developer Name'} <span className="text-rose-400">*</span>
            </label>
            <input
              type="text"
              required
              value={developerName}
              onChange={(e) => {
                setDeveloperName(e.target.value);
                setError('');
              }}
              placeholder={isTr ? 'Örn: rmznoglu' : 'e.g. rmznoglu'}
              className={inputClass}
            />
          </div>

          {/* 4. Play Store Link */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              {isTr ? 'Play Store Linki' : 'Play Store Link'}{' '}
              <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <input
                type="url"
                required
                value={playWebUrl}
                onChange={(e) => {
                  setPlayWebUrl(e.target.value);
                  setError('');
                }}
                placeholder="https://play.google.com/store/apps/details?id=com.adiniz.uygulama"
                className={`${inputClass} pr-11`}
              />
              {playWebUrl && (
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(playWebUrl);
                    setCopiedLink(true);
                    window.setTimeout(() => setCopiedLink(false), 1800);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.08] hover:text-white"
                  title="Copy"
                >
                  {copiedLink ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              )}
            </div>
            {detectedPackageId ? (
              <p className="mt-1.5 font-mono text-[11px] text-emerald-400">
                ✓ {detectedPackageId} · play12testerc@googlegroups.com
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

          {/* 5. Include instructions toggle (matching 07_library_app_detail.png) */}
          <div className="pt-1">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-200">
                {isTr ? 'Test talimatı ekle' : 'Include instructions'}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={includeInstructions}
                onClick={() => setIncludeInstructions((v) => !v)}
                className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                  includeInstructions ? 'bg-[#4f5bff]' : 'bg-[#232a35]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                    includeInstructions ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            {includeInstructions && (
              <textarea
                rows={3}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder={
                  isTr
                    ? 'Örn: Uygulamayı açıp ilk bölümü oynayın ve menüleri gezin.'
                    : 'e.g. Open the app, play level 1, and check settings.'
                }
                className="mt-3 w-full rounded-xl border border-white/[0.1] bg-[#141920] p-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#4f5bff] focus:outline-none"
              />
            )}
          </div>
        </div>
      </form>

      {/* Fixed Bottom Save Button */}
      <div className="fixed inset-x-0 bottom-0 border-t border-white/[0.08] bg-[#12161d]/95 p-4 backdrop-blur-lg">
        <div className="mx-auto max-w-[680px]">
          <button
            type="submit"
            form="play12-app-form"
            disabled={submitting}
            className="flex h-12 w-full items-center justify-center rounded-2xl bg-[#4f5bff] text-sm font-bold text-white transition-colors hover:bg-[#5f6aff] disabled:opacity-60"
          >
            {submitting
              ? isTr
                ? 'Kaydediliyor...'
                : 'Saving...'
              : isEditing
                ? isTr
                  ? 'Değişiklikleri Kaydet'
                  : 'Save Changes'
                : isTr
                  ? 'Uygulamayı Kaydet'
                  : 'Save App'}
          </button>
        </div>
      </div>
    </div>
  );
}
