import { ShieldCheck, CalendarClock, MessageSquareHeart, CheckCircle2, HelpCircle } from 'lucide-react';
import type { Translations } from '../i18n';
import SpotlightCard from './reactbits/SpotlightCard';
import StarBorder from './reactbits/StarBorder';

interface GuideViewProps {
  t: Translations;
  onOpenSubmit: () => void;
}

const RULE_ICONS = [ShieldCheck, CalendarClock, MessageSquareHeart];
const RULE_COLORS = ['#34d399', '#38bdf8', '#a78bfa'];

export function GuideView({ t, onOpenSubmit }: GuideViewProps) {
  return (
    <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="rb-heading text-3xl font-medium text-white sm:text-4xl">
          {t.guide.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#a4a4ab] sm:text-base">
          {t.guide.subtitle}
        </p>
      </div>

      {/* Core Rules */}
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.guide.ruleCards.map((card, idx) => {
          const Icon = RULE_ICONS[idx] ?? ShieldCheck;
          const color = RULE_COLORS[idx] ?? '#34d399';
          return (
            <SpotlightCard
              key={card.title}
              theme="dark"
              spotlightColor={color}
              intensity={0.16}
              className="!rounded-2xl !p-6"
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                style={{ color }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="mt-4 text-base font-semibold text-white">{card.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#a4a4ab]">{card.desc}</p>
            </SpotlightCard>
          );
        })}
      </div>

      {/* 3-Minute Setup Window */}
      <div className="mt-10 rounded-3xl border border-white/[0.09] bg-[#151517] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="rb-heading text-2xl font-medium text-white">{t.guide.setupTitle}</h2>
          <StarBorder
            as="button"
            type="button"
            onClick={onOpenSubmit}
            color="#34d399"
            trailColor="#10b981"
            backgroundColor="#0b0b0c"
            textColor="#fafafa"
            borderColor="rgba(255,255,255,0.12)"
            radius={12}
            className="px-4 py-2.5 text-xs font-semibold"
          >
            {t.nav.submitApp}
          </StarBorder>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {t.guide.setupSteps.map((step) => (
            <div
              key={step.title}
              className="rounded-2xl border border-white/[0.07] bg-[#0b0b0c]/90 p-5"
            >
              <div className="flex items-center gap-2 text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <h3 className="text-sm font-semibold text-white">{step.title}</h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#a4a4ab]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-emerald-400" />
          <h2 className="rb-heading text-2xl font-medium text-white">{t.guide.faqTitle}</h2>
        </div>

        <div className="mt-5 space-y-3">
          {t.guide.faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-2xl border border-white/[0.08] bg-[#151517] p-5 transition-colors hover:border-white/[0.14]"
            >
              <h3 className="text-sm font-semibold text-white sm:text-base">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a4a4ab]">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
