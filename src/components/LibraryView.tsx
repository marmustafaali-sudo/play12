import { Lightbulb, Play, Plus, Check, ChevronRight } from 'lucide-react';
import type { AuthUser, Language, TestApp } from '../types';
import { AppIcon } from './AppIcon';

interface LibraryViewProps {
  lang: Language;
  user: AuthUser | null;
  libraryApps: TestApp[];
  onOpenAddModal: () => void;
  onEditApp: (app: TestApp) => void;
  onOpenAuth: () => void;
  onListApp: (appId: string) => void;
}

export function LibraryView({
  lang,
  user,
  libraryApps,
  onOpenAddModal,
  onEditApp,
  onOpenAuth,
  onListApp,
}: LibraryViewProps) {
  const isTr = lang === 'tr';

  return (
    <div className="mx-auto max-w-[680px] px-4 pt-5 pb-28">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {isTr ? 'Kütüphanem' : 'App Library'}
        </h1>
        <button
          type="button"
          onClick={user ? onOpenAddModal : onOpenAuth}
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#4f5bff] text-white shadow-md transition-colors hover:bg-[#5f6aff]"
          aria-label="Add app"
        >
          <Plus className="h-5 w-5" />
        </button>
      </div>

      <p className="mt-2 text-sm text-slate-400">
        {isTr
          ? 'Uygulamalarını buraya ekle, sonra tek tıkla Ana Sayfada listele veya bir 16’lı Gruba katıl.'
          : 'Add your apps here once, then list them on Home or join a 16-dev Pack in one tap.'}
      </p>

      {!user ? (
        <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#181d24] p-7 text-center">
          <p className="text-sm text-slate-300">
            {isTr
              ? 'Kendi uygulamalarını kaydetmek için ücretsiz hesap aç veya giriş yap.'
              : 'Sign in or create a free account to save your Android apps.'}
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-4 inline-flex h-11 items-center justify-center rounded-xl bg-[#4f5bff] px-5 text-sm font-bold text-white hover:bg-[#5f6aff]"
          >
            {isTr ? 'Giriş Yap / Kayıt Ol' : 'Sign In / Sign Up'}
          </button>
        </div>
      ) : libraryApps.length === 0 ? (
        <button
          type="button"
          onClick={onOpenAddModal}
          className="mt-6 flex w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-white/15 bg-[#141920] p-10 text-center hover:bg-[#1a2029]"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4f5bff]/20 text-[#7c85ff]">
            <Plus className="h-6 w-6" />
          </div>
          <p className="text-sm font-bold text-white">
            {isTr ? 'İlk uygulamanı kütüphaneye ekle' : 'Add your first app to Library'}
          </p>
          <p className="text-xs text-slate-400">
            {isTr
              ? 'İkon yükle, adını ve Play Store linkini gir — 10 saniye.'
              : 'Upload icon, enter app name & Play Store link — 10 seconds.'}
          </p>
        </button>
      ) : (
        <div className="mt-5 space-y-2.5">
          {libraryApps.map((app) => (
            <div
              key={app.id}
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#181d24] p-3.5 transition-colors hover:bg-[#1d232c]"
            >
              <button
                type="button"
                onClick={() => onEditApp(app)}
                className="flex min-w-0 flex-1 items-center gap-3.5 text-left"
              >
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
              </button>

              <div className="flex shrink-0 items-center gap-2">
                {app.isListed ? (
                  <span className="inline-flex h-9 items-center gap-1 rounded-xl border border-emerald-400/20 bg-emerald-500/10 px-2.5 text-xs font-semibold text-emerald-300">
                    <Check className="h-3.5 w-3.5" />
                    {isTr ? 'Listede' : 'Listed'}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onListApp(app.id)}
                    className="inline-flex h-9 items-center rounded-xl bg-[#4f5bff] px-3 text-xs font-bold text-white hover:bg-[#5f6aff]"
                  >
                    {isTr ? 'Listele' : 'List'}
                  </button>
                )}

                <a
                  href={app.playWebUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.06] text-slate-300 hover:bg-white/[0.12] hover:text-white"
                  title="Google Play"
                >
                  <Play className="h-4 w-4 fill-current" />
                </a>

                <button
                  type="button"
                  onClick={() => onEditApp(app)}
                  className="text-slate-500 hover:text-white"
                  aria-label="Edit app"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#4f5bff]/20 bg-[#151a28] p-4 text-xs leading-relaxed text-slate-300">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
        <p>
          {isTr
            ? 'Kayıtlı uygulamaların burada durur. Bir uygulamaya dokunarak ikonunu veya bilgilerini düzenleyebilir, Ana Sayfada listeleyebilir veya 16’lı bir Pack’a tek tıkla katılabilirsin.'
            : 'Tap any saved app to edit its icon or details, list it on Home, or drop it into a 16-dev Pack in one tap.'}
        </p>
      </div>
    </div>
  );
}
