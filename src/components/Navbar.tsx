import { Globe, LogIn, LogOut, Plus } from 'lucide-react';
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
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#0b0b0c]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1040px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('apps')}
            className="flex items-center gap-2 text-left text-[15px] font-semibold tracking-[-0.02em] text-[#fafafa]"
          >
            <svg viewBox="0 0 20 20" className="h-4 w-4 fill-[#fafafa]">
              <path d="M5 3.5L16.5 10L5 16.5V3.5Z" />
            </svg>
            <span>Play12</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {(
              [
                ['apps', t.nav.apps],
                ['dashboard', t.nav.dashboard],
                ['guide', t.nav.guide],
              ] as const
            ).map(([tab, label]) => (
              <button
                key={tab}
                type="button"
                onClick={() => onSelectTab(tab)}
                className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-[13px] font-medium transition-colors ${
                  activeTab === tab
                    ? 'bg-white/[0.08] text-[#fafafa]'
                    : 'text-[#a4a4ab] hover:text-[#fafafa]'
                }`}
              >
                <span>{label}</span>
                {tab === 'dashboard' && testingCount > 0 && (
                  <span className="font-mono text-[11px] text-[#7c7c85]">{testingCount}</span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => onSelectTab('dashboard')}
                className="hidden items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-xs text-[#a4a4ab] transition-colors hover:bg-white/[0.06] hover:text-[#fafafa] sm:inline-flex"
                title={user.handle}
              >
                <span className="font-medium text-[#fafafa]">{user.name}</span>
                <span className="text-[#52525b]">·</span>
                <span className="font-mono text-zinc-400">{user.karma}</span>
              </button>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex h-8 items-center gap-1 rounded-[8px] px-2 text-xs text-[#a4a4ab] transition-colors hover:bg-white/[0.06] hover:text-[#fafafa]"
                title={t.nav.signOut}
              >
                <LogOut className="h-3.5 w-3.5" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex h-8 items-center gap-1.5 rounded-[8px] px-3 text-xs font-medium text-[#a4a4ab] transition-colors hover:bg-white/[0.06] hover:text-[#fafafa]"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{t.nav.signIn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-white/[0.08] bg-[#151517] px-2.5 text-xs font-medium text-[#d4d4d8] transition-colors hover:bg-[#1e1e21] hover:text-white"
            aria-label="Switch language"
          >
            <Globe className="h-3.5 w-3.5 text-[#7c7c85]" />
            <span>{lang === 'tr' ? 'TR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSubmit}
            className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-[#fafafa] px-3 text-xs font-medium text-[#0b0b0c] transition-colors hover:bg-white"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{t.nav.submitApp}</span>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="flex items-center justify-around border-t border-white/[0.06] px-2 py-1.5 md:hidden">
        {(
          [
            ['apps', t.nav.apps],
            ['dashboard', t.nav.dashboard],
            ['guide', t.nav.guide],
          ] as const
        ).map(([tab, label]) => (
          <button
            key={tab}
            type="button"
            onClick={() => onSelectTab(tab)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium ${
              activeTab === tab ? 'bg-white/[0.08] text-white' : 'text-[#a4a4ab]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </header>
  );
}
