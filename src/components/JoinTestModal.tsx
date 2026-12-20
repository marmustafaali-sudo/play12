import { useState } from 'react';
import { Check, ExternalLink, X } from 'lucide-react';
import type { Language, TestApp } from '../types';

interface JoinTestModalProps {
  app: TestApp;
  lang: Language;
  loading?: boolean;
  onClose: () => void;
  onConfirmJoin: (appId: string) => Promise<void>;
}

export function JoinTestModal({
  app,
  lang,
  loading = false,
  onClose,
  onConfirmJoin,
}: JoinTestModalProps) {
  const [openedGroup, setOpenedGroup] = useState(false);
  const [openedPlay, setOpenedPlay] = useState(false);

  const isTr = lang === 'tr';

  const handleConfirm = async () => {
    await onConfirmJoin(app.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md">
      <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/[0.1] bg-[#151517] shadow-2xl">
        <div className="flex items-start justify-between border-b border-white/[0.08] px-5 py-4">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-[#fafafa]">{app.name}</h2>
            <p className="mt-0.5 text-xs text-[#a4a4ab]">
              {isTr
                ? '3 kısa adımda teste katıl, 14 gün takibini başlat.'
                : 'Join in 3 quick steps and start your 14-day tracker.'}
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

        <div className="space-y-3 p-5">
          {/* Step 1 */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0e0e10] p-3.5">
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                  openedGroup
                    ? 'bg-emerald-400 text-[#0b0b0c]'
                    : 'bg-white/[0.08] text-[#fafafa]'
                }`}
              >
                {openedGroup ? <Check className="h-3.5 w-3.5" /> : '1'}
              </span>
              <div>
                <p className="text-sm font-medium text-[#fafafa]">
                  {isTr ? 'Google Grubuna Katıl' : 'Join Google Group'}
                </p>
                <p className="mt-0.5 text-xs text-[#8e8e98]">
                  {isTr
                    ? 'Test erişimi için önce gruba "Katıl" de.'
                    : 'Tap "Join group" so Play Store unlocks access.'}
                </p>
              </div>
            </div>
            <a
              href={app.googleGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenedGroup(true)}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[8px] border border-white/[0.12] bg-[#1b1b1e] px-3 text-xs font-medium text-[#fafafa] hover:bg-[#252528]"
            >
              <span>{isTr ? 'Aç' : 'Open'}</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>

          {/* Step 2 */}
          <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0e0e10] p-3.5">
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-semibold ${
                  openedPlay
                    ? 'bg-emerald-400 text-[#0b0b0c]'
                    : 'bg-white/[0.08] text-[#fafafa]'
                }`}
              >
                {openedPlay ? <Check className="h-3.5 w-3.5" /> : '2'}
              </span>
              <div>
                <p className="text-sm font-medium text-[#fafafa]">
                  {isTr ? "Google Play'den İndir" : 'Opt-in on Google Play'}
                </p>
                <p className="mt-0.5 text-xs text-[#8e8e98]">
                  {isTr
                    ? '"Test kullanıcısı ol" deyip uygulamayı kur.'
                    : 'Tap "Become a tester" and install the app.'}
                </p>
              </div>
            </div>
            <a
              href={app.playWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpenedPlay(true)}
              className="inline-flex h-8 shrink-0 items-center gap-1 rounded-[8px] border border-white/[0.12] bg-[#1b1b1e] px-3 text-xs font-medium text-[#fafafa] hover:bg-[#252528]"
            >
              <span>{isTr ? 'Aç' : 'Open'}</span>
              <ExternalLink className="h-3 w-3 opacity-70" />
            </a>
          </div>

          {/* Step 3 */}
          <div className="pt-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => void handleConfirm()}
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-[#fafafa] text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-white disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              {loading
                ? isTr
                  ? 'Kaydediliyor...'
                  : 'Saving...'
                : isTr
                  ? 'Katıldım — 14 Gün Sayacını Başlat'
                  : 'Done — Start 14-Day Counter'}
            </button>
            <p className="mt-2 text-center text-[11px] text-[#7c7c85]">
              {isTr
                ? 'Uygulamayı 14 gün telefonunda tut, her gün tek tıkla check-in yap.'
                : 'Keep the app installed for 14 days and log a 1-tap daily check-in.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
