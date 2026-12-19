import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Search, SlidersHorizontal, CheckCircle2 } from 'lucide-react';
import { translations } from './i18n';
import { SEED_APPS } from './data/seedApps';
import { getTodayUtcKey, loadInitialLanguage, saveLanguage } from './lib/storage';
import {
  checkinAppTest,
  fetchApps,
  fetchMe,
  joinAppTest,
  loginAccount,
  logoutAccount,
  postAppFeedback,
  registerAccount,
  submitNewApp,
  updateProfileName,
} from './lib/api';
import type {
  AppCategory,
  AuthUser,
  Language,
  NewAppInput,
  TestApp,
  TesterMembership,
} from './types';
import { Navbar, type ActiveTab } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AppCard } from './components/AppCard';
import { SubmitAppModal } from './components/SubmitAppModal';
import { AuthModal } from './components/AuthModal';
import { DashboardView } from './components/DashboardView';
import { GuideView } from './components/GuideView';
import ClickSpark from './components/reactbits/ClickSpark';
import SpotlightCard from './components/reactbits/SpotlightCard';

type StatusFilter = 'all' | 'needs' | 'reached';
const ALL_CATEGORIES: AppCategory[] = [
  'games',
  'tools',
  'productivity',
  'education',
  'lifestyle',
  'finance',
];

const STEP_GLOWS = ['#34d399', '#38bdf8', '#a78bfa'];

export function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [activeTab, setActiveTab] = useState<ActiveTab>('apps');
  const [apps, setApps] = useState<TestApp[]>([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [memberships, setMemberships] = useState<Record<string, TesterMembership>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | AppCategory>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const marketplaceRef = useRef<HTMLElement | null>(null);
  const todayKey = getTodayUtcKey();
  const t = translations[lang];

  useEffect(() => {
    saveLanguage(lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((curr) => (curr === message ? null : curr));
    }, 3400);
  }, []);

  const refreshData = useCallback(async () => {
    try {
      const [appsRes, meRes] = await Promise.all([fetchApps(), fetchMe()]);
      setApps(appsRes.apps);
      setUser(meRes.user);
      setMemberships(meRes.memberships);
    } catch {
      setApps(SEED_APPS);
    } finally {
      setLoadingApps(false);
    }
  }, []);

  useEffect(() => {
    void refreshData();
  }, [refreshData]);

  const requireAuth = (): boolean => {
    if (!user) {
      setIsAuthOpen(true);
      showToast(t.auth.signInRequired);
      return false;
    }
    return true;
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  const handleLogin = async (email: string, password: string) => {
    const res = await loginAccount({ email, password });
    setUser(res.user);
    setMemberships(res.memberships);
    const appsRes = await fetchApps();
    setApps(appsRes.apps);
    showToast(t.auth.signedInAs(res.user.name));
  };

  const handleRegister = async (name: string, email: string, password: string) => {
    const res = await registerAccount({ name, email, password });
    setUser(res.user);
    setMemberships(res.memberships);
    const appsRes = await fetchApps();
    setApps(appsRes.apps);
    showToast(t.auth.signedInAs(res.user.name));
  };

  const handleLogout = async () => {
    await logoutAccount();
    setUser(null);
    setMemberships({});
    setApps((prev) => prev.map((a) => ({ ...a, isOwn: false })));
    showToast(t.auth.signedOut);
  };

  const handleOpenSubmit = () => {
    if (!requireAuth()) return;
    setIsSubmitOpen(true);
  };

  const handleJoinTest = async (appId: string) => {
    if (!requireAuth()) return;
    const target = apps.find((a) => a.id === appId);
    if (!target || memberships[appId]) return;

    try {
      const res = await joinAppTest(appId);
      setUser((prev) => (prev ? { ...prev, karma: res.karma } : prev));
      setMemberships((prev) => ({ ...prev, [appId]: res.membership }));
      setApps((prev) =>
        prev.map((app) =>
          app.id === appId ? { ...app, testersCount: res.testersCount } : app
        )
      );
      showToast(t.toast.joinedApp(target.name));
    } catch {
      showToast(t.auth.errors.generic);
    }
  };

  const handleCheckin = async (appId: string) => {
    if (!requireAuth()) return;
    const target = apps.find((a) => a.id === appId);
    const current = memberships[appId];
    if (!target || !current || current.checkinDates.includes(todayKey)) return;

    try {
      const res = await checkinAppTest(appId);
      setUser((prev) => (prev ? { ...prev, karma: res.karma } : prev));
      setMemberships((prev) => ({ ...prev, [appId]: res.membership }));
      showToast(t.toast.checkedIn(target.name));
    } catch {
      showToast(t.auth.errors.generic);
    }
  };

  const handleAddFeedback = async (appId: string, text: string, device: string) => {
    if (!requireAuth()) return;
    try {
      const res = await postAppFeedback(appId, text, device);
      setApps((prev) =>
        prev.map((app) =>
          app.id === appId
            ? { ...app, feedbacks: [res.feedback, ...app.feedbacks] }
            : app
        )
      );
      showToast(t.toast.feedbackAdded);
    } catch {
      showToast(t.auth.errors.generic);
    }
  };

  const handleSubmitApp = async (input: NewAppInput) => {
    if (!requireAuth()) return;
    try {
      const res = await submitNewApp(input);
      setApps((prev) => [res.app, ...prev]);
      setIsSubmitOpen(false);
      setActiveTab('apps');
      showToast(t.toast.appSubmitted(res.app.name));
    } catch {
      showToast(t.auth.errors.generic);
    }
  };

  const handleSaveName = async (name: string) => {
    const res = await updateProfileName(name);
    setUser(res.user);
    showToast(t.dashboard.nameSaved);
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

  const testingCount = Object.keys(memberships).length;

  return (
    <ClickSpark
      sparkColor={['#34d399', '#a78bfa', '#ffffff']}
      sparkSize={9}
      sparkRadius={18}
      sparkCount={8}
      duration={380}
      className="min-h-screen"
    >
      <div className="flex min-h-screen flex-col bg-[#0b0b0c] text-[#fafafa]">
        <Navbar
          t={t}
          lang={lang}
          activeTab={activeTab}
          user={user}
          testingCount={testingCount}
          onSelectTab={setActiveTab}
          onToggleLang={handleToggleLang}
          onOpenSubmit={handleOpenSubmit}
          onOpenAuth={() => setIsAuthOpen(true)}
          onLogout={() => void handleLogout()}
        />

        <main className="flex-1">
          {activeTab === 'apps' && (
            <>
              <HeroSection
                t={t}
                lang={lang}
                totalApps={apps.length}
                totalTesters={totalTesters}
                onOpenSubmit={handleOpenSubmit}
                onScrollToApps={() =>
                  marketplaceRef.current?.scrollIntoView({ behavior: 'smooth' })
                }
              />

              {/* How It Works — React Bits Bento Spotlight Row */}
              <section className="mx-auto max-w-[1276px] px-4 py-12 sm:px-6">
                <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
                  <h2 className="rb-heading max-w-xl text-3xl font-medium text-white sm:text-4xl">
                    {t.howItWorks.title}
                  </h2>
                  <p className="max-w-md text-sm leading-relaxed text-[#a4a4ab]">
                    {t.howItWorks.subtitle}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {t.howItWorks.steps.map((item, idx) => (
                    <SpotlightCard
                      key={item.step}
                      theme="dark"
                      spotlightColor={STEP_GLOWS[idx] ?? '#34d399'}
                      intensity={0.15}
                      className="!rounded-2xl !p-6"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] font-mono text-xs font-semibold text-emerald-300">
                        {item.step}
                      </span>
                      <h3 className="mt-4 text-base font-semibold text-white">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#a4a4ab]">{item.desc}</p>
                    </SpotlightCard>
                  ))}
                </div>
              </section>

              {/* App Exchange Marketplace */}
              <section
                ref={marketplaceRef}
                className="mx-auto max-w-[1276px] border-t border-white/[0.07] px-4 py-14 sm:px-6"
              >
                <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
                  <div>
                    <h2 className="rb-heading text-3xl font-medium text-white sm:text-4xl">
                      {t.marketplace.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#a4a4ab]">{t.marketplace.subtitle}</p>
                  </div>

                  {/* Status Filter Pills */}
                  <div className="inline-flex self-start rounded-full border border-white/[0.09] bg-[#151517] p-1">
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
                        className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          statusFilter === value
                            ? 'bg-white text-[#0b0b0c]'
                            : 'text-[#a4a4ab] hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search & Category Bar */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t.marketplace.searchPlaceholder}
                      className="w-full rounded-xl border border-white/[0.09] bg-[#151517] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-400/50 focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="h-4 w-4 text-zinc-500" />
                    <select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value as 'all' | AppCategory)}
                      className="rounded-xl border border-white/[0.09] bg-[#151517] px-3.5 py-2.5 text-sm font-medium text-zinc-200 focus:border-emerald-400/50 focus:outline-none"
                    >
                      <option value="all" className="bg-[#151517]">
                        {t.marketplace.allCategories}
                      </option>
                      {ALL_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat} className="bg-[#151517]">
                          {t.categories[cat]}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Cards Grid */}
                {loadingApps ? (
                  <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="h-72 animate-pulse rounded-2xl border border-white/[0.07] bg-[#151517] p-5"
                      />
                    ))}
                  </div>
                ) : filteredApps.length === 0 ? (
                  <div className="mt-8 rounded-2xl border border-dashed border-white/[0.12] bg-[#151517]/50 p-12 text-center text-sm text-[#a4a4ab]">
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
                        membership={memberships[app.id]}
                        todayKey={todayKey}
                        onJoinTest={(id) => void handleJoinTest(id)}
                        onCheckin={(id) => void handleCheckin(id)}
                        onAddFeedback={(id, text, device) => void handleAddFeedback(id, text, device)}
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
              user={user}
              memberships={memberships}
              todayKey={todayKey}
              onCheckin={(id) => void handleCheckin(id)}
              onSaveName={handleSaveName}
              onBrowseApps={() => setActiveTab('apps')}
              onOpenSubmit={handleOpenSubmit}
              onOpenAuth={() => setIsAuthOpen(true)}
            />
          )}

          {activeTab === 'guide' && (
            <GuideView t={t} onOpenSubmit={handleOpenSubmit} />
          )}
        </main>

        <footer className="border-t border-white/[0.07] bg-[#0b0b0c]">
          <div className="mx-auto flex max-w-[1276px] flex-col justify-between gap-4 px-4 py-8 text-xs text-[#8e8e98] sm:flex-row sm:items-center sm:px-6">
            <div>
              <p className="font-semibold text-zinc-200">Play12 — {t.brandTagline}</p>
              <p className="mt-1">{t.footer.desc}</p>
              <p className="mt-1 text-[11px] text-zinc-500">{t.footer.disclaimer}</p>
            </div>
            <div className="shrink-0 text-right font-mono text-[11px] text-zinc-400">
              {t.footer.builtFor} · React Bits UI
            </div>
          </div>
        </footer>

        {isSubmitOpen && (
          <SubmitAppModal
            t={t}
            defaultDeveloperName={user?.name ?? 'Indie Dev'}
            onClose={() => setIsSubmitOpen(false)}
            onSubmit={(input) => void handleSubmitApp(input)}
          />
        )}

        {isAuthOpen && (
          <AuthModal
            t={t}
            onClose={() => setIsAuthOpen(false)}
            onLogin={handleLogin}
            onRegister={handleRegister}
          />
        )}

        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-[#151517]/95 px-4 py-3 text-xs font-semibold text-white shadow-2xl backdrop-blur-md">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span>{toast}</span>
          </div>
        )}
      </div>
    </ClickSpark>
  );
}

export default App;
