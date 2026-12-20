import { ChevronRight, Plus, X } from 'lucide-react';
import type { Language, TestApp } from '../types';
import { AppIcon } from './AppIcon';

interface LibraryPickerSheetProps {
  lang: Language;
  title?: string;
  libraryApps: TestApp[];
  onClose: () => void;
  onAddNew: () => void;
  onSelectApp: (app: TestApp) => void;
}

export function LibraryPickerSheet({
  lang,
  title,
  libraryApps,
  onClose,
  onAddNew,
  onSelectApp,
}: LibraryPickerSheetProps) {
  const isTr = lang === 'tr';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] rounded-t-3xl border border-white/[0.1] bg-[#181d24] p-5 shadow-2xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/15 sm:hidden" />

        <div className="flex items-center justify-between pb-4">
          <h2 className="text-lg font-bold text-white">
            {title || (isTr ? 'Kütüphaneden seç' : 'Select from library')}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/[0.08] hover:text-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] space-y-2 overflow-y-auto">
          {/* Add New App to Library */}
          <button
            type="button"
            onClick={onAddNew}
            className="flex w-full items-center gap-3.5 rounded-2xl border border-dashed border-white/15 bg-[#12161d] p-3.5 text-left transition-colors hover:bg-[#1f2630]"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-slate-200">
              <Plus className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold text-white">
              {isTr ? 'Kütüphaneye yeni uygulama ekle' : 'Add new app to library'}
            </span>
          </button>

          {libraryApps.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => onSelectApp(app)}
              className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#12161d] p-3.5 text-left transition-colors hover:bg-[#1f2630]"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <AppIcon
                  name={app.name}
                  iconUrl={app.iconUrl}
                  accentColor={app.accentColor}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{app.name}</p>
                  <p className="truncate text-xs text-slate-400">{app.developerName}</p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-500" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
