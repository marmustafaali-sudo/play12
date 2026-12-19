import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Check,
  ExternalLink,
  Sparkles,
  Plus,
  Compass,
  Database,
  User,
  LogIn,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { AuthUser, TestApp, TesterMembership } from '../types';
import SpotlightCard from './reactbits/SpotlightCard';
import StarBorder from './reactbits/StarBorder';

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
      <section className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <SpotlightCard
          theme="dark"
          spotlightColor="#34d399"
          intensity={0.16}
          className="!rounded-3xl !p-10"
        >
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-400/25 bg-emerald-400/10 text-emerald-400">
            <LogIn className="h-6 w-6" />
          </div>
          <h1 className="rb-heading mt-5 text-2xl font-medium text-white sm:text-3xl">
            {t.dashboard.signedOutTitle}
          </h1>
          <p className="mx-auto mt-2.5 max-w-md text-sm text-[#a4a4ab]">
            {t.dashboard.signedOutDesc}
          </p>
          <div className="mt-7 flex justify-center">
            <StarBorder
              as="button"
              type="button"
              onClick={onOpenAuth}
              color="#34d399"
              trailColor="#10b981"
              backgroundColor="#151517"
              textColor="#fafafa"
              borderColor="rgba(255,255,255,0.12)"
              radius={14}
              className="px-6 py-3 text-sm font-semibold"
            >
              <span className="inline-flex items-center gap-2">
                <LogIn className="h-4 w-4" />
                {t.nav.signIn} / {t.auth.registerTab}
              </span>
            </StarBorder>
          </div>
        </SpotlightCard>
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
    <section className="mx-auto max-w-[1276px] px-4 py-10 sm:px-6">
      {/* Live D1 Notice */}
      <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3 text-xs font-medium text-emerald-200">
        <Database className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
        <p>{t.dashboard.liveBanner}</p>
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="rb-heading text-3xl font-medium text-white sm:text-4xl">
            {t.dashboard.title}
          </h1>
          <p className="mt-1.5 font-mono text-xs text-[#a4a4ab]">
            {user.handle} · {user.email}
          </p>
        </div>

        <form
          onSubmit={handleNameSubmit}
          className="flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#151517] px-3 py-1.5"
        >
          <User className="h-4 w-4 text-[#a4a4ab]" />
          <label className="text-xs font-medium text-[#a4a4ab]">
            {t.dashboard.editProfileName}:
          </label>
          <input
            type="text"
            minLength={2}
            maxLength={48}
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            className="w-32 bg-transparent text-xs font-semibold text-white focus:outline-none"
          />
          {nameDraft.trim() !== user.name && nameDraft.trim().length >= 2 && (
            <button
              type="submit"
              disabled={savingName}
              className="rounded-lg bg-emerald-400 px-2.5 py-1 text-[11px] font-semibold text-[#0b0b0c] hover:bg-emerald-300 disabled:opacity-50"
            >
              {t.dashboard.saveName}
            </button>
          )}
        </form>
      </div>

      {/* Karma Overview Cards */}
      <div className="mt-7 grid gap-4 md:grid-cols-3">
        <SpotlightCard
          theme="dark"
          spotlightColor="#f59e0b"
          intensity={0.18}
          className="!rounded-2xl !p-6 md:col-span-2"
        >
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300">
            <Sparkles className="h-4 w-4 text-amber-400" />
            {t.dashboard.karmaCardTitle}
          </div>
          <div className="mt-3 flex items-baseline gap-2.5">
            <span className="font-mono text-5xl font-semibold tracking-tight text-white">
              {user.karma}
            </span>
            <span className="text-sm font-medium text-amber-300">{t.nav.karmaLabel}</span>
          </div>
          <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#a4a4ab]">
            {t.dashboard.karmaCardDesc}
          </p>
        </SpotlightCard>

        <SpotlightCard
          theme="dark"
          spotlightColor="#34d399"
          intensity={0.14}
          className="flex flex-col justify-between !rounded-2xl !p-6"
        >
          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#a4a4ab]">{t.dashboard.testingQueueTitle.split('(')[0]}</span>
              <span className="font-mono font-semibold text-white">{joinedApps.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#a4a4ab]">{t.dashboard.myAppsTitle}</span>
              <span className="font-mono font-semibold text-white">{myApps.length}</span>
            </div>
          </div>

          <div className="mt-5 flex gap-2">
            <button
              type="button"
              onClick={onBrowseApps}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/[0.1] bg-white/[0.04] px-3 py-2 text-xs font-medium text-white hover:bg-white/[0.1]"
            >
              <Compass className="h-3.5 w-3.5" />
              {t.dashboard.browseAppsBtn}
            </button>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#0b0b0c] hover:bg-zinc-200"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.dashboard.submitNewBtn}
            </button>
          </div>
        </SpotlightCard>
      </div>

      {/* Testing Queue (14-Day Streaks) */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight text-white">
          {t.dashboard.testingQueueTitle}
        </h2>

        {joinedApps.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-white/[0.12] bg-[#151517]/50 p-10 text-center">
            <p className="text-sm text-[#a4a4ab]">{t.dashboard.testingQueueEmpty}</p>
            <button
              type="button"
              onClick={onBrowseApps}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0b0b0c] hover:bg-zinc-200"
            >
              <Compass className="h-4 w-4" />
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
                  spotlightColor={app.accentColor}
                  intensity={0.14}
                  className="!rounded-2xl !p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-semibold text-white">{app.name}</h3>
                      <p className="font-mono text-xs text-[#8e8e98]">{app.packageId}</p>
                    </div>
                    <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                      {membership.daysCompleted}/14 {t.dashboard.streakLabel}
                    </span>
                  </div>

                  {/* 14-Day Visual Streak Grid */}
                  <div className="mt-4 grid grid-cols-14 gap-1">
                    {Array.from({ length: 14 }).map((_, idx) => {
                      const done = idx < membership.daysCompleted;
                      return (
                        <div
                          key={idx}
                          title={`Day ${idx + 1}`}
                          className={`flex h-7 items-center justify-center rounded-md font-mono text-[10px] font-semibold ${
                            done
                              ? 'bg-emerald-400 text-[#0b0b0c] shadow-[0_0_10px_rgba(52,211,153,0.35)]'
                              : idx === membership.daysCompleted
                                ? 'border border-dashed border-emerald-400/70 bg-emerald-400/15 text-emerald-300'
                                : 'bg-white/[0.06] text-zinc-500'
                          }`}
                        >
                          {idx + 1}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3.5">
                    <a
                      href={app.playWebUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#a4a4ab] hover:text-emerald-300"
                    >
                      {t.marketplace.openPlayWeb}
                      <ExternalLink className="h-3 w-3" />
                    </a>

                    {checkedInToday ? (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.marketplace.checkedInToday}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onCheckin(app.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-[#0b0b0c] hover:bg-emerald-300"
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
        <h2 className="text-lg font-semibold tracking-tight text-white">
          {t.dashboard.myAppsTitle}
        </h2>

        {myApps.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-white/[0.12] bg-[#151517]/50 p-10 text-center">
            <p className="text-sm text-[#a4a4ab]">{t.dashboard.myAppsEmpty}</p>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-[#0b0b0c] hover:bg-zinc-200"
            >
              <Plus className="h-4 w-4" />
              {t.dashboard.submitNewBtn}
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {myApps.map((app) => {
              const ratio = Math.min(100, Math.round((app.testersCount / app.targetTesters) * 100));
              return (
                <SpotlightCard
                  key={app.id}
                  theme="dark"
                  spotlightColor="#8b5cf6"
                  intensity={0.14}
                  className="!rounded-2xl !p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-semibold text-white">{app.name}</h3>
                      <p className="font-mono text-xs text-[#8e8e98]">{app.packageId}</p>
                    </div>
                    <span className="rounded-full border border-violet-400/25 bg-violet-400/10 px-2.5 py-1 font-mono text-xs font-semibold text-violet-200">
                      {app.testersCount} / {app.targetTesters}
                    </span>
                  </div>
                  <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full bg-emerald-400"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between font-mono text-xs text-[#a4a4ab]">
                    <span>
                      {t.marketplace.dayProgress} {app.currentDay}/{app.targetDays}
                    </span>
                    <span>
                      {app.feedbacks.length} {t.marketplace.feedbacks}
                    </span>
                  </div>
                </SpotlightCard>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
