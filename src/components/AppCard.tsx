import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  Send,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { Language, TestApp, TesterMembership } from '../types';

interface AppCardProps {
  app: TestApp;
  t: Translations;
  lang: Language;
  membership?: TesterMembership;
  todayKey: string;
  onStartJoin: (app: TestApp) => void;
  onCheckin: (appId: string) => void;
  onAddFeedback: (appId: string, text: string, device: string) => void;
}

export function AppCard({
  app,
  t,
  lang,
  membership,
  todayKey,
  onStartJoin,
  onCheckin,
  onAddFeedback,
}: AppCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');

  const isTr = lang === 'tr';
  const isJoined = Boolean(membership);
  const checkedInToday = Boolean(membership?.checkinDates.includes(todayKey));
  const testerRatio = Math.min(100, Math.round((app.testersCount / app.targetTesters) * 100));
  const targetReached = app.testersCount >= app.targetTesters;
  const description = isTr ? app.descriptionTr : app.descriptionEn;

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    onAddFeedback(app.id, feedbackText.trim(), deviceInfo.trim() || 'Android');
    setFeedbackText('');
    setDeviceInfo('');
  };

  return (
    <div className="transition-colors hover:bg-white/[0.02]">
      {/* Simple, Scannable Single-Action Row */}
      <div className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left: App info */}
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="min-w-0 flex-1 text-left"
        >
          <div className="flex items-center gap-2">
            <span className="truncate text-[15px] font-medium text-[#fafafa]">{app.name}</span>
            <span className="shrink-0 text-xs text-[#7c7c85]">
              {t.categories[app.category]}
            </span>
            {app.isOwn && (
              <span className="shrink-0 rounded bg-white/[0.09] px-1.5 py-0.5 text-[10px] font-medium text-zinc-200">
                {t.marketplace.yourAppBadge}
              </span>
            )}
          </div>
          <p className="mt-1 line-clamp-1 text-[13px] text-[#a4a4ab]">{description}</p>
        </button>

        {/* Right: Clean Counter + ONE Clear Button */}
        <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
          <div className="w-24">
            <div className="flex items-baseline justify-between font-mono text-xs">
              <span className={targetReached ? 'text-emerald-400' : 'text-[#fafafa]'}>
                {app.testersCount}/{app.targetTesters}
              </span>
              <span className="text-[11px] text-[#6d6d76]">
                {isTr ? `${app.currentDay}. gün` : `d${app.currentDay}`}
              </span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className={`h-full rounded-full ${
                  targetReached ? 'bg-emerald-400' : 'bg-zinc-200'
                }`}
                style={{ width: `${testerRatio}%` }}
              />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            {!isJoined ? (
              <button
                type="button"
                onClick={() => onStartJoin(app)}
                className="inline-flex h-9 items-center rounded-[9px] bg-[#fafafa] px-3.5 text-xs font-medium text-[#0b0b0c] transition-colors hover:bg-white"
              >
                {isTr ? 'Test Et' : 'Test App'}
              </button>
            ) : checkedInToday ? (
              <span className="inline-flex h-9 items-center gap-1.5 rounded-[9px] border border-emerald-400/20 bg-emerald-400/[0.07] px-3 text-xs font-medium text-emerald-300">
                <Check className="h-3.5 w-3.5" />
                {isTr ? 'Tamam' : 'Done'} ({membership?.daysCompleted}/14)
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onCheckin(app.id)}
                className="inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-emerald-400 px-3.5 text-xs font-medium text-[#0b0b0c] transition-colors hover:bg-emerald-300"
              >
                <Check className="h-3.5 w-3.5" />
                {isTr ? 'Bugün Açtım' : 'Check in'} ({membership?.daysCompleted}/14)
              </button>
            )}

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-white/[0.08] text-[#8e8e98] transition-colors hover:bg-white/[0.05] hover:text-white"
              aria-label="Details"
            >
              <ChevronDown
                className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Optional Details & Feedback Drawer (Only when clicked) */}
      {expanded && (
        <div className="border-t border-white/[0.05] bg-[#0e0e10] px-5 py-4">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="font-mono text-[#7c7c85]">
              {app.packageId} · {app.developerName}
            </span>
            <div className="flex items-center gap-3 text-[#a4a4ab]">
              <a
                href={app.googleGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <span>Google Group</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={app.playWebUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white"
              >
                <span>Google Play</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>

          <p className="mt-2.5 text-[13px] leading-relaxed text-[#b4b4bc]">{description}</p>

          <div className="mt-4 space-y-2.5">
            {app.feedbacks.length > 0 && (
              <ul className="divide-y divide-white/[0.05] rounded-xl border border-white/[0.06] bg-[#131315]">
                {app.feedbacks.map((fb) => (
                  <li key={fb.id} className="px-3.5 py-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#7c7c85]">
                      <span className="font-medium text-zinc-300">{fb.author}</span>
                      <span className="font-mono">{fb.device}</span>
                    </div>
                    <p className="mt-1 text-zinc-300">{fb.text}</p>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleFeedbackSubmit} className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                placeholder={t.marketplace.feedbackPlaceholder}
                className="flex-1 rounded-[8px] border border-white/[0.08] bg-[#151517] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/25 focus:outline-none"
              />
              <input
                type="text"
                value={deviceInfo}
                onChange={(e) => setDeviceInfo(e.target.value)}
                placeholder={isTr ? 'Cihaz (opsiyonel)' : 'Device (optional)'}
                className="w-full rounded-[8px] border border-white/[0.08] bg-[#151517] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/25 focus:outline-none sm:w-44"
              />
              <button
                type="submit"
                className="inline-flex h-8.5 items-center justify-center gap-1 rounded-[8px] bg-[#fafafa] px-3.5 text-xs font-medium text-[#0b0b0c] hover:bg-white"
              >
                <Send className="h-3 w-3" />
                {t.marketplace.sendFeedback}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
