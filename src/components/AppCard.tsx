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
    <article className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-slate-300 hover:shadow-md">
      <div>
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-base font-extrabold text-white shadow-xs"
              style={{ backgroundColor: app.accentColor }}
            >
              {initials}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h3 className="truncate text-base font-bold text-slate-900">{app.name}</h3>
                {app.isOwn && (
                  <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
                    {t.marketplace.yourAppBadge}
                  </span>
                )}
              </div>
              <p className="truncate font-mono text-[11px] text-slate-500">{app.packageId}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">{app.developerName}</span>
                <span>•</span>
                <span className="rounded-md bg-slate-100 px-1.5 py-0.5 text-[11px] font-semibold text-slate-600">
                  {t.categories[app.category]}
                </span>
              </div>
            </div>
          </div>

          <div
            className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-bold ${
              targetReached
                ? 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200'
                : 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
            }`}
          >
            {targetReached ? t.marketplace.targetReachedBadge : t.marketplace.needsCount(remaining)}
          </div>
        </div>

        {/* Description */}
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600">{description}</p>

        {/* Progress Metrics */}
        <div className="mt-4 rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-100">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5 text-slate-700">
              <Users className="h-3.5 w-3.5 text-emerald-600" />
              {app.testersCount} / {app.targetTesters} {t.marketplace.testersProgress}
            </span>
            <span className="flex items-center gap-1 text-slate-500">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              {t.marketplace.dayProgress} {app.currentDay}/{app.targetDays}
            </span>
          </div>
          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                targetReached ? 'bg-emerald-500' : 'bg-amber-500'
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
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <span>{t.marketplace.openGroup}</span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
          <a
            href={app.playWebUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <span>{t.marketplace.openPlayWeb}</span>
            <ExternalLink className="h-3 w-3 text-slate-400" />
          </a>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-4 border-t border-slate-100 pt-3.5">
        <div className="flex items-center gap-2">
          {!isJoined ? (
            <button
              type="button"
              onClick={() => onJoinTest(app.id)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-600 active:scale-[0.99]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              {t.marketplace.joinTest}
            </button>
          ) : checkedInToday ? (
            <div className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-3.5 py-2.5 text-xs font-bold text-emerald-700 ring-1 ring-emerald-200">
              <CheckCircle2 className="h-4 w-4" />
              {t.marketplace.checkedInToday} ({membership?.daysCompleted}/14)
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onCheckin(app.id)}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2.5 text-xs font-bold text-white transition-all hover:bg-emerald-700 active:scale-[0.99]"
            >
              <Check className="h-4 w-4" />
              {t.marketplace.checkinToday} ({membership?.daysCompleted}/14)
            </button>
          )}

          <button
            type="button"
            onClick={() => setShowFeedback((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
              showFeedback
                ? 'border-slate-900 bg-slate-900 text-white'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
            title={t.marketplace.feedbacks}
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{app.feedbacks.length}</span>
          </button>
        </div>

        {/* Collapsible Feedback Section */}
        {showFeedback && (
          <div className="mt-3.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
            <h4 className="text-xs font-bold text-slate-800">{t.marketplace.feedbacks}</h4>

            {app.feedbacks.length === 0 ? (
              <p className="mt-1.5 text-xs text-slate-500">{t.marketplace.noFeedbackYet}</p>
            ) : (
              <ul className="mt-2 space-y-2">
                {app.feedbacks.map((fb) => (
                  <li key={fb.id} className="rounded-lg bg-white p-2.5 text-xs ring-1 ring-slate-200/70">
                    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                      <span className="font-bold text-slate-700">{fb.author}</span>
                      <span>{fb.device}</span>
                    </div>
                    <p className="mt-1 text-slate-700">{fb.text}</p>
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
                className="w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
              />
              <div className="flex gap-1.5">
                <input
                  type="text"
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder={t.marketplace.feedbackPlaceholder}
                  className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                >
                  <Send className="h-3 w-3" />
                  {t.marketplace.sendFeedback}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </article>
  );
}
