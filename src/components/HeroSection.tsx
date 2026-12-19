import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck, Users, CalendarCheck2, Zap, Sparkles } from 'lucide-react';
import type { Translations } from '../i18n';
import type { Language } from '../types';
import GradientWaves from './reactbits/GradientWaves';
import ShinyText from './reactbits/ShinyText';
import GradientText from './reactbits/GradientText';
import StarBorder from './reactbits/StarBorder';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
  totalApps: number;
  totalTesters: number;
  onOpenSubmit: () => void;
  onScrollToApps: () => void;
}

type WavePresetKey = 'aurora' | 'dusk' | 'ocean' | 'emerald';

const WAVE_PRESETS: Record<
  WavePresetKey,
  {
    label: string;
    dot: string;
    horizonColor: string;
    waveColor: string;
    crestColor: string;
    gradientText: string[];
    starColor: string;
  }
> = {
  emerald: {
    label: 'Emerald',
    dot: '#34d399',
    horizonColor: '#064e3b',
    waveColor: '#10b981',
    crestColor: '#a7f3d0',
    gradientText: ['#34d399', '#38bdf8', '#a78bfa', '#34d399'],
    starColor: '#34d399',
  },
  dusk: {
    label: 'Dusk',
    dot: '#c4b5fd',
    horizonColor: '#312e81',
    waveColor: '#8b5cf6',
    crestColor: '#f5d0fe',
    gradientText: ['#c4b5fd', '#f9a8d4', '#38bdf8', '#c4b5fd'],
    starColor: '#c4b5fd',
  },
  ocean: {
    label: 'Ocean',
    dot: '#38bdf8',
    horizonColor: '#0c4a6e',
    waveColor: '#0ea5e9',
    crestColor: '#bae6fd',
    gradientText: ['#38bdf8', '#34d399', '#818cf8', '#38bdf8'],
    starColor: '#38bdf8',
  },
  aurora: {
    label: 'Aurora',
    dot: '#f9a8d4',
    horizonColor: '#1e1b4b',
    waveColor: '#ec4899',
    crestColor: '#67e8f9',
    gradientText: ['#f9a8d4', '#c4b5fd', '#34d399', '#f9a8d4'],
    starColor: '#f472b6',
  },
};

export function HeroSection({
  t,
  lang,
  totalApps,
  totalTesters,
  onOpenSubmit,
  onScrollToApps,
}: HeroSectionProps) {
  const [presetKey, setPresetKey] = useState<WavePresetKey>('emerald');
  const preset = WAVE_PRESETS[presetKey];

  return (
    <section className="relative mx-auto max-w-[1276px] px-4 pt-5 pb-10 sm:px-6 sm:pt-7">
      {/* React Bits signature framed interactive WebGL stage */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/[0.09] bg-[#0b0b0c] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.9)]">
        {/* Live WebGL GradientWaves from DavidHDev/react-bits */}
        <div className="pointer-events-none absolute inset-0 opacity-75">
          <GradientWaves
            backgroundColor="#0b0b0c"
            horizonColor={preset.horizonColor}
            waveColor={preset.waveColor}
            crestColor={preset.crestColor}
            tilt={40}
            amplitude={1.4}
            swell={14}
            speed={0.45}
            fogDepth={1.3}
            brightness={0.95}
            mouseInteraction={true}
            swellOnClick={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0b0b0c]/60 via-[#0b0b0c]/45 to-[#0b0b0c]/95" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b0c]/85 via-[#0b0b0c]/30 to-[#0b0b0c]/75" />
        </div>

        <div className="relative z-10 px-6 py-12 sm:px-10 sm:py-16 lg:px-12 lg:py-20">
          {/* Top bar inside stage: announcement pill + live shader preset switcher */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#151517]/80 px-3.5 py-1.5 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <ShinyText
                text={t.hero.badge}
                color="#b4b4bc"
                shineColor="#ffffff"
                speed={3.2}
                className="text-xs font-medium tracking-tight"
              />
            </div>

            <div className="inline-flex items-center gap-1 rounded-full border border-white/[0.1] bg-[#0b0b0c]/70 p-1 backdrop-blur-md">
              {(Object.keys(WAVE_PRESETS) as WavePresetKey[]).map((key) => {
                const item = WAVE_PRESETS[key];
                const active = presetKey === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPresetKey(key)}
                    className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                      active
                        ? 'bg-white/12 text-white'
                        : 'text-[#a4a4ab] hover:text-white'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: item.dot }}
                    />
                    <span className="hidden sm:inline">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h1 className="rb-heading text-4xl font-medium text-white sm:text-5xl lg:text-[56px]">
                {t.hero.titleStart}
                <GradientText
                  colors={preset.gradientText}
                  animationSpeed={5}
                  className="font-semibold"
                >
                  {t.hero.titleAccent}
                </GradientText>
                {t.hero.titleEnd}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b4b4bc] sm:text-lg">
                {t.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <StarBorder
                  as="button"
                  type="button"
                  onClick={onOpenSubmit}
                  color={preset.starColor}
                  trailColor={preset.waveColor}
                  backgroundColor="#151517"
                  textColor="#fafafa"
                  borderColor="rgba(255,255,255,0.12)"
                  duration={4}
                  radius={14}
                  className="px-5 py-3 text-sm font-semibold"
                >
                  <span className="inline-flex items-center gap-2">
                    {t.hero.ctaPrimary}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </StarBorder>

                <button
                  type="button"
                  onClick={onScrollToApps}
                  className="inline-flex items-center gap-2 rounded-[14px] border border-white/[0.12] bg-white/[0.06] px-5 py-3 text-sm font-medium text-white backdrop-blur-md transition-all hover:bg-white/[0.12]"
                >
                  {t.hero.ctaSecondary}
                </button>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-[#b4b4bc] sm:text-sm">
                {t.hero.trustItems.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right-side React Bits frosted telemetry window */}
            <div className="lg:col-span-5">
              <div className="rb-glass rounded-2xl p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.85)]">
                {/* macOS/React Bits style window header */}
                <div className="mb-4 flex items-center justify-between border-b border-white/[0.07] pb-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/15 text-sm font-bold text-emerald-300">
                      KU
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-white">Kelime Ustası</span>
                        <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                          14 / 12 ✓
                        </span>
                      </div>
                      <p className="font-mono text-[11px] text-[#a4a4ab]">
                        com.alistudio.kelimeustasi
                      </p>
                    </div>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-emerald-400" />
                </div>

                {/* 14-day grid */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs">
                    <span className="text-[#a4a4ab]">
                      {lang === 'tr' ? '14 Günlük Kapalı Test Serisi' : '14-Day Closed Test Streak'}
                    </span>
                    <span className="font-mono font-semibold text-emerald-300">11 / 14</span>
                  </div>
                  <div className="grid grid-cols-14 gap-1">
                    {Array.from({ length: 14 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-6 rounded-md transition-all ${
                          idx < 11
                            ? 'bg-emerald-400/90 shadow-[0_0_12px_rgba(52,211,153,0.35)]'
                            : idx === 11
                              ? 'border border-dashed border-emerald-400/70 bg-emerald-400/15'
                              : 'bg-white/[0.06]'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Live metrics */}
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c]/75 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#a4a4ab]">
                      <Users className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{t.stats.activeApps}</span>
                    </div>
                    <p className="mt-1 font-mono text-xl font-semibold text-white">{totalApps}</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c]/75 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#a4a4ab]">
                      <CalendarCheck2 className="h-3.5 w-3.5 text-sky-400" />
                      <span>{t.stats.activeTesters}</span>
                    </div>
                    <p className="mt-1 font-mono text-xl font-semibold text-white">{totalTesters}+</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c]/75 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#a4a4ab]">
                      <ShieldCheck className="h-3.5 w-3.5 text-violet-400" />
                      <span>{t.stats.streaksCompleted}</span>
                    </div>
                    <p className="mt-1 font-mono text-xl font-semibold text-white">128</p>
                  </div>
                  <div className="rounded-xl border border-white/[0.06] bg-[#0b0b0c]/75 p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[#a4a4ab]">
                      <Zap className="h-3.5 w-3.5 text-amber-400" />
                      <span>{t.stats.avgDaysTo12}</span>
                    </div>
                    <p className="mt-1 font-mono text-xl font-semibold text-white">
                      {lang === 'tr' ? '~2.4g' : '~2.4d'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
