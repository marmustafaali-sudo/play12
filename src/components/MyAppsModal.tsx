import { ArrowLeft, ChevronRight, Rocket } from 'lucide-react';
import type { Language, TestApp } from '../types';
import { AppIcon } from './AppIcon';

interface MyAppsModalProps {
  lang: Language;
  libraryApps: TestApp[];
  onClose: () => void;
  onEditApp: (app: TestApp) => void;
}

export function MyAppsModal({
  lang,
  libraryApps,
  onClose,
  onEditApp,
}: MyAppsModalProps) {
  const isTr = lang === 'tr';

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#0f1318]">
      <div className="border-b border-white/[0.07] bg-[#12161d]">
        <div className="mx-auto flex h-14 max-w-[680px] items-center gap-3 px-4">
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:bg-white/[0.06] hover:text-white"
            aria-label="Back"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <h1 className="text-base font-bold text-white">
            {isTr ? 'Uygulamalarım' : 'My Apps'}
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[680px] px-4 py-5 pb-16">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-white">
            <Rocket className="h-4 w-4 text-slate-400" />
            <span>Quick Apps</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-xs text-slate-300">
              {libraryApps.length}
            </span>
          </div>

          {libraryApps.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.07] bg-[#181d24] p-8 text-center text-sm text-slate-400">
              {isTr
                ? 'Henüz kayıtlı uygulaman yok. Kütüphanem sekmesinden ekleyebilirsin.'
                : 'You have not added any apps yet. Add one from App Library.'}
            </div>
          ) : (
            <div className="space-y-2.5">
              {libraryApps.map((app) => (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onEditApp(app);
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#181d24] p-3.5 text-left hover:bg-[#1f2630]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <AppIcon
                      name={app.name}
                      iconUrl={app.iconUrl}
                      accentColor={app.accentColor}
                      size="md"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[15px] font-bold text-white">{app.name}</p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{app.developerName}</p>
                      <span className="mt-1.5 inline-block rounded-md bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                        {isTr ? 'Ücretsiz' : 'Free'}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <ChevronRight className="h-4 w-4 text-slate-500" />
                    <span className="text-xs font-semibold text-slate-300">
                      {app.testersCount} {isTr ? 'Test Eden' : 'Testers'}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
