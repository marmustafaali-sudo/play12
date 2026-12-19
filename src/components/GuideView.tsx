import { ShieldCheck, CalendarClock, MessageSquareHeart, CheckCircle2, HelpCircle } from 'lucide-react';
import type { Translations } from '../i18n';

interface GuideViewProps {
  t: Translations;
  onOpenSubmit: () => void;
}

const RULE_ICONS = [ShieldCheck, CalendarClock, MessageSquareHeart];

export function GuideView({ t, onOpenSubmit }: GuideViewProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
          {t.guide.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
          {t.guide.subtitle}
        </p>
      </div>

      {/* Core Rules */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.guide.ruleCards.map((card, idx) => {
          const Icon = RULE_ICONS[idx] ?? ShieldCheck;
          return (
            <div
              key={card.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-bold text-slate-900">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{card.desc}</p>
            </div>
          );
        })}
      </div>

      {/* 3-Minute Setup */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-xl font-extrabold">{t.guide.setupTitle}</h2>
          <button
            type="button"
            onClick={onOpenSubmit}
            className="inline-flex items-center justify-center rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-400"
          >
            {t.nav.submitApp}
          </button>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.guide.setupSteps.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-slate-800 bg-slate-950/70 p-4"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <h3 className="text-sm font-bold text-white">{step.title}</h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-10">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold text-slate-900">{t.guide.faqTitle}</h2>
        </div>

        <div className="mt-4 space-y-3">
          {t.guide.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <h3 className="text-sm font-bold text-slate-900 sm:text-base">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
