import { useCallback, useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { translations } from './i18n';
import { getTodayUtcKey, loadInitialLanguage, saveLanguage } from './lib/storage';
import {
  ApiError,
  checkinAppTest,
  completeMandatorySetup,
  completePackTask,
  deleteLibraryApp,
  fetchApps,
  fetchMe,
  fetchPacks,
  joinAppTest,
  joinPack,
  listLibraryApp,
  loginAccount,
  logoutAccount,
  postAppFeedback,
  registerAccount,
  submitNewApp,
  updateLibraryApp,
} from './lib/api';
import type {
  AuthUser,
  Language,
  NewAppInput,
  Pack,
  TestApp,
  TesterMembership,
} from './types';
import { BottomNav, type MainTab } from './components/BottomNav';
import { HomeView } from './components/HomeView';
import { PacksView } from './components/PacksView';
import { LibraryView } from './components/LibraryView';
import { ProfileView } from './components/ProfileView';
import { AppDetailModal } from './components/AppDetailModal';
import { LibraryPickerSheet } from './components/LibraryPickerSheet';
import { SubmitAppModal } from './components/SubmitAppModal';
import { SetupGuideModal } from './components/SetupGuideModal';
import { HowItWorksModal } from './components/HowItWorksModal';
import { MyAppsModal } from './components/MyAppsModal';
import { AuthModal } from './components/AuthModal';

type PickerIntent = { mode: 'list' } | { mode: 'pack'; pack: Pack } | null;

export function App() {
  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [apps, setApps] = useState<TestApp[]>([]);
  const [libraryApps, setLibraryApps] = useState<TestApp[]>([]);
  const [packs, setPacks] = useState<Pack[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [memberships, setMemberships] = useState<Record<string, TesterMembership>>({});
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [pickerIntent, setPickerIntent] = useState<PickerIntent>(null);
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [editingApp, setEditingApp] = useState<TestApp | null>(null);
  const [submitListNow, setSubmitListNow] = useState(true);
  const [pendingPackAfterCreate, setPendingPackAfterCreate] = useState<Pack | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isSetupGuideOpen, setIsSetupGuideOpen] = useState(false);
  const [isHowItWorksOpen, setIsHowItWorksOpen] = useState(false);
  const [isMyAppsOpen, setIsMyAppsOpen] = useState(false);
  const [busyAction, setBusyAction] = useState(false);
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
    }, 3200);
  }, []);

  const refreshAll = useCallback(async () => {
    try {
      const [appsRes, meRes, packsRes] = await Promise.all([
        fetchApps(),
        fetchMe(),
        fetchPacks(),
      ]);
      setApps(appsRes.apps);
      setLibraryApps(appsRes.libraryApps);
      setUser(meRes.user);
      setMemberships(meRes.memberships);
      setPacks(packsRes.packs);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const requireAuth = (): boolean => {
    if (!user) {
      setIsAuthOpen(true);
      showToast(t.auth.signInRequired);
      return false;
    }
    return true;
  };

  const handleToggleLang = () => setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));

  const handleLogin = async (email: string, password: string) => {
    const res = await loginAccount({ email, password });
    setUser(res.user);
    setMemberships(res.memberships);
    await refreshAll();
    showToast(t.auth.signedInAs(res.user.name));
  };

  const handleRegister = async (name: string, email: string, password: string) => {
    const res = await registerAccount({ name, email, password });
    setUser(res.user);
    setMemberships(res.memberships);
    await refreshAll();
    showToast(t.auth.signedInAs(res.user.name));
  };

  const handleLogout = async () => {
    await logoutAccount();
    setUser(null);
    setMemberships({});
    setLibraryApps([]);
    await refreshAll();
    showToast(t.auth.signedOut);
  };

  const handleMarkSetupComplete = async () => {
    if (!requireAuth()) return;
    const res = await completeMandatorySetup();
    setUser(res.user);
    showToast(isTr ? 'Zorunlu kurulum tamamlandı!' : 'Mandatory setup marked complete!');
  };

  const handleJoinAppTest = async (appId: string) => {
    if (!requireAuth()) return;
    setBusyAction(true);
    try {
      const res = await joinAppTest(appId);
      setUser((prev) => (prev ? { ...prev, karma: res.karma } : prev));
      setMemberships((prev) => ({ ...prev, [appId]: res.membership }));
      setApps((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, testersCount: res.testersCount } : a))
      );
      const target = apps.find((a) => a.id === appId);
      showToast(
        isTr
          ? `${target?.name ?? 'Uygulama'} testine katıldın! +20 Puan.`
          : `Joined ${target?.name ?? 'app'}! +20 Points.`
      );
    } catch (err) {
      if (err instanceof ApiError && err.code === 'ALREADY_JOINED') {
        showToast(isTr ? 'Bu teste zaten katıldın.' : 'Already joined.');
      } else {
        showToast(t.auth.errors.generic);
      }
    } finally {
      setBusyAction(false);
    }
  };

  const handleCheckin = async (appId: string) => {
    if (!requireAuth()) return;
    setBusyAction(true);
    try {
      const res = await checkinAppTest(appId);
      setUser((prev) => (prev ? { ...prev, karma: res.karma } : prev));
      setMemberships((prev) => ({ ...prev, [appId]: res.membership }));
      showToast(isTr ? 'Bugünkü check-in kaydedildi! +5 Puan.' : 'Daily check-in saved! +5 Pts.');
    } catch {
      showToast(t.auth.errors.generic);
    } finally {
      setBusyAction(false);
    }
  };

  const handleCompletePackTask = async (packId: string, appId: string) => {
    if (!requireAuth()) return;
    try {
      const res = await completePackTask(packId, appId);
      setUser((prev) =>
        prev ? { ...prev, karma: res.karma, reputation: res.reputation } : prev
      );
      setPacks((prev) =>
        prev.map((p) =>
          p.id === packId
            ? {
                ...p,
                todayCheckedAppIds: res.todayCheckedAppIds,
                totalCheckins: p.totalCheckins + 1,
              }
            : p
        )
      );
      showToast(isTr ? 'Görev tamamlandı! +5 Puan · +1 RP' : 'Task completed! +5 Pts · +1 RP');
    } catch (err) {
      if (err instanceof ApiError && err.code === 'ALREADY_DONE_TODAY') {
        showToast(isTr ? 'Bu görev bugün zaten tamamlandı.' : 'Already done today.');
      } else {
        showToast(t.auth.errors.generic);
      }
    }
  };

  const handleAddFeedback = async (appId: string, text: string, device: string) => {
    if (!requireAuth()) return;
    try {
      const res = await postAppFeedback(appId, text, device);
      setApps((prev) =>
        prev.map((a) => (a.id === appId ? { ...a, feedbacks: [res.feedback, ...a.feedbacks] } : a))
      );
      showToast(t.toast.feedbackAdded);
    } catch {
      showToast(t.auth.errors.generic);
    }
  };

  const handleOpenHomeAddPicker = () => {
    if (!requireAuth()) return;
    setPickerIntent({ mode: 'list' });
  };

  const handleOpenPackJoinPicker = (pack: Pack) => {
    if (!requireAuth()) return;
    setPickerIntent({ mode: 'pack', pack });
  };

  const handlePickFromLibrary = async (app: TestApp) => {
    const intent = pickerIntent;
    setPickerIntent(null);
    if (!intent) return;

    if (intent.mode === 'list') {
      try {
        await listLibraryApp(app.id);
        await refreshAll();
        showToast(
          isTr ? `${app.name} Ana Sayfada listelendi!` : `${app.name} is now listed on Home!`
        );
      } catch {
        showToast(t.auth.errors.generic);
      }
      return;
    }

    if (intent.mode === 'pack') {
      try {
        await joinPack(intent.pack.id, app.id);
        await refreshAll();
        showToast(
          isTr
            ? `${app.name} ile ${intent.pack.name} grubuna katıldın!`
            : `${app.name} joined ${intent.pack.name}!`
        );
      } catch (err) {
        if (err instanceof ApiError && err.code === 'ALREADY_IN_PACK') {
          showToast(isTr ? 'Bu uygulama zaten bu grupta.' : 'This app is already in this Pack.');
        } else if (err instanceof ApiError && err.code === 'PACK_FULL') {
          showToast(isTr ? 'Bu grup doldu.' : 'This Pack is full.');
        } else {
          showToast(t.auth.errors.generic);
        }
      }
    }
  };

  const handleCreateNewApp = async (input: NewAppInput) => {
    const res = await submitNewApp(input);
    const created = res.app;
    setIsSubmitOpen(false);
    setEditingApp(null);

    if (pendingPackAfterCreate) {
      const pack = pendingPackAfterCreate;
      setPendingPackAfterCreate(null);
      try {
        await joinPack(pack.id, created.id);
        await refreshAll();
        showToast(
          isTr
            ? `${created.name} kaydedildi ve ${pack.name} grubuna eklendi!`
            : `${created.name} saved and added to ${pack.name}!`
        );
        return;
      } catch {
        // fallback below
      }
    }

    await refreshAll();
    showToast(
      isTr
        ? `${created.name} kütüphanene eklendi!`
        : `${created.name} saved to your App Library!`
    );
  };

  const handleUpdateApp = async (
    appId: string,
    input: {
      name: string;
      developerName: string;
      packageId: string;
      playWebUrl: string;
      iconUrl: string;
      instructions: string;
      category: string;
    }
  ) => {
    await updateLibraryApp(appId, input);
    setIsSubmitOpen(false);
    setEditingApp(null);
    await refreshAll();
    showToast(isTr ? 'Değişiklikler kaydedildi!' : 'Changes saved!');
  };

  const handleDeleteApp = async (appId: string) => {
    await deleteLibraryApp(appId);
    setIsSubmitOpen(false);
    setEditingApp(null);
    await refreshAll();
    showToast(isTr ? 'Uygulama silindi.' : 'App deleted.');
  };

  const handleListLibraryAppDirect = async (appId: string) => {
    try {
      await listLibraryApp(appId);
      await refreshAll();
      showToast(isTr ? 'Uygulama Ana Sayfada listelendi!' : 'App listed on Home!');
    } catch {
      showToast(t.auth.errors.generic);
    }
  };

  const selectedApp = apps.find((a) => a.id === selectedAppId) ?? null;

  return (
    <div className="min-h-screen bg-[#0f1318] text-slate-100">
      <main>
        {activeTab === 'home' && (
          <HomeView
            lang={lang}
            apps={apps}
            loading={loading}
            user={user}
            memberships={memberships}
            todayKey={todayKey}
            onToggleLang={handleToggleLang}
            onOpenAuth={() => setIsAuthOpen(true)}
            onOpenAddPicker={handleOpenHomeAddPicker}
            onSelectApp={(app) => setSelectedAppId(app.id)}
            onQuickCheckin={(id) => void handleCheckin(id)}
          />
        )}

        {activeTab === 'packs' && (
          <PacksView
            lang={lang}
            packs={packs}
            user={user}
            onJoinPackClick={handleOpenPackJoinPicker}
            onCompletePackTask={handleCompletePackTask}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            lang={lang}
            user={user}
            libraryApps={libraryApps}
            onOpenAddModal={() => {
              setEditingApp(null);
              setSubmitListNow(false);
              setPendingPackAfterCreate(null);
              setIsSubmitOpen(true);
            }}
            onEditApp={(app) => {
              setEditingApp(app);
              setIsSubmitOpen(true);
            }}
            onOpenAuth={() => setIsAuthOpen(true)}
            onListApp={(id) => void handleListLibraryAppDirect(id)}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            lang={lang}
            user={user}
            apps={apps}
            libraryCount={libraryApps.length}
            memberships={memberships}
            todayKey={todayKey}
            onOpenAuth={() => setIsAuthOpen(true)}
            onLogout={() => void handleLogout()}
            onToggleLang={handleToggleLang}
            onOpenMyApps={() => setIsMyAppsOpen(true)}
            onOpenHowItWorks={() => setIsHowItWorksOpen(true)}
            onOpenSetupGuide={() => setIsSetupGuideOpen(true)}
            onCheckin={(id) => void handleCheckin(id)}
          />
        )}
      </main>

      <BottomNav lang={lang} activeTab={activeTab} onSelectTab={setActiveTab} />

      {selectedApp && (
        <AppDetailModal
          app={selectedApp}
          lang={lang}
          membership={memberships[selectedApp.id]}
          todayKey={todayKey}
          busy={busyAction}
          onClose={() => setSelectedAppId(null)}
          onJoinTest={handleJoinAppTest}
          onCheckin={handleCheckin}
          onAddFeedback={handleAddFeedback}
        />
      )}

      {pickerIntent && (
        <LibraryPickerSheet
          lang={lang}
          title={
            pickerIntent.mode === 'pack'
              ? isTr
                ? `${pickerIntent.pack.name} için uygulama seç`
                : `Select app for ${pickerIntent.pack.name}`
              : undefined
          }
          libraryApps={libraryApps}
          onClose={() => setPickerIntent(null)}
          onAddNew={() => {
            const pack = pickerIntent.mode === 'pack' ? pickerIntent.pack : null;
            setPickerIntent(null);
            setEditingApp(null);
            setPendingPackAfterCreate(pack);
            setSubmitListNow(pack === null);
            setIsSubmitOpen(true);
          }}
          onSelectApp={(app) => void handlePickFromLibrary(app)}
        />
      )}

      {isSubmitOpen && (
        <SubmitAppModal
          lang={lang}
          defaultDeveloperName={user?.name ?? 'Indie Dev'}
          listNowByDefault={submitListNow}
          editingApp={editingApp}
          onClose={() => {
            setIsSubmitOpen(false);
            setEditingApp(null);
            setPendingPackAfterCreate(null);
          }}
          onSubmit={handleCreateNewApp}
          onUpdate={handleUpdateApp}
          onDelete={handleDeleteApp}
        />
      )}

      {isSetupGuideOpen && (
        <SetupGuideModal
          lang={lang}
          completed={Boolean(user?.setupCompleted)}
          onClose={() => setIsSetupGuideOpen(false)}
          onMarkComplete={handleMarkSetupComplete}
        />
      )}

      {isHowItWorksOpen && (
        <HowItWorksModal lang={lang} onClose={() => setIsHowItWorksOpen(false)} />
      )}

      {isMyAppsOpen && (
        <MyAppsModal
          lang={lang}
          libraryApps={libraryApps}
          onClose={() => setIsMyAppsOpen(false)}
          onEditApp={(app) => {
            setEditingApp(app);
            setIsSubmitOpen(true);
          }}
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
        <div className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/15 bg-[#181d24] px-4 py-3 text-xs font-semibold text-white shadow-2xl">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="whitespace-nowrap">{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
