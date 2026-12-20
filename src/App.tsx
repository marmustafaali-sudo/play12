import { useCallback, useEffect, useMemo, useState } from 'react';
import { Search, Check, CheckCircle2 } from 'lucide-react';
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
import { JoinTestModal } from './components/JoinTestModal';
import { AuthModal } from './components/AuthModal';
import { DashboardView } from './components/DashboardView';
import { GuideView } from './components/GuideView';

type SimpleFilter = 'all' | 'needs';

export function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [activeTab, setActiveTab] = useState<ActiveTab>('apps');
  const [apps, setApps] = useState<TestApp[]>([]);
  const [loadingApps, setLoadingApps] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [memberships, setMemberships] = useState<Record<string, TesterMembership>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<SimpleFilter>('all');
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [joiningApp, setJoiningApp] = useState<TestApp | null>(null);
  const [joinLoading, setJoinLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const todayKey = getTodayUtcKey();
  const t = translations[lang];
  const isTr = lang === 'tr';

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

  const handleStartJoin = (app: TestApp) => {
    if (!requireAuth()) return;
    if (memberships[app.id]) return;
    setJoiningApp(app);
  };

  const handleConfirmJoin = async (appId: string) => {
    const target = apps.find((a) => a.id === appId);
    if (!target) return;

    setJoinLoading(true);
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
    } finally {
      setJoinLoading(false);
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

  const pendingCheckinApps = useMemo(
    () =>
      apps.filter((app) => {
        const m = memberships[app.id];
        return Boolean(m && !m.checkinDates.includes(todayKey));
      }),
    [apps, memberships, todayKey]
  );

  const filteredApps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return apps.filter((app) => {
      if (filterMode === 'needs' && app.testersCount >= app.targetTesters) return false;
      if (!q) return true;
      return (
        app.name.toLowerCase().includes(q) ||
        app.packageId.toLowerCase().includes(q) ||
        app.developerName.toLowerCase().includes(q) ||
        app.descriptionTr.toLowerCase().includes(q) ||
        app.descriptionEn.toLowerCase().includes(q)
      );
    });
  }, [apps, filterMode, searchQuery]);

  const testingCount = Object.keys(memberships).length;

  return (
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
              lang={lang}
              apps={apps}
              onOpenSubmit={handleOpenSubmit}
              onOpenGuide={() => setActiveTab('guide')}
            />

            <section className="mx-auto max-w-[1040px] px-4 py-8 sm:px-6 sm:py-10">
              {/* 1-Click Daily Check-in Strip (Only shown if user has pending check-ins today) */}
              {pendingCheckinApps.length > 0 && (
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-emerald-400/20 bg-emerald-400/[0.06] px-4 py-3">
                  <span className="text-xs font-medium text-emerald-200">
                    {isTr
                      ? `Bugün check-in bekleyen ${pendingCheckinApps.length} uygulaman var:`
                      : `${pendingCheckinApps.length} app(s) waiting for today's check-in:`}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {pendingCheckinApps.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        onClick={() => void handleCheckin(app.id)}
                        className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-emerald-400 px-3 text-xs font-medium text-[#0b0b0c] hover:bg-emerald-300"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {app.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Minimal Search + 2-Tab Filter */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isTr ? 'Uygulama ara...' : 'Search apps...'}
                    className="w-full rounded-[10px] border border-white/[0.08] bg-[#151517] py-2 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-white/25 focus:outline-none"
                  />
                </div>

                <div className="inline-flex self-start rounded-[10px] border border-white/[0.08] bg-[#151517] p-1">
                  <button
                    type="button"
                    onClick={() => setFilterMode('all')}
                    className={`rounded-[7px] px-3 py-1.5 text-xs font-medium transition-colors ${
                      filterMode === 'all'
                        ? 'bg-[#fafafa] text-[#0b0b0c]'
                        : 'text-[#a4a4ab] hover:text-white'
                    }`}
                  >
                    {t.marketplace.filterAll}
                  </button>
                  <button
                    type="button"
                    onClick={() => setFilterMode('needs')}
                    className={`rounded-[7px] px-3 py-1.5 text-xs font-medium transition-colors ${
                      filterMode === 'needs'
                        ? 'bg-[#fafafa] text-[#0b0b0c]'
                        : 'text-[#a4a4ab] hover:text-white'
                    }`}
                  >
                    {isTr ? 'Deneyici Lazım (<12)' : 'Needs Testers (<12)'}
                  </button>
                </div>
              </div>

              {/* Clean App List */}
              {loadingApps ? (
                <div className="mt-5 divide-y divide-white/[0.06] overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#111113]">
                  {Array.from({ length: 4 }).map((_, idx) => (
                    <div key={idx} className="h-20 animate-pulse px-5 py-4" />
                  ))}
                </div>
              ) : filteredApps.length === 0 ? (
                <div className="mt-5 rounded-[16px] border border-dashed border-white/[0.1] bg-[#111113]/40 p-12 text-center text-sm text-[#a4a4ab]">
                  {t.marketplace.emptyState}
                </div>
              ) : (
                <div className="mt-5 divide-y divide-white/[0.06] overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#111113]">
                  {filteredApps.map((app) => (
                    <AppCard
                      key={app.id}
                      app={app}
                      t={t}
                      lang={lang}
                      membership={memberships[app.id]}
                      todayKey={todayKey}
                      onStartJoin={handleStartJoin}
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

      <footer className="border-t border-white/[0.06] bg-[#0b0b0c]">
        <div className="mx-auto flex max-w-[1040px] flex-col justify-between gap-2 px-4 py-6 text-xs text-[#6d6d76] sm:flex-row sm:items-center sm:px-6">
          <p>Play12 — {t.brandTagline}</p>
          <p className="font-mono text-[11px]">{t.footer.builtFor}</p>
        </div>
      </footer>

      {joiningApp && (
        <JoinTestModal
          app={joiningApp}
          lang={lang}
          loading={joinLoading}
          onClose={() => setJoiningApp(null)}
          onConfirmJoin={handleConfirmJoin}
        />
      )}

      {isSubmitOpen && (
        <SubmitAppModal
          t={t}
          lang={lang}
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
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-[10px] border border-white/[0.12] bg-[#151517] px-4 py-3 text-xs font-medium text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 text-emerald-400" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
