import { useState } from 'react';
import { ArrowLeft, Check, ExternalLink, Send } from 'lucide-react';
import type { Language, TestApp, TesterMembership } from '../types';
import { AppIcon } from './AppIcon';

interface AppDetailModalProps {
  app: TestApp;
  lang: Language;
  membership?: TesterMembership;
  todayKey: string;
  busy?: boolean;
  onClose: () => void;
  onJoinTest: (appId: string) => Promise<void>;
  onCheckin: (appId: string) => Promise<void>;
  onAddFeedback: (appId: string, text: string, device: string) => Promise<void>;
}

export function AppDetailModal({
  app,
  lang,
  membership,
  todayKey,
  busy = false,
  onClose,
  onJoinTest,
  onCheckin,
  onAddFeedback,
}: AppDetailModalProps) {
  const [openedGroup, setOpenedGroup] = useState(false);
  const [openedPlay, setOpenedPlay] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');

  const isTr = lang === 'tr';
  const isJoined = Boolean(membership);
  const checkedInToday = Boolean(membership?.checkinDates.includes(todayKey));
  const instructions =
    app.instructions || (isTr ? app.descriptionTr : app.descriptionEn) || '';

  const formattedDate = (() => {
    try {
      const d = new Date(app.createdAt.replace(' ', 'T'));
      return d.toLocaleDateString(isTr ? 'tr-TR' : 'en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return app.createdAt.slice(0, 10);
    }
  })();

  const handleFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    await onAddFeedback(app.id, feedbackText.trim(), 'Android');
    setFeedbackText('');
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0f1318]">
      {/* Top Bar */}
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
          <span className="truncate text-sm font-semibold text-white">{app.name}</span>
        </div>
      </div>

      {/* Scrollable Body (matches tc_02_app_detail.png) */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[680px] space-y-3.5 px-4 py-5 pb-32">
          {/* App Header Card */}
          <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-[#181d24] p-4">
            <AppIcon
              name={app.name}
              iconUrl={app.iconUrl}
              accentColor={app.accentColor}
              size="lg"
            />
            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold text-white">{app.name}</h1>
              <p className="mt-0.5 text-sm text-slate-400">{app.developerName}</p>
              <p className="mt-0.5 truncate font-mono text-[11px] text-slate-500">
                {app.packageId}
              </p>
            </div>
          </div>

          {/* Published Date | Reward Points */}
          <div className="grid grid-cols-2 divide-x divide-white/[0.08] rounded-2xl border border-white/[0.07] bg-[#181d24] py-4 text-center">
            <div>
              <p className="text-base font-bold text-white">{formattedDate}</p>
              <p className="mt-0.5 text-xs text-slate-400">
                {isTr ? 'Yayınlandı' : 'Published'}
              </p>
            </div>
            <div>
              <p className="text-base font-bold text-white">{app.karmaReward}</p>
              <p className="mt-0.5 text-xs text-slate-400">{isTr ? 'Puan' : 'Points'}</p>
            </div>
          </div>

          {/* Test Instructions */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#181d24] p-4">
            <h2 className="text-sm font-bold text-white">
              {isTr ? 'Test Talimatları' : 'Test Instructions'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {instructions ||
                (isTr ? 'Özel test talimatı verilmedi.' : 'No specific test instructions given.')}
            </p>
          </div>

          {/* Simple 2-Step Access Buttons */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#181d24] p-4">
            <h2 className="text-sm font-bold text-white">
              {isTr ? 'Teste Katılım Adımları' : 'How to Join'}
            </h2>
            <div className="mt-3 space-y-2.5">
              <a
                href={app.googleGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpenedGroup(true)}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#12161d] px-3.5 py-3 text-sm font-medium text-slate-200 hover:bg-[#1f2630]"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      openedGroup ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-white'
                    }`}
                  >
                    {openedGroup ? <Check className="h-3.5 w-3.5" /> : '1'}
                  </span>
                  <span>{isTr ? 'Google Grubuna Katıl' : 'Join Google Group'}</span>
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>

              <a
                href={app.playWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpenedPlay(true)}
                className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#12161d] px-3.5 py-3 text-sm font-medium text-slate-200 hover:bg-[#1f2630]"
              >
                <span className="flex items-center gap-2.5">
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                      openedPlay ? 'bg-emerald-500 text-slate-950' : 'bg-white/10 text-white'
                    }`}
                  >
                    {openedPlay ? <Check className="h-3.5 w-3.5" /> : '2'}
                  </span>
                  <span>{isTr ? "Google Play'den İndir" : 'Opt-in on Google Play'}</span>
                </span>
                <ExternalLink className="h-4 w-4 text-slate-400" />
              </a>
            </div>
          </div>

          {/* Optional Feedback */}
          <div className="rounded-2xl border border-white/[0.07] bg-[#181d24] p-4">
            <h2 className="text-sm font-bold text-white">
              {isTr ? 'Geri Bildirimler' : 'Feedback'} ({app.feedbacks.length})
            </h2>
            {app.feedbacks.length > 0 && (
              <ul className="mt-3 space-y-2">
                {app.feedbacks.map((fb) => (
                  <li
                    key={fb.id}
                    className="rounded-xl border border-white/[0.05] bg-[#12161d] px-3 py-2.5 text-xs"
                  >
                    <span className="font-semibold text-slate-200">{fb.author}</span>
                    <p className="mt-1 text-slate-300">{fb.text}</p>
                  </li>
                ))}
              </ul>
            )}
            <form onSubmit={(e) => void handleFeedback(e)} className="mt-3 flex gap-2">
              <input
                type="text"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder={isTr ? 'Geliştiriciye kısa not bırak...' : 'Leave a quick note...'}
                className="flex-1 rounded-xl border border-white/[0.08] bg-[#12161d] px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:border-[#4f5bff] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-9 items-center gap-1 rounded-xl bg-white/10 px-3 text-xs font-semibold text-white hover:bg-white/15"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Big Action Button (matches tc_02_app_detail.png) */}
      <div className="fixed inset-x-0 bottom-0 border-t border-white/[0.08] bg-[#12161d]/95 p-4 backdrop-blur-lg">
        <div className="mx-auto max-w-[680px]">
          {!isJoined ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => void onJoinTest(app.id)}
              className="flex h-12 w-full items-center justify-center rounded-2xl bg-[#4f5bff] text-sm font-bold text-white transition-colors hover:bg-[#5f6aff] disabled:opacity-60"
            >
              {busy
                ? isTr
                  ? 'Kaydediliyor...'
                  : 'Saving...'
                : isTr
                  ? `Şimdi Test Et (+${app.karmaReward} Puan)`
                  : `Test Now (+${app.karmaReward} Pts)`}
            </button>
          ) : checkedInToday ? (
            <div className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl border border-emerald-400/25 bg-emerald-500/15 text-sm font-bold text-emerald-300">
              <Check className="h-4 w-4" />
              {isTr
                ? `Bugün Test Edildi (${membership?.daysCompleted}/14 Gün)`
                : `Tested Today (${membership?.daysCompleted}/14 Days)`}
            </div>
          ) : (
            <button
              type="button"
              disabled={busy}
              onClick={() => void onCheckin(app.id)}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-emerald-500 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-400 disabled:opacity-60"
            >
              <Check className="h-4 w-4" />
              {isTr
                ? `Bugün Açtım (+5 Puan · ${membership?.daysCompleted}/14)`
                : `Check-in Today (+5 Pts · ${membership?.daysCompleted}/14)`}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
