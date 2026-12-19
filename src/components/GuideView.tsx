import type { Translations } from '../i18n';

interface GuideViewProps {
  t: Translations;
  onOpenSubmit: () => void;
}

export function GuideView({ t, onOpenSubmit }: GuideViewProps) {
  return (
    <section className="mx-auto max-w-[1060px] px-4 py-14 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="rb-heading text-3xl font-medium text-[#fafafa] sm:text-4xl">
          {t.guide.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-[#a4a4ab] sm:text-base">
          {t.guide.subtitle}
        </p>
      </div>

      {/* Core Rules */}
      <div className="mt-9 grid divide-y divide-white/[0.07] overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#111113] md:grid-cols-3 md:divide-x md:divide-y-0">
        {t.guide.ruleCards.map((card, idx) => (
          <div key={card.title} className="p-6">
            <span className="font-mono text-xs text-[#7c7c85]">0{idx + 1}</span>
            <h2 className="mt-3 text-base font-medium text-[#fafafa]">{card.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#a4a4ab]">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* 3-Minute Setup */}
      <div className="mt-10 rounded-[20px] border border-white/[0.08] bg-[#111113] p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 border-b border-white/[0.07] pb-6 sm:flex-row sm:items-center">
          <h2 className="rb-heading text-2xl font-medium text-[#fafafa]">{t.guide.setupTitle}</h2>
          <button
            type="button"
            onClick={onOpenSubmit}
            className="inline-flex h-10 items-center justify-center rounded-[10px] bg-[#fafafa] px-4 text-xs font-medium text-[#0b0b0c] hover:bg-white"
          >
            {t.nav.submitApp}
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {t.guide.setupSteps.map((step) => (
            <div key={step.title}>
              <h3 className="text-sm font-medium text-[#fafafa]">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-[#a4a4ab]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <div className="mt-12">
        <h2 className="rb-heading text-2xl font-medium text-[#fafafa]">{t.guide.faqTitle}</h2>

        <div className="mt-5 divide-y divide-white/[0.07] overflow-hidden rounded-[18px] border border-white/[0.08] bg-[#111113]">
          {t.guide.faqs.map((faq) => (
            <div key={faq.q} className="p-5 sm:p-6">
              <h3 className="text-sm font-medium text-[#fafafa] sm:text-base">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#a4a4ab]">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
