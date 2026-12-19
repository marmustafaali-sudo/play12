import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Translations } from '../i18n';
import type { Language, TestApp } from '../types';
import GradientWaves from './reactbits/GradientWaves';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
  apps: TestApp[];
  onOpenSubmit: () => void;
  onScrollToApps: () => void;
}

type WavePresetKey = 'dusk' | 'ocean' | 'silk' | 'aurora';

const WAVE_PRESETS: Record<
  WavePresetKey,
  {
    label: string;
    horizonColor: string;
    waveColor: string;
    crestColor: string;
  }
> = {
  dusk: {
    label: 'Dusk',
    horizonColor: '#1f1635',
    waveColor: '#6d4aff',
    crestColor: '#e4d4ff',
  },
  ocean: {
    label: 'Ocean',
    horizonColor: '#0c2338',
    waveColor: '#2a7fff',
    crestColor: '#cce6ff',
  },
  silk: {
    label: 'Silk',
    horizonColor: '#1c1c20',
    waveColor: '#71717a',
    crestColor: '#f4f4f5',
  },
  aurora: {
    label: 'Aurora',
    horizonColor: '#0a2922',
    waveColor: '#10b981',
    crestColor: '#d1fae5',
  },
};

export function HeroSection({
  t,
  lang,
  apps,
  onOpenSubmit,
  onScrollToApps,
}: HeroSectionProps) {
  const [presetKey, setPresetKey] = useState<WavePresetKey>('dusk');
  const preset = WAVE_PRESETS[presetKey];

  const realTesters = apps.reduce((sum, app) => sum + app.testersCount, 0);
  const needsTestersApps = apps.filter((a) => a.testersCount < a.targetTesters).slice(0, 3);
  const featuredApps = needsTestersApps.length > 0 ? needsTestersApps : apps.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-b border-white/[0.06] bg-[#0b0b0c]">
      {/* Subtle architectural dot field behind top intro (matching reactbits.dev) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-35"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          maskImage: 'linear-gradient(to bottom, black 20%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 20%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1276px] px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-16">
        {/* Centered React Bits HeroIntro */}
        <header className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {/* Two-part lh-chip */}
          <button
            type="button"
            onClick={onScrollToApps}
            className="mb-6 inline-flex h-8 items-center gap-2 rounded-[10px] bg-[#1b1b1c] pl-1 pr-3 text-[13px] font-medium tracking-[-0.01em] text-[#fafafa] transition-colors hover:bg-[#252528]"
          >
            <span className="inline-flex h-6 items-center rounded-[6px] bg-[#fafafa] px-2 text-[11px] font-semibold text-[#0b0b0c]">
              12×14
            </span>
            <span className="text-zinc-300">
              {lang === 'tr'
                ? 'Google Play kapalı test kuralı için karşılıklı topluluk'
                : 'Mutual closed-testing exchange for Google Play'}
            </span>
          </button>

          {/* Pure monochrome Geist display heading */}
          <h1 className="rb-heading text-[38px] font-medium tracking-[-0.045em] text-[#fafafa] sm:text-[54px] lg:text-[62px]">
            {lang === 'tr' ? (
              <>
                12 gerçek deneyici bul,
                <br />
                14 günü birlikte tamamla.
              </>
            ) : (
              <>
                Find 12 real testers,
                <br />
                finish 14 days together.
              </>
            )}
          </h1>

          {/* Concise two-line lede */}
          <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#f8f8f8]/60 sm:text-[17px]">
            {lang === 'tr' ? (
              <>
                Bağımsız Android geliştiricileri birbirinin uygulamasını{' '}
                <strong className="font-medium text-[#fafafa]">14 gün kesintisiz</strong> test eder.{' '}
                Ücretsiz katıl, uygulamanı ekle ve{' '}
                <strong className="font-medium text-[#fafafa]">üretim onayına</strong> hazırlan.
              </>
            ) : (
              <>
                Indie Android developers test each other’s apps for{' '}
                <strong className="font-medium text-[#fafafa]">14 continuous days</strong>. Join
                free, list your opt-in links, and pass{' '}
                <strong className="font-medium text-[#fafafa]">production review</strong>.
              </>
            )}
          </p>

          {/* Clean monochrome primary + ghost actions */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={onScrollToApps}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#fafafa] px-5 text-sm font-medium text-[#0b0b0c] transition-all hover:bg-white active:scale-[0.98]"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenSubmit}
              className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/[0.08] bg-[#1b1b1c] px-5 text-sm font-medium text-[#fafafa] transition-colors hover:bg-[#252528]"
            >
              {t.hero.ctaPrimary}
            </button>
          </div>

          {/* Single understated real live D1 audience line (like lh-audience) */}
          <div className="mt-6 inline-flex items-center gap-2 text-[13px] text-[#f8f8f8]/50">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            <span>
              <strong className="font-medium text-[#fafafa]">{apps.length}</strong>{' '}
              {lang === 'tr' ? 'aktif kapalı test' : 'active closed tests'}
              {' · '}
              <strong className="font-medium text-[#fafafa]">{realTesters}</strong>{' '}
              {lang === 'tr' ? 'kayıtlı deneyici' : 'opted-in testers'}
            </span>
          </div>
        </header>

        {/* Full-width React Bits framed WebGL stage underneath (no AI stat boxes) */}
        <div className="relative mt-12 overflow-hidden rounded-[22px] border border-white/[0.08] bg-[#111113] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]">
          <div className="relative h-[320px] w-full sm:h-[380px]">
            <GradientWaves
              backgroundColor="#0b0b0c"
              horizonColor={preset.horizonColor}
              waveColor={preset.waveColor}
              crestColor={preset.crestColor}
              tilt={40}
              amplitude={1.35}
              swell={14}
              speed={0.42}
              fogDepth={1.35}
              brightness={0.95}
              mouseInteraction={true}
              swellOnClick={true}
            />

            {/* Soft top/bottom vignette for legibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b0c]/90 via-transparent to-[#0b0b0c]/30" />

            {/* Top-left subtle preset switcher (exact React Bits Hero style) */}
            <div className="absolute left-4 top-4 z-10 inline-flex items-center gap-1 rounded-[10px] border border-white/[0.09] bg-[#151517]/80 p-1 backdrop-blur-md">
              {(Object.keys(WAVE_PRESETS) as WavePresetKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setPresetKey(key)}
                  className={`rounded-[7px] px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    presetKey === key
                      ? 'bg-white/[0.12] text-white'
                      : 'text-[#a4a4ab] hover:text-white'
                  }`}
                >
                  {WAVE_PRESETS[key].label}
                </button>
              ))}
            </div>

            {/* Bottom bar: real live D1 queue strip (quiet, editorial, factual) */}
            {featuredApps.length > 0 && (
              <div className="absolute inset-x-4 bottom-4 z-10 grid gap-2 sm:grid-cols-3">
                {featuredApps.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={onScrollToApps}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#151517]/85 px-3.5 py-2.5 text-left backdrop-blur-md transition-colors hover:border-white/[0.16] hover:bg-[#1b1b1e]/90"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[#fafafa]">{app.name}</p>
                      <p className="truncate font-mono text-[11px] text-[#a4a4ab]">
                        {app.packageId}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-white/[0.08] bg-[#0b0b0c]/80 px-2 py-1 font-mono text-[11px] text-zinc-200">
                      {app.testersCount}/{app.targetTesters}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
