import { useState } from 'react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  MessageSquare,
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
  onJoinTest: (appId: string) => void;
  onCheckin: (appId: string) => void;
  onAddFeedback: (appId: string, text: string, device: string) => void;
}

export function AppCard({
  app,
  t,
  lang,
  membership,
  todayKey,
  onJoinTest,
  onCheckin,
  onAddFeedback,
}: AppCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');

  const isJoined = Boolean(membership);
  const checkedInToday = Boolean(membership?.checkinDates.includes(todayKey));
  const testerRatio = Math.min(100, Math.round((app.testersCount / app.targetTesters) * 100));
  const targetReached = app.testersCount >= app.targetTesters;
  const description = lang === 'tr' ? app.descriptionTr : app.descriptionEn;

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    onAddFeedback(app.id, feedbackText.trim(), deviceInfo.trim() || 'Android Device');
    setFeedbackText('');
    setDeviceInfo('');
  };

  return (
    <div className="group transition-colors hover:bg-white/[0.02]">
      {/* Primary Scannable Directory Row */}
      <div className="grid grid-cols-1 items-center gap-4 px-5 py-4 lg:grid-cols-12">
        {/* App Identity & One-line Summary */}
        <div className="min-w-0 lg:col-span-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="truncate text-left text-[15px] font-medium tracking-[-0.015em] text-[#fafafa] hover:underline"
            >
              {app.name}
            </button>
            <span className="shrink-0 text-xs text-[#7c7c85]">
              {t.categories[app.category]}
            </span>
            {app.isOwn && (
              <span className="shrink-0 rounded bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-medium text-zinc-300">
                {t.marketplace.yourAppBadge}
              </span>
            )}
          </div>
          <p className="mt-0.5 truncate font-mono text-[11px] text-[#6d6d76]">
            {app.packageId} · {app.developerName}
          </p>
          <p className="mt-1.5 line-clamp-1 text-[13px] text-[#a4a4ab]">{description}</p>
        </div>

        {/* Testers Progress (quiet inline meter) */}
        <div className="flex items-center gap-6 lg:col-span-3">
          <div className="min-w-[116px]">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="font-mono font-medium text-[#fafafa]">
                {app.testersCount}/{app.targetTesters}
              </span>
              <span className="font-mono text-[11px] text-[#7c7c85]">
                {t.marketplace.dayProgress} {app.currentDay}/{app.targetDays}
              </span>
            </div>
            <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  targetReached ? 'bg-emerald-400' : 'bg-zinc-200'
                }`}
                style={{ width: `${testerRatio}%` }}
              />
            </div>
          </div>
        </div>

        {/* Links + Quiet Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-4 lg:justify-end">
          <div className="flex items-center gap-3 text-xs text-[#a4a4ab]">
            <a
              href={app.googleGroupUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#fafafa]"
            >
              <span>{lang === 'tr' ? 'Grup' : 'Group'}</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
            <a
              href={app.playWebUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-[#fafafa]"
            >
              <span>Play</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            {!isJoined ? (
              <button
                type="button"
                onClick={() => onJoinTest(app.id)}
                className="inline-flex h-8 items-center rounded-[8px] border border-white/[0.12] bg-[#1b1b1e] px-3 text-xs font-medium text-[#fafafa] transition-colors hover:border-white/25 hover:bg-[#fafafa] hover:text-[#0b0b0c]"
              >
                {lang === 'tr' ? 'Teste Katıl' : 'Join Test'}
              </button>
            ) : checkedInToday ? (
              <span className="inline-flex h-8 items-center gap-1 rounded-[8px] border border-emerald-400/20 bg-emerald-400/[0.07] px-2.5 text-xs font-medium text-emerald-300">
                <Check className="h-3.5 w-3.5" />
                {membership?.daysCompleted}/14
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onCheckin(app.id)}
                className="inline-flex h-8 items-center gap-1 rounded-[8px] bg-emerald-400 px-3 text-xs font-medium text-[#0b0b0c] transition-colors hover:bg-emerald-300"
              >
                <Check className="h-3.5 w-3.5" />
                {lang === 'tr' ? 'Check-in' : 'Check in'} ({membership?.daysCompleted}/14)
              </button>
            )}

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className={`inline-flex h-8 items-center gap-1 rounded-[8px] border px-2.5 text-xs transition-colors ${
                expanded
                  ? 'border-white/20 bg-white/10 text-white'
                  : 'border-white/[0.08] bg-transparent text-[#8e8e98] hover:border-white/[0.14] hover:text-white'
              }`}
              title={t.marketplace.feedbacks}
            >
              <MessageSquare className="h-3 w-3" />
              <span className="font-mono text-[11px]">{app.feedbacks.length}</span>
              <ChevronDown
                className={`h-3 w-3 transition-transform ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Inline Drawer (Full Details + Feedbacks) */}
      {expanded && (
        <div className="border-t border-white/[0.05] bg-[#0e0e10] px-5 py-4">
          <p className="max-w-3xl text-[13px] leading-relaxed text-[#b4b4bc]">{description}</p>

          <div className="mt-4 grid gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#6d6d76]">
                {t.marketplace.feedbacks} ({app.feedbacks.length})
              </p>
              {app.feedbacks.length === 0 ? (
                <p className="mt-2 text-xs text-[#7c7c85]">{t.marketplace.noFeedbackYet}</p>
              ) : (
                <ul className="mt-2 divide-y divide-white/[0.05] rounded-xl border border-white/[0.06] bg-[#131315]">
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
            </div>

            <form onSubmit={handleFeedbackSubmit} className="space-y-2 lg:col-span-5">
              <p className="text-[11px] font-medium uppercase tracking-wider text-[#6d6d76]">
                {t.marketplace.addFeedback}
              </p>
              <input
                type="text"
                value={deviceInfo}
                onChange={(e) => setDeviceInfo(e.target.value)}
                placeholder={t.marketplace.devicePlaceholder}
                className="w-full rounded-[8px] border border-white/[0.08] bg-[#151517] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/25 focus:outline-none"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder={t.marketplace.feedbackPlaceholder}
                  className="flex-1 rounded-[8px] border border-white/[0.08] bg-[#151517] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-white/25 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-[8px] bg-[#fafafa] px-3 py-2 text-xs font-medium text-[#0b0b0c] hover:bg-white"
                >
                  <Send className="h-3 w-3" />
                  {t.marketplace.sendFeedback}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
