import { useMemo, useState } from 'react';
import { ChevronRight, Globe, Moon, Plus, Search, Check, ExternalLink } from 'lucide-react';
import type { AuthUser, Language, TestApp, TesterMembership } from '../types';
import { AppIcon } from './AppIcon';

interface HomeViewProps {
  lang: Language;
  apps: TestApp[];
  loading: boolean;
  user: AuthUser | null;
  memberships: Record<string, TesterMembership>;
  todayKey: string;
  onToggleLang: () => void;
  onOpenAuth: () => void;
  onOpenAddPicker: () => void;
  onSelectApp: (app: TestApp) => void;
  onQuickCheckin: (appId: string) => void;
}

export function HomeView({
  lang,
  apps,
  loading,
  user,
  memberships,
  todayKey,
  onToggleLang,
  onOpenAuth,
  onOpenAddPicker,
  onSelectApp,
  onQuickCheckin,
}: HomeViewProps) {
  const [query, setQuery] = useState('');
  const isTr = lang === 'tr';

  const pendingCheckins = useMemo(
    () =>
      apps.filter((a) => {
        const m = memberships[a.id];
        return Boolean(m && !m.checkinDates.includes(todayKey));
      }),
    [apps, memberships, todayKey]
  );

  const filteredApps = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return apps;
    return apps.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.developerName.toLowerCase().includes(q) ||
        a.packageId.toLowerCase().includes(q)
    );
  }, [apps, query]);

  return (
    <div className="mx-auto max-w-[680px] px-4 pt-5 pb-28">
      {/* Header matching tc_01_home.png */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {isTr ? 'Uygulamalar' : 'Apps'}
        </h1>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#181d24] px-3 text-xs font-semibold text-slate-300 hover:bg-[#1f2630]"
            aria-label="Language"
          >
            <Globe className="h-3.5 w-3.5 text-slate-400" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={user ? undefined : onOpenAuth}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.1] bg-[#181d24] px-4 text-sm font-bold text-white shadow-xs"
            title={isTr ? 'Puanların' : 'Your Points'}
          >
            <Moon className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span>{user ? user.karma : 0}</span>
          </button>
        </div>
      </div>

      <p className="mt-2 text-sm text-slate-400">
        {isTr
          ? 'Puan kazanmak için bu uygulamaları test edin...'
          : 'Test these apps to earn points...'}
      </p>

      {/* Official Shared Google Group Banner (Join once for all apps) */}
      <a
        href="https://groups.google.com/g/play12testerc"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-[#4f5bff]/25 bg-[#151a28] px-4 py-3 text-xs transition-colors hover:border-[#4f5bff]/50 hover:bg-[#1a2133]"
      >
        <div className="min-w-0">
          <p className="font-bold text-white">
            {isTr ? '1. Adım: Ortak Google Grubuna Katıl' : 'Step 1: Join Official Google Group'}
          </p>
          <p className="mt-0.5 truncate font-mono text-[11px] text-slate-400">
            play12testerc@googlegroups.com
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#4f5bff] px-3 py-1.5 font-bold text-white">
          {isTr ? 'Katıl' : 'Join'}
          <ExternalLink className="h-3 w-3" />
        </span>
      </a>

      {/* Search Bar */}
      <div className="relative mt-4">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={isTr ? 'Uygulama ara' : 'Search apps'}
          className="h-12 w-full rounded-full border border-white/[0.07] bg-[#181d24] pl-11 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-[#4f5bff] focus:outline-none"
        />
      </div>

      {/* 1-Click Daily Check-in Strip if user has pending check-ins */}
      {pendingCheckins.length > 0 && (
        <div className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/[0.08] p-3.5">
          <p className="text-xs font-semibold text-emerald-300">
            {isTr
              ? `Bugün tek tıkla check-in yap (+5 Puan):`
              : `1-tap daily check-in (+5 Points):`}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {pendingCheckins.map((app) => (
              <button
                key={app.id}
                type="button"
                onClick={() => onQuickCheckin(app.id)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300"
              >
                <Check className="h-3.5 w-3.5" />
                {app.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Dashed "Add your app to this list" card (tc_01_home.png) */}
      <button
        type="button"
        onClick={onOpenAddPicker}
        className="mt-4 flex w-full items-center justify-between gap-3 rounded-2xl border border-dashed border-white/15 bg-[#141920] p-3.5 text-left transition-colors hover:border-white/25 hover:bg-[#1a2029]"
      >
        <div className="flex items-center gap-3.5">
          <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/[0.06] text-slate-300">
            <Plus className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[15px] font-bold text-white">
              {isTr ? 'Uygulamanı bu listeye ekle' : 'Add your app to this list'}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">
              {isTr
                ? 'Gerçek geliştiriciler tarafından test edilsin'
                : 'Get it tested by real people'}
            </p>
          </div>
        </div>
        <ChevronRight className="h-5 w-5 shrink-0 text-slate-500" />
      </button>

      {/* Clean Vertical App List (Icon + Name + Dev + Points >) */}
      <div className="mt-3 space-y-2.5">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="h-20 animate-pulse rounded-2xl border border-white/[0.06] bg-[#181d24]"
            />
          ))
        ) : filteredApps.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.07] bg-[#181d24] p-8 text-center text-sm text-slate-400">
            {isTr ? 'Aramana uyan uygulama bulunamadı.' : 'No apps found.'}
          </div>
        ) : (
          filteredApps.map((app) => {
            const membership = memberships[app.id];
            const checkedInToday = Boolean(membership?.checkinDates.includes(todayKey));

            return (
              <button
                key={app.id}
                type="button"
                onClick={() => onSelectApp(app)}
                className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#181d24] p-3.5 text-left transition-colors hover:border-white/[0.14] hover:bg-[#1e242d]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <AppIcon
                    name={app.name}
                    iconUrl={app.iconUrl}
                    accentColor={app.accentColor}
                    size="md"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-bold text-white">{app.name}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{app.developerName}</p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col items-end gap-1">
                  <ChevronRight className="h-4 w-4 text-slate-500" />
                  {membership ? (
                    <span
                      className={`text-xs font-semibold ${
                        checkedInToday ? 'text-emerald-400' : 'text-amber-300'
                      }`}
                    >
                      {checkedInToday
                        ? `✓ ${membership.daysCompleted}/14`
                        : isTr
                          ? `Aç (${membership.daysCompleted}/14)`
                          : `Check (${membership.daysCompleted}/14)`}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-slate-200">
                      {app.karmaReward} {isTr ? 'Puan' : 'Pts'}
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
