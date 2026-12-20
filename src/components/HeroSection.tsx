import { Plus, BookOpen } from 'lucide-react';
import type { Language, TestApp } from '../types';
import GradientWaves from './reactbits/GradientWaves';

interface HeroSectionProps {
  lang: Language;
  apps: TestApp[];
  onOpenSubmit: () => void;
  onOpenGuide: () => void;
}

export function HeroSection({
  lang,
  apps,
  onOpenSubmit,
  onOpenGuide,
}: HeroSectionProps) {
  const isTr = lang === 'tr';
  const realTesters = apps.reduce((sum, app) => sum + app.testersCount, 0);

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#0b0b0c]">
      {/* Subtle atmospheric React Bits GradientWaves behind compact header */}
      <div className="pointer-events-none absolute inset-0 opacity-45">
        <GradientWaves
          backgroundColor="#0b0b0c"
          horizonColor="#1f1635"
          waveColor="#6d4aff"
          crestColor="#e4d4ff"
          tilt={42}
          amplitude={1.15}
          swell={12}
          speed={0.35}
          fogDepth={1.5}
          brightness={0.85}
          mouseInteraction={true}
          swellOnClick={false}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0c]/55 via-[#0b0b0c]/65 to-[#0b0b0c]" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1040px] px-4 py-12 sm:px-6 sm:py-14">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#a4a4ab]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              {apps.length} {isTr ? 'uygulama' : 'apps'} · {realTesters}{' '}
              {isTr ? 'deneyici' : 'testers'} · Google Play 12×14
            </p>

            <h1 className="rb-heading mt-3 text-3xl font-medium tracking-[-0.04em] text-[#fafafa] sm:text-[42px]">
              {isTr
                ? '12 deneyici bul, 14 günü birlikte bitir.'
                : 'Find 12 testers, finish 14 days together.'}
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-[#b4b4bc] sm:text-[15px]">
              {isTr
                ? 'Aşağıdan bir uygulamaya "Test Et" de veya kendi uygulamanı 20 saniyede ekle.'
                : 'Click "Test" on any app below, or list your own app in 20 seconds.'}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSubmit}
              className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[#fafafa] px-4 text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-white"
            >
              <Plus className="h-4 w-4" />
              {isTr ? 'Uygulamanı Ekle' : 'Submit Your App'}
            </button>
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-white/[0.1] bg-[#151517]/80 px-4 text-sm font-medium text-zinc-200 backdrop-blur-sm transition-colors hover:bg-[#1e1e21] hover:text-white"
            >
              <BookOpen className="h-4 w-4 text-[#a4a4ab]" />
              {isTr ? 'Nasıl Çalışır?' : 'How it works'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
