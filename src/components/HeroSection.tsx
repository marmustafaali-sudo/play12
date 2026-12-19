import { ArrowRight, CheckCircle2, ShieldCheck, Users, CalendarCheck2, Zap } from 'lucide-react';
import type { Translations } from '../i18n';
import type { Language } from '../types';

interface HeroSectionProps {
  t: Translations;
  lang: Language;
  totalApps: number;
  totalTesters: number;
  onOpenSubmit: () => void;
  onScrollToApps: () => void;
}

export function HeroSection({
  t,
  lang,
  totalApps,
  totalTesters,
  onOpenSubmit,
  onScrollToApps,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #10b981 0%, transparent 45%), radial-gradient(circle at 82% 30%, #0ea5e9 0%, transparent 40%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-soft" />
              {t.hero.badge}
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {t.hero.titleStart}
              <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
                {t.hero.titleAccent}
              </span>
              {t.hero.titleEnd}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {t.hero.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenSubmit}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400 active:scale-[0.98]"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={onScrollToApps}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-800"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>

            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-medium text-slate-300 sm:text-sm">
              {t.hero.trustItems.map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Live Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-5 shadow-2xl backdrop-blur">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/20 text-lg font-extrabold text-emerald-400 ring-1 ring-emerald-400/30">
                    KU
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">Kelime Ustası</span>
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-300">
                        14 / 12 ✓
                      </span>
                    </div>
                    <p className="font-mono text-xs text-slate-400">com.alistudio.kelimeustasi</p>
                  </div>
                </div>
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-slate-400">
                      {lang === 'tr' ? '14 Günlük Kapalı Test Serisi' : '14-Day Closed Test Streak'}
                    </span>
                    <span className="font-bold text-emerald-400">11 / 14</span>
                  </div>
                  <div className="grid grid-cols-14 gap-1">
                    {Array.from({ length: 14 }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-6 rounded-md transition-all ${
                          idx < 11
                            ? 'bg-emerald-500 shadow-xs shadow-emerald-500/30'
                            : idx === 11
                              ? 'border border-dashed border-emerald-400 bg-emerald-500/20'
                              : 'bg-slate-800'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Users className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{t.stats.activeApps}</span>
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-white">{totalApps}</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <CalendarCheck2 className="h-3.5 w-3.5 text-sky-400" />
                      <span>{t.stats.activeTesters}</span>
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-white">{totalTesters}+</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <ShieldCheck className="h-3.5 w-3.5 text-amber-400" />
                      <span>{t.stats.streaksCompleted}</span>
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-white">128</p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Zap className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{t.stats.avgDaysTo12}</span>
                    </div>
                    <p className="mt-1 text-xl font-extrabold text-white">
                      {lang === 'tr' ? '~2.4 gün' : '~2.4 days'}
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
