import { useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronRight,
  Globe,
  LogIn,
  LogOut,
  PlayCircle,
  CalendarCheck,
  Users,
} from 'lucide-react';
import type { AuthUser, Language, TestApp, TesterMembership } from '../types';

interface ProfileViewProps {
  lang: Language;
  user: AuthUser | null;
  apps: TestApp[];
  libraryCount: number;
  memberships: Record<string, TesterMembership>;
  todayKey: string;
  onOpenAuth: () => void;
  onLogout: () => void;
  onToggleLang: () => void;
  onOpenMyApps: () => void;
  onOpenHowItWorks: () => void;
  onOpenSetupGuide: () => void;
  onCheckin: (appId: string) => void;
}

export function ProfileView({
  lang,
  user,
  apps,
  libraryCount,
  memberships,
  todayKey,
  onOpenAuth,
  onLogout,
  onToggleLang,
  onOpenMyApps,
  onOpenHowItWorks,
  onOpenSetupGuide,
  onCheckin,
}: ProfileViewProps) {
  const [showStreaks, setShowStreaks] = useState(false);
  const isTr = lang === 'tr';

  const joinedApps = apps.filter((a) => Boolean(memberships[a.id]));

  if (!user) {
    return (
      <div className="mx-auto max-w-[680px] px-4 pt-8 pb-28">
        <div className="rounded-3xl border border-white/[0.08] bg-[#181d24] p-7 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-emerald-400/50 bg-[#12161d] text-xl font-extrabold text-white">
            P12
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-white">
            {isTr ? 'Play12 Hesabın' : 'Your Play12 Account'}
          </h1>
          <p className="mx-auto mt-2 max-w-sm text-sm text-slate-400">
            {isTr
              ? 'Ücretsiz hesap aç (+40 Puan hediye), 16’lı Pack gruplarına katıl ve 14 günlük test serilerini takip et.'
              : 'Create a free account (+40 starter points), join 16-dev Packs, and track your 14-day streaks.'}
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-6 inline-flex h-12 items-center gap-2 rounded-2xl bg-[#4f5bff] px-6 text-sm font-bold text-white hover:bg-[#5f6aff]"
          >
            <LogIn className="h-4 w-4" />
            {isTr ? 'Giriş Yap / Hesap Aç' : 'Sign In / Create Account'}
          </button>
        </div>

        <div className="mt-4 space-y-2">
          <button
            type="button"
            onClick={onOpenHowItWorks}
            className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
          >
            <span className="flex items-center gap-3">
              <BookOpen className="h-5 w-5 text-slate-400" />
              {isTr ? 'Nasıl Çalışır?' : 'How It Works'}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-500" />
          </button>

          <button
            type="button"
            onClick={onOpenSetupGuide}
            className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
          >
            <span className="flex items-center gap-3">
              <Users className="h-5 w-5 text-[#7c85ff]" />
              {isTr ? 'Zorunlu Kurulum Rehberi' : 'Mandatory Setup Guide'}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-500" />
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
          >
            <span className="flex items-center gap-3">
              <Globe className="h-5 w-5 text-slate-400" />
              {isTr ? 'Dil: Türkçe → English' : 'Language: English → Türkçe'}
            </span>
            <ChevronRight className="h-4 w-4 text-slate-500" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[680px] px-4 pt-6 pb-28">
      {/* Avatar + Name (matching tc_06_profile.png) */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-emerald-400 bg-[#181d24] text-xl font-extrabold text-white">
          {user.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-extrabold text-white">{user.name}</h1>
          <p className="truncate font-mono text-xs text-slate-400">
            {user.handle} · {user.reputation} RP
          </p>
        </div>
      </div>

      {/* Blue Overview Card */}
      <div className="mt-5 rounded-3xl bg-gradient-to-br from-[#3b4eff] to-[#4f46e5] p-5 text-white shadow-xl">
        <p className="text-sm font-bold text-white/90">{isTr ? 'Özet' : 'Overview'}</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          <div className="rounded-2xl bg-white/15 p-3 text-center">
            <p className="font-mono text-2xl font-extrabold">{user.karma}</p>
            <p className="mt-0.5 text-[11px] text-white/80">{isTr ? 'Puan' : 'Points'}</p>
          </div>
          <div className="rounded-2xl bg-white/15 p-3 text-center">
            <p className="font-mono text-2xl font-extrabold">{user.reputation}</p>
            <p className="mt-0.5 text-[11px] text-white/80">{isTr ? 'Güven (RP)' : 'Trust (RP)'}</p>
          </div>
          <div className="rounded-2xl bg-white/15 p-3 text-center">
            <p className="font-mono text-2xl font-extrabold">{libraryCount}</p>
            <p className="mt-0.5 text-[11px] text-white/80">{isTr ? 'Uygulamam' : 'My Apps'}</p>
          </div>
        </div>
      </div>

      {/* Account Menu */}
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-400">
        {isTr ? 'Hesabınız' : 'Your Account'}
      </p>

      <div className="mt-2.5 space-y-2">
        <button
          type="button"
          onClick={onOpenMyApps}
          className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
        >
          <span className="flex items-center gap-3">
            <PlayCircle className="h-5 w-5 text-slate-400" />
            {isTr ? 'Uygulamalarım' : 'My Apps'}
          </span>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </button>

        <button
          type="button"
          onClick={() => setShowStreaks((v) => !v)}
          className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
        >
          <span className="flex items-center gap-3">
            <CalendarCheck className="h-5 w-5 text-emerald-400" />
            {isTr
              ? `14 Günlük Test Serilerim (${joinedApps.length})`
              : `My 14-Day Streaks (${joinedApps.length})`}
          </span>
          <ChevronRight
            className={`h-4 w-4 text-slate-500 transition-transform ${showStreaks ? 'rotate-90' : ''}`}
          />
        </button>

        {showStreaks && (
          <div className="space-y-2.5 rounded-2xl border border-white/[0.07] bg-[#12161d] p-3.5">
            {joinedApps.length === 0 ? (
              <p className="text-xs text-slate-400">
                {isTr
                  ? 'Henüz test ettiğin uygulama yok. Ana Sayfadan bir uygulamayı seçip başla!'
                  : 'No active tests yet. Pick an app from Home to start!'}
              </p>
            ) : (
              joinedApps.map((app) => {
                const m = memberships[app.id];
                const doneToday = m.checkinDates.includes(todayKey);
                return (
                  <div
                    key={app.id}
                    className="rounded-xl border border-white/[0.07] bg-[#181d24] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-white">{app.name}</span>
                      <span className="font-mono text-xs text-emerald-300">
                        {m.daysCompleted}/14
                      </span>
                    </div>
                    <div className="mt-2.5 grid grid-cols-14 gap-1">
                      {Array.from({ length: 14 }).map((_, i) => (
                        <div
                          key={i}
                          className={`h-5 rounded ${
                            i < m.daysCompleted ? 'bg-emerald-400' : 'bg-white/[0.07]'
                          }`}
                        />
                      ))}
                    </div>
                    {!doneToday && (
                      <button
                        type="button"
                        onClick={() => onCheckin(app.id)}
                        className="mt-2.5 inline-flex items-center gap-1 rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300"
                      >
                        <Check className="h-3.5 w-3.5" />
                        {isTr ? 'Bugün Açtım (+5 Puan)' : 'Check-in Today (+5 Pts)'}
                      </button>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onOpenHowItWorks}
          className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
        >
          <span className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-slate-400" />
            {isTr ? 'Nasıl Çalışır' : 'How It Works'}
          </span>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </button>
      </div>

      {/* App Settings Section (matching 11_profile_bottom.png) */}
      <p className="mt-6 text-xs font-bold uppercase tracking-wider text-slate-400">
        {isTr ? 'Uygulama Ayarları' : 'App Settings'}
      </p>

      <div className="mt-2.5 space-y-2">
        <button
          type="button"
          onClick={onOpenSetupGuide}
          className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-3.5 text-left hover:bg-[#1f2630]"
        >
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-[#7c85ff]" />
            <div>
              <p className="text-sm font-semibold text-white">
                {isTr ? 'Zorunlu Kurulum Rehberi' : 'Mandatory Setup Guide'}
              </p>
              <p
                className={`text-xs font-semibold ${
                  user.setupCompleted ? 'text-emerald-400' : 'text-amber-300'
                }`}
              >
                {user.setupCompleted
                  ? isTr
                    ? 'Kurulum tamamlandı'
                    : 'Setup completed'
                  : isTr
                    ? 'Kurulum bekleniyor (1 kez)'
                    : 'Action required (1 time)'}
              </p>
            </div>
          </div>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          className="flex w-full items-center justify-between rounded-2xl border border-white/[0.07] bg-[#181d24] px-4 py-4 text-left text-sm font-semibold text-white hover:bg-[#1f2630]"
        >
          <span className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-slate-400" />
            {isTr ? 'Dil: Türkçe → English' : 'Language: English → Türkçe'}
          </span>
          <ChevronRight className="h-4 w-4 text-slate-500" />
        </button>

        <div className="pt-3 text-center">
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-full border border-[#4f5bff]/60 px-6 py-2.5 text-sm font-bold text-white hover:bg-[#4f5bff]/15"
          >
            <LogOut className="h-4 w-4" />
            {isTr ? 'Çıkış Yap' : 'Sign Out'}
          </button>
        </div>
      </div>
    </div>
  );
}
