import {
  Globe,
  LayoutDashboard,
  BookOpen,
  Plus,
  Sparkles,
  Compass,
  LogIn,
  LogOut,
} from 'lucide-react';
import type { Translations } from '../i18n';
import type { AuthUser, Language } from '../types';

export type ActiveTab = 'apps' | 'dashboard' | 'guide';

interface NavbarProps {
  t: Translations;
  lang: Language;
  activeTab: ActiveTab;
  user: AuthUser | null;
  testingCount: number;
  onSelectTab: (tab: ActiveTab) => void;
  onToggleLang: () => void;
  onOpenSubmit: () => void;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export function Navbar({
  t,
  lang,
  activeTab,
  user,
  testingCount,
  onSelectTab,
  onToggleLang,
  onOpenSubmit,
  onOpenAuth,
  onLogout,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectTab('apps')}
          className="flex items-center gap-2.5 text-left transition-opacity hover:opacity-90"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 shadow-sm">
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 fill-emerald-400">
              <path d="M6 4.5L20 12L6 19.5V4.5Z" />
            </svg>
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-500 px-1 text-[10px] font-extrabold text-white ring-2 ring-white">
              12
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-extrabold tracking-tight text-slate-900">Play12</span>
              <span className="hidden rounded-md bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-700 sm:inline-block">
                Live
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-500 sm:block">
              {t.brandTagline}
            </p>
          </div>
        </button>

        <nav className="hidden items-center gap-1 rounded-xl bg-slate-100/90 p-1 md:flex">
          <button
            type="button"
            onClick={() => onSelectTab('apps')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
              activeTab === 'apps'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Compass className="h-4 w-4" />
            {t.nav.apps}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
              activeTab === 'dashboard'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            {t.nav.dashboard}
            {testingCount > 0 && (
              <span className="rounded-full bg-emerald-100 px-1.5 py-0.2 text-xs font-bold text-emerald-700">
                {testingCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('guide')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-all ${
              activeTab === 'guide'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            {t.nav.guide}
          </button>
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => onSelectTab('dashboard')}
                className="hidden items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 transition-colors hover:bg-amber-100 sm:flex"
                title={user.handle}
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                <span>{user.karma}</span>
                <span className="font-semibold text-amber-700/80">{t.nav.karmaLabel}</span>
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 hover:text-rose-600"
                title={t.nav.signOut}
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden lg:inline">{t.nav.signOut}</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              <LogIn className="h-3.5 w-3.5 text-emerald-600" />
              <span>{t.nav.signIn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleLang}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-700 transition-colors hover:bg-slate-50"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-slate-500" />
            <span>{lang === 'tr' ? 'TR → EN' : 'EN → TR'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSubmit}
            className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-emerald-700 active:scale-[0.98] sm:text-sm"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{t.nav.submitApp}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="flex items-center justify-around border-t border-slate-100 bg-white px-2 py-1.5 md:hidden">
        <button
          type="button"
          onClick={() => onSelectTab('apps')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            activeTab === 'apps' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          {t.nav.apps}
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            activeTab === 'dashboard' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'
          }`}
        >
          <LayoutDashboard className="h-3.5 w-3.5" />
          {t.nav.dashboard} {user ? `(${user.karma})` : ''}
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('guide')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
            activeTab === 'guide' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          {t.nav.guide}
        </button>
      </div>
    </header>
  );
}
