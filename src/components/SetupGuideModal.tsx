import { useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink } from 'lucide-react';
import type { Language } from '../types';

const OFFICIAL_GROUP_URL = 'https://groups.google.com/g/play12testerc';
const OFFICIAL_GROUP_EMAIL = 'play12testerc@googlegroups.com';

interface SetupGuideModalProps {
  lang: Language;
  completed: boolean;
  onClose: () => void;
  onMarkComplete: () => Promise<void>;
}

export function SetupGuideModal({
  lang,
  completed,
  onClose,
  onMarkComplete,
}: SetupGuideModalProps) {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const isTr = lang === 'tr';

  const handleCopy = () => {
    void navigator.clipboard?.writeText(OFFICIAL_GROUP_EMAIL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleComplete = async () => {
    setSaving(true);
    try {
      await onMarkComplete();
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0f1318]">
      <div className="border-b border-white/[0.07] bg-[#12161d]">
        <div className="mx-auto flex h-14 max-w-[680px] items-center gap-3 px-4">
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/[0.06] hover:text-white"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-white">
            {isTr ? 'Zorunlu Kurulum Rehberi' : 'Mandatory Setup Guide'}
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[680px] space-y-4 px-4 py-6 pb-32">
          <p className="text-sm leading-relaxed text-slate-300">
            {isTr
              ? 'Play12’deki tüm uygulamaları tek tıkla test edebilmek ve kendi uygulamana testçi alabilmek için bu 2 adımı yalnızca 1 kez yapman yeterli:'
              : 'Complete these 2 quick steps once so you can test every app on Play12 and receive testers for your own app:'}
          </p>

          {/* Step 1 */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#181d24] p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4f5bff] text-xs font-bold text-white">
                1
              </span>
              <h2 className="text-sm font-bold text-white">
                {isTr ? 'Ortak Google Grubuna Katıl' : 'Join the Official Google Group'}
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {isTr
                ? 'Google Play kapalı test linklerinin açılması için aşağıdaki gruba "Gruba Katıl" diyerek üye ol.'
                : 'Open the group below and click "Join group" so Google Play closed test links unlock for your Google account.'}
            </p>
            <a
              href={OFFICIAL_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex h-10 items-center gap-2 rounded-xl bg-[#4f5bff] px-4 text-xs font-bold text-white hover:bg-[#5f6aff]"
            >
              <span>groups.google.com/g/play12testerc</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Step 2 */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#181d24] p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#4f5bff] text-xs font-bold text-white">
                2
              </span>
              <h2 className="text-sm font-bold text-white">
                {isTr
                  ? 'Play Console’a Grup E-postasını Ekle'
                  : 'Add Group Email to Play Console'}
              </h2>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              {isTr
                ? 'Google Play Console → Test → Kapalı Test → Deneyiciler sekmesinde "Google Grupları" seçeneğini seçip bu e-postayı yapıştır ve kaydet:'
                : 'In Play Console → Testing → Closed Testing → Testers, choose "Google Groups", paste this email address, and save:'}
            </p>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#12161d] px-3.5 py-2.5">
              <code className="truncate font-mono text-xs text-white">{OFFICIAL_GROUP_EMAIL}</code>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    {isTr ? 'Kopyalandı' : 'Copied'}
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    {isTr ? 'Kopyala' : 'Copy'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-white/[0.08] bg-[#12161d]/95 p-4 backdrop-blur-lg">
        <div className="mx-auto max-w-[680px]">
          {completed ? (
            <div className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/15 text-sm font-bold text-emerald-300">
              <Check className="h-4 w-4" />
              {isTr ? 'Kurulum tamamlandı' : 'Setup completed'}
            </div>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleComplete()}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 text-sm font-bold text-slate-950 hover:bg-emerald-400 disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              {saving
                ? isTr
                  ? 'Kaydediliyor...'
                  : 'Saving...'
                : isTr
                  ? 'Kurulumu Tamamladım'
                  : 'Mark Setup Complete'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
