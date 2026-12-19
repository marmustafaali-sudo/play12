import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
  Send,
  Users,
  Calendar,
  Sparkles,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { Language, TestApp, TesterMembership } from '../types';
import SpotlightCard from './reactbits/SpotlightCard';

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
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [deviceInfo, setDeviceInfo] = useState('');

  const isJoined = Boolean(membership);
  const checkedInToday = Boolean(membership?.checkinDates.includes(todayKey));
  const testerRatio = Math.min(100, Math.round((app.testersCount / app.targetTesters) * 100));
  const targetReached = app.testersCount >= app.targetTesters;
  const remaining = Math.max(0, app.targetTesters - app.testersCount);

  const initials = app.name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');

  const description = lang === 'tr' ? app.descriptionTr : app.descriptionEn;

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText.trim()) return;
    onAddFeedback(app.id, feedbackText.trim(), deviceInfo.trim() || 'Android Device');
    setFeedbackText('');
    setDeviceInfo('');
  };

  return (
    <SpotlightCard
      theme="dark"
      spotlightColor={app.accentColor}
      intensity={0.16}
      borderGlow={0.7}
      spotlightSize={260}
      className="flex h-full flex-col justify-between !rounded-2xl !p-5"
    >
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-[#0b0b0c] shadow-inner"
              style={{
                backgroundColor: app.accentColor,
                boxShadow: `0 0 24px -6px ${app.accentColor}`,
              }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate text-base font-semibold tracking-tight text-white">
                  {app.name}
                </h3>
                {app.isOwn && (
                  <span className="rounded-full border border-violet-400/30 bg-violet-400/15 px-2 py-0.5 text-[10px] font-semibold text-violet-200">
                    {t.marketplace.yourAppBadge}
                  </span>
                )}
              </div>
              <p className="truncate font-mono text-[11px] text-[#8e8e98]">{app.packageId}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#a4a4ab]">
                <span className="font-medium text-zinc-300">{app.developerName}</span>
                <span className="text-zinc-600">•</span>
                <span className="rounded-md border border-white/[0.07] bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-zinc-300">
                  {t.categories[app.category]}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
              targetReached
                ? 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                : 'border border-amber-400/25 bg-amber-400/10 text-amber-200'
            }`}
          >
            {targetReached ? t.marketplace.targetReachedBadge : t.marketplace.needsCount(remaining)}
          </div>
        </div>

        {/* Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-[#a4a4ab]">{description}</p>

        {/* Progress Metrics */}
        <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#0b0b0c]/80 p-3.5">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="flex items-center gap-1.5 text-zinc-200">
              <Users className="h-3.5 w-3.5 text-emerald-400" />
              <span className="font-mono">{app.testersCount}</span> / {app.targetTesters}{' '}
              {t.marketplace.testersProgress}
            </span>
            <span className="flex items-center gap-1 font-mono text-[#a4a4ab]">
              <Calendar className="h-3.5 w-3.5 text-zinc-500" />
              {t.marketplace.dayProgress} {app.currentDay}/{app.targetDays}
            </span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                targetReached
                  ? 'bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.6)]'
                  : 'bg-amber-400'
              }`}
              style={{ width: `${testerRatio}%` }}
            />
          </div>
        </div>

        {/* Opt-in Links */}
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <a
            href={app.googleGroupUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
          >
            <span>{t.marketplace.openGroup}</span>
            <ExternalLink className="h-3 w-3 text-zinc-500" />
          </a>
          <a
            href={app.playWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-2.5 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-white/15 hover:bg-white/[0.08] hover:text-white"
          >
            <span>{t.marketplace.openPlayWeb}</span>
            <ExternalLink className="h-3 w-3 text-zinc-500" />
          </a>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 border-t border-white/[0.07] pt-3.5">
        <div className="flex items-center gap-2">
          {!isJoined ? (
            <button
              type="button"
              onClick={() => onJoinTest(app.id)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0b0b0c] transition-all hover:bg-emerald-300 active:scale-[0.98]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.marketplace.joinTest}
            </button>
          ) : checkedInToday ? (
            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2.5 text-xs font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              {t.marketplace.checkedInToday} ({membership?.daysCompleted}/14)
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onCheckin(app.id)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-400 px-3.5 py-2.5 text-xs font-semibold text-[#0b0b0c] transition-all hover:bg-emerald-300 active:scale-[0.98]"
            >
              <Check className="h-4 w-4" />
              {t.marketplace.checkinToday} ({membership?.daysCompleted}/14)
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowFeedback((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-medium transition-colors ${
              showFeedback
                ? 'border-white/20 bg-white/15 text-white'
                : 'border-white/[0.08] bg-white/[0.04] text-[#a4a4ab] hover:bg-white/[0.09] hover:text-white'
            }`}
            title={t.marketplace.feedbacks}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span className="font-mono">{app.feedbacks.length}</span>
          </button>
        </div>

        {/* Collapsible Feedback Section */}
        {showFeedback && (
          <div className="mt-3.5 rounded-xl border border-white/[0.08] bg-[#0b0b0c]/90 p-3">
            <h4 className="text-xs font-semibold text-zinc-200">{t.marketplace.feedbacks}</h4>

            {app.feedbacks.length === 0 ? (
              <p className="mt-1.5 text-xs text-[#8e8e98]">{t.marketplace.noFeedbackYet}</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {app.feedbacks.map((fb) => (
                  <li
                    key={fb.id}
                    className="rounded-lg border border-white/[0.06] bg-[#151517] p-2.5 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] text-[#8e8e98]">
                      <span className="font-semibold text-zinc-200">{fb.author}</span>
                      <span className="font-mono">{fb.device}</span>
                    </div>
                    <p className="mt-1 text-zinc-300">{fb.text}</p>
                  </li>
                ))}
              </ul>
            )}

            <form onSubmit={handleFeedbackSubmit} className="mt-3 space-y-2">
              <input
                type="text"
                value={deviceInfo}
                onChange={(e) => setDeviceInfo(e.target.value)}
                placeholder={t.marketplace.devicePlaceholder}
                className="w-full rounded-lg border border-white/[0.09] bg-[#151517] px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder={t.marketplace.feedbackPlaceholder}
                  className="flex-1 rounded-lg border border-white/[0.09] bg-[#151517] px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-500 focus:border-emerald-400/60 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-[#0b0b0c] hover:bg-emerald-300"
                >
                  <Send className="h-3 w-3" />
                  {t.marketplace.sendFeedback}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}
