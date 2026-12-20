import { ArrowLeft, Check, Library, Rocket, Target, Trophy, Users } from 'lucide-react';
import type { Language } from '../types';

interface HowItWorksModalProps {
  lang: Language;
  onClose: () => void;
}

export function HowItWorksModal({ lang, onClose }: HowItWorksModalProps) {
  const isTr = lang === 'tr';

  const steps = [
    {
      Icon: Library,
      color: 'bg-violet-500/20 text-violet-300',
      title: isTr ? 'Uygulamanızı ekleyin' : 'Add your app to Library',
      desc: isTr
        ? 'Kütüphanem sekmesinden ikon, uygulama adı ve Play Store linkini bir kez kaydet.'
        : 'Save your icon, app name, and Play Store link once in App Library.',
    },
    {
      Icon: Rocket,
      color: 'bg-amber-500/20 text-amber-300',
      title: isTr ? "Quick Apps'te listeleyin" : 'List on Quick Apps',
      desc: isTr
        ? 'Ana sayfadaki hızlı listeye çıkarak topluluktan puan ve testçi topla.'
        : 'List your app on the Home feed to earn points and attract quick testers.',
    },
    {
      Icon: Users,
      color: 'bg-sky-500/20 text-sky-300',
      title: isTr ? "Bir Pack'a katılın" : 'Join a 16-Dev Pack',
      badge: isTr ? 'Zorunlu' : 'Required',
      desc: isTr
        ? '16 geliştirici aynı gruba girer ve 16 gün boyunca günde en az %70 uygulamayı açıp test eder.'
        : '16 developers join one cohort and test each other’s apps daily for 16 days (stay above 70%).',
    },
    {
      Icon: Trophy,
      color: 'bg-emerald-500/20 text-emerald-300',
      title: isTr ? 'Üretim erişimi' : 'Production Access',
      desc: isTr
        ? '16 gün sonunda 12+ kesintisiz deneyici kuralını tamamlayıp Play Console’dan yayına başvur.'
        : 'Complete 14+ continuous days with 12+ opted-in testers and apply for production in Play Console.',
    },
  ];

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
            {isTr ? 'Nasıl Çalışır' : 'How It Works'}
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-[680px] space-y-5 px-4 py-6 pb-16">
          <div>
            <p className="text-sm text-slate-400">
              {isTr
                ? 'Google Play üretim erişimi rehberiniz'
                : 'Your guide to Google Play production access'}
            </p>
            <div className="mt-4 flex items-center gap-2">
              <Target className="h-5 w-5 text-[#7c85ff]" />
              <h2 className="text-lg font-bold text-white">{isTr ? 'Hedef' : 'The Goal'}</h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {isTr
                ? "Google Play'de yayınlamak için uygulamanızı 14 gün boyunca yüklü tutan en az 12 test kullanıcısına ihtiyacınız var. Play12 bu hedefe 16'lı Pack gruplarıyla güvenle ulaşmanızı sağlar."
                : 'To publish on Google Play, personal accounts need at least 12 testers opted in continuously for 14 days. Play12 gets you there safely through 16-developer Packs.'}
            </p>
          </div>

          {/* Formula Card (matching 09_how_it_works.png) */}
          <div className="rounded-3xl border border-[#4f5bff]/25 bg-[#151a2b] p-5 text-center">
            <p className="text-[11px] font-bold uppercase tracking-widest text-[#7c85ff]">
              {isTr ? 'ÜRETİM ERİŞİMİ GEREKSİNİMİ' : 'PRODUCTION ACCESS REQUIREMENT'}
            </p>
            <div className="mt-4 flex items-center justify-center gap-3 sm:gap-5">
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#222940] font-mono text-2xl font-extrabold text-[#7c85ff]">
                  12
                </div>
                <p className="mt-1.5 text-xs font-medium text-[#7c85ff]">
                  {isTr ? 'Test Kullanıcısı' : 'Testers'}
                </p>
              </div>
              <span className="pb-5 text-lg font-bold text-slate-500">×</span>
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#222940] font-mono text-2xl font-extrabold text-slate-200">
                  14
                </div>
                <p className="mt-1.5 text-xs font-medium text-slate-400">
                  {isTr ? 'Gün' : 'Days'}
                </p>
              </div>
              <span className="pb-5 text-lg font-bold text-slate-500">=</span>
              <div>
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <Check className="h-7 w-7 stroke-[2.5]" />
                </div>
                <p className="mt-1.5 text-xs font-medium text-emerald-400">
                  {isTr ? 'Erişim' : 'Access'}
                </p>
              </div>
            </div>
          </div>

          {/* 4-Step Pipeline */}
          <div className="rounded-3xl border border-white/[0.08] bg-[#181d24] p-5">
            <div className="space-y-5">
              {steps.map(({ Icon, color, title, desc, badge }, idx) => (
                <div key={title} className="relative flex items-start gap-4">
                  {idx < steps.length - 1 && (
                    <span className="absolute left-5 top-11 h-7 w-0.5 bg-white/10" />
                  )}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-white">{title}</h3>
                      {badge && (
                        <span className="rounded-full bg-rose-500/20 px-2.5 py-0.5 text-[10px] font-bold text-rose-300">
                          {badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
