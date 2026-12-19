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
    <header className="sticky top-0 z-40 border-b border-white/[0.075] bg-[#0b0b0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1276px] items-center justify-between gap-3 px-4 sm:px-6">
        <button
          type="button"
          onClick={() => onSelectTab('apps')}
          className="group flex items-center gap-2.5 text-left"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 bg-[#151517] shadow-inner transition-colors group-hover:border-emerald-400/40">
            <svg viewBox="0 0 24 24" className="h-4 w-4 fill-emerald-400">
              <path d="M6 4.5L20 12L6 19.5V4.5Z" />
            </svg>
            <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-emerald-400 px-1 text-[10px] font-extrabold text-[#0b0b0c] ring-2 ring-[#0b0b0c]">
              12
            </span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base font-semibold tracking-tight text-white">Play12</span>
              <span className="hidden items-center gap-1 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300 sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
                Live D1
              </span>
            </div>
            <p className="hidden text-[11px] text-[#a4a4ab] sm:block">{t.brandTagline}</p>
          </div>
        </button>

        {/* Center Pill Navigation (React Bits style) */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/[0.08] bg-[#151517]/90 p-1 md:flex">
          <button
            type="button"
            onClick={() => onSelectTab('apps')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              activeTab === 'apps'
                ? 'bg-white/[0.11] text-white'
                : 'text-[#a4a4ab] hover:text-white'
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            {t.nav.apps}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('dashboard')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              activeTab === 'dashboard'
                ? 'bg-white/[0.11] text-white'
                : 'text-[#a4a4ab] hover:text-white'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            {t.nav.dashboard}
            {testingCount > 0 && (
              <span className="rounded-full bg-emerald-400/20 px-1.5 py-0.2 text-[11px] font-semibold text-emerald-300">
                {testingCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => onSelectTab('guide')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
              activeTab === 'guide'
                ? 'bg-white/[0.11] text-white'
                : 'text-[#a4a4ab] hover:text-white'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            {t.nav.guide}
          </button>
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => onSelectTab('dashboard')}
                className="hidden items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-400/10 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-400/15 sm:flex"
                title={user.handle}
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>{user.karma}</span>
                <span className="text-amber-300/75">{t.nav.karmaLabel}</span>
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#a4a4ab] transition-colors hover:bg-white/[0.09] hover:text-rose-300"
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
              className="flex items-center gap-1.5 rounded-xl border border-white/[0.09] bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/[0.1]"
            >
              <LogIn className="h-3.5 w-3.5 text-emerald-400" />
              <span>{t.nav.signIn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleLang}
            className="flex items-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.04] px-2.5 py-1.5 text-xs font-medium text-[#d4d4d8] transition-colors hover:bg-white/[0.09] hover:text-white"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#a4a4ab]" />
            <span>{lang === 'tr' ? 'TR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSubmit}
            className="flex items-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-semibold text-[#0b0b0c] transition-all hover:bg-zinc-200 active:scale-[0.98]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.nav.submitApp}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Bar */}
      <div className="flex items-center justify-around border-t border-white/[0.06] bg-[#0b0b0c]/95 px-2 py-1.5 md:hidden">
        <button
          type="button"
          onClick={() => onSelectTab('apps')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            activeTab === 'apps' ? 'bg-white/10 text-white' : 'text-[#a4a4ab]'
          }`}
        >
          <Compass className="h-3.5 w-3.5" />
          {t.nav.apps}
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            activeTab === 'dashboard' ? 'bg-white/10 text-white' : 'text-[#a4a4ab]'
          }`}
        >
          <LayoutDashboard className="h-3.5 w-3.5" />
          {t.nav.dashboard} {user ? `(${user.karma})` : ''}
        </button>
        <button
          type="button"
          onClick={() => onSelectTab('guide')}
          className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium ${
            activeTab === 'guide' ? 'bg-white/10 text-white' : 'text-[#a4a4ab]'
          }`}
        >
          <BookOpen className="h-3.5 w-3.5" />
          {t.nav.guide}
        </button>
      </div>
    </header>
  );
}
