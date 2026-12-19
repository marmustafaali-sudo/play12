import {
  CheckCircle2,
  Check,
  ExternalLink,
  Sparkles,
  Plus,
  Compass,
  Info,
  User,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { TestApp, UserProfile } from '../types';

interface DashboardViewProps {
  t: Translations;
  apps: TestApp[];
  profile: UserProfile;
  todayKey: string;
  onCheckin: (appId: string) => void;
  onUpdateName: (name: string) => void;
  onBrowseApps: () => void;
  onOpenSubmit: () => void;
}

export function DashboardView({
  t,
  apps,
  profile,
  todayKey,
  onCheckin,
  onUpdateName,
  onBrowseApps,
  onOpenSubmit,
}: DashboardViewProps) {
  const joinedApps = apps.filter((app) => Boolean(profile.memberships[app.id]));
  const myApps = apps.filter((app) => app.isOwn);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      {/* Demo Mode Notice */}
      <div className="mb-6 flex items-start gap-2.5 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-xs font-medium text-sky-900">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
        <p>{t.dashboard.demoBanner}</p>
      </div>

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {t.dashboard.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600">{t.dashboard.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
          <User className="h-4 w-4 text-slate-400" />
          <label className="text-xs font-semibold text-slate-500">{t.dashboard.editProfileName}:</label>
          <input
            type="text"
            value={profile.name}
            onChange={(e) => onUpdateName(e.target.value)}
            className="w-32 bg-transparent text-xs font-bold text-slate-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Karma Overview Card */}
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-5 md:col-span-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700">
            <Sparkles className="h-4 w-4 text-amber-500" />
            {t.dashboard.karmaCardTitle}
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold text-slate-900">{profile.karma}</span>
            <span className="text-sm font-bold text-amber-700">{t.nav.karmaLabel}</span>
          </div>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-600">
            {t.dashboard.karmaCardDesc}
          </p>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5">
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.dashboard.testingQueueTitle.split('(')[0]}</span>
              <span className="font-extrabold text-slate-900">{joinedApps.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">{t.dashboard.myAppsTitle}</span>
              <span className="font-extrabold text-slate-900">{myApps.length}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={onBrowseApps}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
            >
              <Compass className="h-3.5 w-3.5" />
              {t.dashboard.browseAppsBtn}
            </button>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-bold text-white hover:bg-emerald-700"
            >
              <Plus className="h-3.5 w-3.5" />
              {t.dashboard.submitNewBtn}
            </button>
          </div>
        </div>
      </div>

      {/* Testing Queue (14-Day Streaks) */}
      <div className="mt-8">
        <h2 className="text-lg font-extrabold text-slate-900">{t.dashboard.testingQueueTitle}</h2>

        {joinedApps.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-600">{t.dashboard.testingQueueEmpty}</p>
            <button
              type="button"
              onClick={onBrowseApps}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-600"
            >
              <Compass className="h-4 w-4" />
              {t.dashboard.browseAppsBtn}
            </button>
          </div>
        ) : (
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {joinedApps.map((app) => {
              const membership = profile.memberships[app.id];
              const checkedInToday = membership.checkinDates.includes(todayKey);

              return (
                <div
                  key={app.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{app.name}</h3>
                      <p className="font-mono text-xs text-slate-500">{app.packageId}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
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
                          className={`flex h-7 items-center justify-center rounded-md text-[10px] font-bold ${
                            done
                              ? 'bg-emerald-500 text-white'
                              : idx === membership.daysCompleted
                                ? 'border border-dashed border-emerald-400 bg-emerald-50 text-emerald-700'
                                : 'bg-slate-100 text-slate-400'
                          }`}
                        >
                          {idx + 1}
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
                    <div className="flex items-center gap-2">
                      <a
                        href={app.playWebUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-emerald-700"
                      >
                        {t.marketplace.openPlayWeb}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>

                    {checkedInToday ? (
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t.marketplace.checkedInToday}
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onCheckin(app.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {t.marketplace.checkinToday}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* My Submitted Apps */}
      <div className="mt-10">
        <h2 className="text-lg font-extrabold text-slate-900">{t.dashboard.myAppsTitle}</h2>

        {myApps.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm text-slate-600">{t.dashboard.myAppsEmpty}</p>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-emerald-700"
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
                <div
                  key={app.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{app.name}</h3>
                      <p className="font-mono text-xs text-slate-500">{app.packageId}</p>
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700">
                      {app.testersCount} / {app.targetTesters}
                    </span>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${ratio}%` }}
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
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
