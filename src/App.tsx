import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { translations } from './i18n';
import {
  getTodayKey,
  loadApps,
  loadInitialLanguage,
  loadProfile,
  saveApps,
  saveLanguage,
  saveProfile,
} from './lib/storage';
import type { AppCategory, Language, NewAppInput, TestApp, UserProfile } from './types';
import { Navbar, type ActiveTab } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AppCard } from './components/AppCard';
import { SubmitAppModal } from './components/SubmitAppModal';
import { DashboardView } from './components/DashboardView';
import { GuideView } from './components/GuideView';

type StatusFilter = 'all' | 'needs' | 'reached';
const ALL_CATEGORIES: AppCategory[] = [
  'games',
  'tools',
  'productivity',
  'education',
  'lifestyle',
  'finance',
];

export function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [activeTab, setActiveTab] = useState<ActiveTab>('apps');
  const [apps, setApps] = useState<TestApp[]>(loadApps);
  const [profile, setProfile] = useState<UserProfile>(loadProfile);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | AppCategory>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const marketplaceRef = useRef<HTMLElement | null>(null);
  const todayKey = getTodayKey();
  const t = translations[lang];

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    saveApps(apps);
  }, [apps]);

  useEffect(() => {
    saveProfile(profile);
  }, [profile]);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 3400);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  const handleJoinTest = (appId: string) => {
    const target = apps.find((a) => a.id === appId);
    if (!target || profile.memberships[appId]) return;

    setApps((prev) =>
      prev.map((app) =>
        app.id === appId ? { ...app, testersCount: app.testersCount + 1 } : app
      )
    );

    setProfile((prev) => ({
      ...prev,
      karma: prev.karma + target.karmaReward,
      memberships: {
        ...prev.memberships,
        [appId]: {
          appId,
          joinedAt: todayKey,
          daysCompleted: 1,
          checkinDates: [todayKey],
        },
      },
    }));

    showToast(t.toast.joinedApp(target.name));
  };

  const handleCheckin = (appId: string) => {
    const target = apps.find((a) => a.id === appId);
    const current = profile.memberships[appId];
    if (!target || !current || current.checkinDates.includes(todayKey)) return;

    setProfile((prev) => ({
      ...prev,
      karma: prev.karma + 5,
      memberships: {
        ...prev.memberships,
        [appId]: {
          ...current,
          daysCompleted: Math.min(14, current.daysCompleted + 1),
          checkinDates: [...current.checkinDates, todayKey],
        },
      },
    }));

    showToast(t.toast.checkedIn(target.name));
  };

  const handleAddFeedback = (appId: string, text: string, device: string) => {
    const handle =
      '@' +
      (profile.name
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 14) || 'indiedev');

    setApps((prev) =>
      prev.map((app) =>
        app.id === appId
          ? {
              ...app,
              feedbacks: [
                {
                  id: `fb-${Date.now()}`,
                  author: handle,
                  text,
                  device,
                  createdAt: todayKey,
                },
                ...app.feedbacks,
              ],
            }
          : app
      )
    );
    showToast(t.toast.feedbackAdded);
  };

  const handleSubmitApp = (input: NewAppInput) => {
    const handle =
      '@' +
      (input.developerName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .slice(0, 14) || 'indiedev');

    const newApp: TestApp = {
      id: `app-${Date.now()}`,
      name: input.name,
      packageId: input.packageId,
      developerName: input.developerName,
      developerHandle: handle,
      category: input.category,
      descriptionTr: input.descriptionTr,
      descriptionEn: input.descriptionEn,
      googleGroupUrl: input.googleGroupUrl,
      playWebUrl: input.playWebUrl,
      playAndroidUrl: input.playAndroidUrl,
      accentColor: input.accentColor,
      testersCount: 1,
      targetTesters: 12,
      currentDay: 1,
      targetDays: 14,
      karmaReward: 15,
      createdAt: new Date().toISOString(),
      isOwn: true,
      feedbacks: [],
    };

    setApps((prev) => [newApp, ...prev]);
    setIsSubmitOpen(false);
    setActiveTab('apps');
    showToast(t.toast.appSubmitted(newApp.name));
  };

  const handleUpdateName = (name: string) => {
    setProfile((prev) => ({ ...prev, name }));
  };

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      if (categoryFilter !== 'all' && app.category !== categoryFilter) return false;
      if (statusFilter === 'needs' && app.testersCount >= app.targetTesters) return false;
      if (statusFilter === 'reached' && app.testersCount < app.targetTesters) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.packageId.toLowerCase().includes(q) ||
        app.developerName.toLowerCase().includes(q) ||
        app.descriptionTr.toLowerCase().includes(q) ||
        app.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [apps, categoryFilter, statusFilter, searchQuery]);

  const totalTesters = useMemo(
    () => apps.reduce((sum, app) => sum + app.testersCount, 0) + 180,
    [apps]
  );

  const testingCount = Object.keys(profile.memberships).length;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        t={t}
        lang={lang}
        activeTab={activeTab}
        karma={profile.karma}
        testingCount={testingCount}
        onSelectTab={setActiveTab}
        onToggleLang={handleToggleLang}
        onOpenSubmit={() => setIsSubmitOpen(true)}
      />

      <main className="flex-1">
        {activeTab === 'apps' && (
          <>
            <HeroSection
              t={t}
              lang={lang}
              totalApps={apps.length}
              totalTesters={totalTesters}
              onOpenSubmit={() => setIsSubmitOpen(true)}
              onScrollToApps={() =>
                marketplaceRef.current?.scrollIntoView({ behavior: 'smooth' })
              }
            />

            {/* How It Works */}
            <section className="border-b border-slate-200 bg-white">
              <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
                <div className="max-w-2xl">
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    {t.howItWorks.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-600">{t.howItWorks.subtitle}</p>
                </div>

                <div className="mt-7 grid gap-4 md:grid-cols-3">
                  {t.howItWorks.steps.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 font-mono text-xs font-bold text-emerald-400">
                        {item.step}
                      </span>
                      <h3 className="mt-3.5 text-base font-bold text-slate-900">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* App Exchange Marketplace */}
            <section ref={marketplaceRef} className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                <div>
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
                    {t.marketplace.title}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{t.marketplace.subtitle}</p>
                </div>

                {/* Status Filter Pills */}
                <div className="inline-flex self-start rounded-xl border border-slate-200 bg-white p-1">
                  {(
                    [
                      ['all', t.marketplace.filterAll],
                      ['needs', t.marketplace.filterNeedsTesters],
                      ['reached', t.marketplace.filterReached],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => setStatusFilter(value)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                        statusFilter === value
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search & Category Bar */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.marketplace.searchPlaceholder}
                    className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value as 'all' | AppCategory)}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 shadow-2xs focus:border-emerald-500 focus:outline-none"
                  >
                    <option value="all">{t.marketplace.allCategories}</option>
                    {ALL_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {t.categories[cat]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Cards Grid */}
              {filteredApps.length === 0 ? (
                <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center text-sm text-slate-500">
                  {t.marketplace.emptyState}
                </div>
              ) : (
                <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {filteredApps.map((app) => (
                    <AppCard
                      key={app.id}
                      app={app}
                      t={t}
                      lang={lang}
                      membership={profile.memberships[app.id]}
                      todayKey={todayKey}
                      onJoinTest={handleJoinTest}
                      onCheckin={handleCheckin}
                      onAddFeedback={handleAddFeedback}
                    />
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeTab === 'dashboard' && (
          <DashboardView
            t={t}
            apps={apps}
            profile={profile}
            todayKey={todayKey}
            onCheckin={handleCheckin}
            onUpdateName={handleUpdateName}
            onBrowseApps={() => setActiveTab('apps')}
            onOpenSubmit={() => setIsSubmitOpen(true)}
          />
        )}

        {activeTab === 'guide' && (
          <GuideView t={t} onOpenSubmit={() => setIsSubmitOpen(true)} />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 py-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="font-bold text-slate-800">Play12 — {t.brandTagline}</p>
            <p className="mt-1">{t.footer.desc}</p>
            <p className="mt-1 text-[11px] text-slate-400">{t.footer.disclaimer}</p>
          </div>
          <div className="shrink-0 text-right font-medium text-slate-500">{t.footer.builtFor}</div>
        </div>
      </footer>

      {isSubmitOpen && (
        <SubmitAppModal
          t={t}
          defaultDeveloperName={profile.name}
          onClose={() => setIsSubmitOpen(false)}
          onSubmit={handleSubmitApp}
        />
      )}

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-3 text-xs font-bold text-white shadow-xl ring-1 ring-emerald-400/30">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
