import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Check,
  ExternalLink,
  Plus,
  Compass,
  User,
  LogIn,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { AuthUser, TestApp, TesterMembership } from '../types';
import SpotlightCard from './reactbits/SpotlightCard';

interface DashboardViewProps {
  t: Translations;
  apps: TestApp[];
  user: AuthUser | null;
  memberships: Record<string, TesterMembership>;
  todayKey: string;
  onCheckin: (appId: string) => void;
  onSaveName: (name: string) => Promise<void>;
  onBrowseApps: () => void;
  onOpenSubmit: () => void;
  onOpenAuth: () => void;
}

export function DashboardView({
  t,
  apps,
  user,
  memberships,
  todayKey,
  onCheckin,
  onSaveName,
  onBrowseApps,
  onOpenSubmit,
  onOpenAuth,
}: DashboardViewProps) {
  const [nameDraft, setNameDraft] = useState(user?.name ?? '');
  const [savingName, setSavingName] = useState(false);

  useEffect(() => {
    setNameDraft(user?.name ?? '');
  }, [user?.name]);

  if (!user) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="rounded-[20px] border border-white/[0.08] bg-[#111113] p-10">
          <h1 className="rb-heading text-2xl font-medium text-[#fafafa] sm:text-3xl">
            {t.dashboard.signedOutTitle}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-[#a4a4ab]">
            {t.dashboard.signedOutDesc}
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-7 inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#fafafa] px-5 text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-white"
          >
            <LogIn className="h-4 w-4" />
            {t.nav.signIn} / {t.auth.registerTab}
          </button>
        </div>
      </section>
    );
  }

  const joinedApps = apps.filter((app) => Boolean(memberships[app.id]));
  const myApps = apps.filter((app) => app.isOwn);

  const handleNameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameDraft.trim() || nameDraft.trim() === user.name) return;
    setSavingName(true);
    try {
      await onSaveName(nameDraft.trim());
    } finally {
      setSavingName(false);
    }
  };

  return (
    <section className="mx-auto max-w-[1276px] px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="rb-heading text-3xl font-medium text-[#fafafa] sm:text-4xl">
            {t.dashboard.title}
          </h1>
          <p className="mt-1.5 font-mono text-xs text-[#7c7c85]">
            {user.handle} · {user.email}
          </p>
        </div>

        <form
          onSubmit={handleNameSubmit}
          className="flex items-center gap-2 rounded-[10px] border border-white/[0.08] bg-[#151517] px-3 py-1.5"
        >
          <User className="h-3.5 w-3.5 text-[#7c7c85]" />
          <label className="text-xs text-[#a4a4ab]">{t.dashboard.editProfileName}:</label>
          <input
            type="text"
            minLength={2}
            maxLength={48}
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            className="w-32 bg-transparent text-xs font-medium text-white focus:outline-none"
          />
          {nameDraft.trim() !== user.name && nameDraft.trim().length >= 2 && (
            <button
              type="submit"
              disabled={savingName}
              className="rounded-md bg-[#fafafa] px-2.5 py-1 text-[11px] font-medium text-[#0b0b0c] hover:bg-white disabled:opacity-50"
            >
              {t.dashboard.saveName}
            </button>
          )}
        </form>
      </div>

      {/* Summary Bar */}
      <div className="mt-7 grid divide-y divide-white/[0.07] overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#111113] md:grid-cols-3 md:divide-x md:divide-y-0">
        <div className="p-6">
          <p className="text-xs text-[#7c7c85]">{t.dashboard.karmaCardTitle}</p>
          <p className="mt-2 font-mono text-4xl font-medium text-[#fafafa]">{user.karma}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#a4a4ab]">
            {t.dashboard.karmaCardDesc}
          </p>
        </div>

        <div className="flex flex-col justify-between p-6">
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#a4a4ab]">{t.dashboard.testingQueueTitle.split('(')[0]}</span>
              <span className="font-mono text-[#fafafa]">{joinedApps.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#a4a4ab]">{t.dashboard.myAppsTitle}</span>
              <span className="font-mono text-[#fafafa]">{myApps.length}</span>
            </div>
          </div>
          <p className="mt-4 text-[11px] text-[#7c7c85]">Cloudflare D1 · Synced</p>
        </div>

        <div className="flex flex-col justify-center gap-2.5 p-6">
          <button
            type="button"
            onClick={onOpenSubmit}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] bg-[#fafafa] px-4 text-xs font-medium text-[#0b0b0c] hover:bg-white"
          >
            <Plus className="h-3.5 w-3.5" />
            {t.dashboard.submitNewBtn}
          </button>
          <button
            type="button"
            onClick={onBrowseApps}
            className="inline-flex h-10 items-center justify-center gap-1.5 rounded-[10px] border border-white/[0.08] bg-[#1b1b1c] px-4 text-xs font-medium text-[#fafafa] hover:bg-[#252528]"
          >
            <Compass className="h-3.5 w-3.5" />
            {t.dashboard.browseAppsBtn}
          </button>
        </div>
      </div>

      {/* Testing Queue (14-Day Streaks) */}
      <div className="mt-10">
        <h2 className="text-lg font-medium tracking-tight text-[#fafafa]">
          {t.dashboard.testingQueueTitle}
        </h2>

        {joinedApps.length === 0 ? (
          <div className="mt-3 rounded-[18px] border border-dashed border-white/[0.1] bg-[#111113]/50 p-10 text-center">
            <p className="text-sm text-[#a4a4ab]">{t.dashboard.testingQueueEmpty}</p>
            <button
              type="button"
              onClick={onBrowseApps}
              className="mt-4 inline-flex items-center gap-1.5 rounded-[10px] bg-[#fafafa] px-4 py-2 text-xs font-medium text-[#0b0b0c] hover:bg-white"
            >
              {t.dashboard.browseAppsBtn}
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {joinedApps.map((app) => {
              const membership = memberships[app.id];
              const checkedInToday = membership.checkinDates.includes(todayKey);

              return (
                <SpotlightCard
                  key={app.id}
                  theme="dark"
                  spotlightColor="#ffffff"
                  intensity={0.06}
                  borderGlow={0.3}
                  className="!rounded-[18px] !p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-medium text-[#fafafa]">{app.name}</h3>
                      <p className="font-mono text-xs text-[#7c7c85]">{app.packageId}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-300">
                      {membership.daysCompleted}/14
                    </span>
                  </div>

                  {/* Clean flat 14-day progress cells */}
                  <div className="mt-4 grid grid-cols-14 gap-1">
                    {Array.from({ length: 14 }).map((_, idx) => {
                      const done = idx < membership.daysCompleted;
                      return (
                        <div
                          key={idx}
                          title={`Day ${idx + 1}`}
                          className={`flex h-6 items-center justify-center rounded-[5px] font-mono text-[10px] ${
                            done
                              ? 'bg-[#fafafa] font-semibold text-[#0b0b0c]'
                              : idx === membership.daysCompleted
                                ? 'border border-dashed border-white/30 bg-white/[0.04] text-zinc-300'
                                : 'bg-white/[0.05] text-zinc-600'
                          }`}
                        >
                          {idx + 1}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3.5">
                    <a
                      href={app.playWebUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-[#a4a4ab] hover:text-white"
                    >
                      {t.marketplace.openPlayWeb}
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    {checkedInToday ? (
                      <span className="inline-flex items-center gap-1.5 rounded-[8px] border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1.5 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.marketplace.checkedInToday}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onCheckin(app.id)}
                        className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#fafafa] px-3 py-1.5 text-xs font-medium text-[#0b0b0c] hover:bg-white"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {t.marketplace.checkinToday}
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>

      {/* My Submitted Apps */}
      <div className="mt-10">
        <h2 className="text-lg font-medium tracking-tight text-[#fafafa]">
          {t.dashboard.myAppsTitle}
        </h2>

        {myApps.length === 0 ? (
          <div className="mt-3 rounded-[18px] border border-dashed border-white/[0.1] bg-[#111113]/50 p-10 text-center">
            <p className="text-sm text-[#a4a4ab]">{t.dashboard.myAppsEmpty}</p>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="mt-4 inline-flex items-center gap-1.5 rounded-[10px] bg-[#fafafa] px-4 py-2 text-xs font-medium text-[#0b0b0c] hover:bg-white"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.dashboard.submitNewBtn}
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {myApps.map((app) => {
              const ratio = Math.min(100, Math.round((app.testersCount / app.targetTesters) * 100));
              return (
                <div
                  key={app.id}
                  className="rounded-[18px] border border-white/[0.08] bg-[#111113] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-medium text-[#fafafa]">{app.name}</h3>
                      <p className="font-mono text-xs text-[#7c7c85]">{app.packageId}</p>
                    </div>
                    <span className="font-mono text-xs text-zinc-200">
                      {app.testersCount}/{app.targetTesters}
                    </span>
                  </div>
                  <div className="mt-3.5 h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-[#fafafa]"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-xs text-[#7c7c85]">
                    <span>
                      {t.marketplace.dayProgress} {app.currentDay}/{app.targetDays}
                    </span>
                    <span>
                      {app.feedbacks.length} {t.marketplace.feedbacks}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
