import { Home, Users, Library, User } from 'lucide-react';
import type { Language } from '../types';

export type MainTab = 'home' | 'packs' | 'library' | 'profile';

interface BottomNavProps {
  lang: Language;
  activeTab: MainTab;
  onSelectTab: (tab: MainTab) => void;
}

export function BottomNav({ lang, activeTab, onSelectTab }: BottomNavProps) {
  const isTr = lang === 'tr';

  const items: Array<{ id: MainTab; label: string; Icon: typeof Home }> = [
    { id: 'home', label: isTr ? 'Ana Sayfa' : 'Home', Icon: Home },
    { id: 'packs', label: isTr ? 'Gruplar' : 'Pack', Icon: Users },
    { id: 'library', label: isTr ? 'Kütüphanem' : 'App Library', Icon: Library },
    { id: 'profile', label: isTr ? 'Profil' : 'Profile', Icon: User },
  ];

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.08] bg-[#12161d]/95 backdrop-blur-lg">
      <div className="mx-auto grid max-w-[680px] grid-cols-4 px-2 py-2">
        {items.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className="flex flex-col items-center gap-1 py-0.5 text-center"
            >
              <span
                className={`flex h-8 w-14 items-center justify-center rounded-full transition-colors ${
                  active ? 'bg-[#4f5bff]/25 text-[#7c85ff]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span
                className={`text-[11px] font-medium ${
                  active ? 'text-[#7c85ff]' : 'text-slate-400'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
