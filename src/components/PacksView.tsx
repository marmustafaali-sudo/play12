import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ExternalLink, Moon, Users } from 'lucide-react';
import type { AuthUser, Language, Pack, TesterMembership } from '../types';
import { AppIcon } from './AppIcon';

interface PacksViewProps {
  lang: Language;
  packs: Pack[];
  user: AuthUser | null;
  memberships: Record<string, TesterMembership>;
  todayKey: string;
  onJoinPackClick: (pack: Pack) => void;
  onCheckinApp: (appId: string) => void;
  onJoinAppTest: (appId: string) => void;
}

export function PacksView({
  lang,
  packs,
  user,
  memberships,
  todayKey,
  onJoinPackClick,
  onCheckinApp,
  onJoinAppTest,
}: PacksViewProps) {
  const [subTab, setSubTab] = useState<'available' | 'mine'>('available');
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const isTr = lang === 'tr';

  const selectedPack = packs.find((p) => p.id === selectedPackId) ?? null;

  const visiblePacks =
    subTab === 'mine' ? packs.filter((p) => p.isUserMember) : packs;

  // Pack Detail Screen
  if (selectedPack) {
    const spotsLeft = Math.max(0, selectedPack.maxSlots - selectedPack.members.length);
    return (
      <div className="mx-auto max-w-[680px] px-4 pt-5 pb-28">
        <button
          type="button"
          onClick={() => setSelectedPackId(null)}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          {isTr ? 'Gruplara Dön' : 'Back to Packs'}
        </button>

        <div className="rounded-3xl bg-gradient-to-br from-[#6d4aff] via-[#5b42f3] to-[#4338ca] p-5 text-white shadow-xl">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold">
            <span className="inline-flex items-center gap-1.5 uppercase tracking-wide text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {selectedPack.status === 'open'
                ? isTr
                  ? 'KATILIMA AÇIK'
                  : 'OPEN TO JOIN'
                : isTr
                  ? `AKTİF · GÜN ${selectedPack.currentDay}/${selectedPack.durationDays}`
                  : `ACTIVE · DAY ${selectedPack.currentDay}/${selectedPack.durationDays}`}
            </span>
            <span className="font-mono font-bold">
              {selectedPack.members.length}/{selectedPack.maxSlots}
            </span>
          </div>

          <h1 className="mt-2 text-2xl font-extrabold">{selectedPack.name}</h1>
          <p className="mt-1 text-xs text-white/80">
            {selectedPack.status === 'open'
              ? isTr
                ? `${spotsLeft} boş yer kaldı. 16 uygulama dolduğunda 16 günlük ortak test başlar.`
                : `${spotsLeft} spots left. 16-day mutual testing starts automatically at 16/16.`
              : isTr
                ? 'Grup doldu! Her gün gruptaki diğer uygulamaları açıp check-in yap.'
                : 'Pack is active! Open fellow apps daily and tap check-in.'}
          </p>

          {selectedPack.status === 'open' && !selectedPack.isUserMember && (
            <button
              type="button"
              onClick={() => onJoinPackClick(selectedPack)}
              className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#ff8a2a] text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#ff9a45]"
            >
              <span>{isTr ? 'Uygulamanla Gruba Katıl' : 'Join Pack with Your App'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}

          {selectedPack.isUserMember && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-semibold text-white">
              <Check className="h-4 w-4 text-emerald-300" />
              {isTr ? 'Bu grupta yerin ayrıldı!' : 'Your app is in this Pack!'}
            </div>
          )}
        </div>

        <h2 className="mt-6 text-sm font-bold text-slate-300">
          {isTr
            ? `Gruptaki Uygulamalar (${selectedPack.members.length}/${selectedPack.maxSlots})`
            : `Apps in this Pack (${selectedPack.members.length}/${selectedPack.maxSlots})`}
        </h2>

        <div className="mt-3 space-y-2.5">
          {selectedPack.members.map((member) => {
            const m = memberships[member.appId];
            const doneToday = Boolean(m?.checkinDates.includes(todayKey));

            return (
              <div
                key={member.appId}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#181d24] p-3.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AppIcon
                    name={member.name}
                    iconUrl={member.iconUrl}
                    accentColor={member.accentColor}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-sm font-bold text-white">{member.name}</p>
                      {member.isOwn && (
                        <span className="rounded bg-indigo-500/25 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-200">
                          {isTr ? 'Senin' : 'Yours'}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-slate-400">{member.developerName}</p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={member.playWebUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-white/10 bg-[#12161d] px-2.5 text-xs font-medium text-slate-200 hover:bg-[#1f2630]"
                  >
                    <span>Play</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>

                  {!member.isOwn &&
                    (doneToday ? (
                      <span className="inline-flex h-8 items-center gap-1 rounded-lg bg-emerald-500/15 px-2.5 text-xs font-semibold text-emerald-300">
                        <Check className="h-3.5 w-3.5" />
                        {m?.daysCompleted}/14
                      </span>
                    ) : m ? (
                      <button
                        type="button"
                        onClick={() => onCheckinApp(member.appId)}
                        className="inline-flex h-8 items-center rounded-lg bg-emerald-400 px-2.5 text-xs font-bold text-slate-950 hover:bg-emerald-300"
                      >
                        {isTr ? 'Açtım' : 'Check-in'}
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onJoinAppTest(member.appId)}
                        className="inline-flex h-8 items-center rounded-lg bg-[#4f5bff] px-2.5 text-xs font-bold text-white hover:bg-[#5f6aff]"
                      >
                        {isTr ? 'Test Et' : 'Test'}
                      </button>
                    ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[680px] px-4 pt-5 pb-28">
      {/* Header matching tc_04_pack.png */}
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {isTr ? 'Gruplar' : 'Packs'}
        </h1>
        <div className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.1] bg-[#181d24] px-4 text-sm font-bold text-white">
          <Moon className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span>{user ? user.karma : 0}</span>
        </div>
      </div>

      {/* 2-Segment Toggle: Mevcut | Gruplarım */}
      <div className="mt-4 grid grid-cols-2 rounded-2xl border border-white/[0.07] bg-[#181d24] p-1">
        <button
          type="button"
          onClick={() => setSubTab('available')}
          className={`h-10 rounded-xl text-sm font-bold transition-colors ${
            subTab === 'available'
              ? 'bg-[#6d4aff] text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {isTr ? 'Mevcut' : 'Available'}
        </button>
        <button
          type="button"
          onClick={() => setSubTab('mine')}
          className={`h-10 rounded-xl text-sm font-bold transition-colors ${
            subTab === 'mine'
              ? 'bg-[#6d4aff] text-white'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          {isTr ? 'Gruplarım' : 'My Packs'}
        </button>
      </div>

      {/* Pack Cards (tc_04_pack.png) */}
      <div className="mt-5 space-y-4">
        {visiblePacks.length === 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-[#181d24] p-8 text-center">
            <p className="text-sm text-slate-300">
              {isTr
                ? 'Henüz bir 16’lı Gruba katılmadın. "Mevcut" sekmesinden açık bir gruba katılabilirsin.'
                : 'You have not joined a Pack yet. Pick an open Pack from the Available tab.'}
            </p>
          </div>
        ) : (
          visiblePacks.map((pack) => (
            <div
              key={pack.id}
              className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#7c3aed] via-[#6344f5] to-[#4f46e5] p-5 text-white shadow-xl"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/90">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {pack.status === 'open'
                      ? isTr
                        ? 'KATILIMA AÇIK'
                        : 'OPEN TO JOIN'
                      : isTr
                        ? `AKTİF · GÜN ${pack.currentDay}/${pack.durationDays}`
                        : `ACTIVE · DAY ${pack.currentDay}/${pack.durationDays}`}
                  </span>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight">{pack.name}</h2>
                </div>
                <div className="text-right">
                  <p className="font-mono text-xl font-extrabold">
                    {pack.members.length}/{pack.maxSlots}
                  </p>
                  <p className="text-[11px] text-white/80">
                    {isTr ? 'uygulama katıldı' : 'apps joined'}
                  </p>
                </div>
              </div>

              {/* 16-Slot Visual Icon Grid */}
              <div className="mt-5 grid grid-cols-8 gap-2 sm:grid-cols-8">
                {Array.from({ length: pack.maxSlots }).map((_, idx) => {
                  const member = pack.members[idx];
                  if (member) {
                    return (
                      <div
                        key={member.appId}
                        title={member.name}
                        className="aspect-square overflow-hidden rounded-xl border border-white/25 bg-black/25 shadow-sm"
                      >
                        {member.iconUrl ? (
                          <img
                            src={member.iconUrl}
                            alt={member.name}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <div
                            className="flex h-full w-full items-center justify-center text-[11px] font-extrabold text-white"
                            style={{ backgroundColor: member.accentColor }}
                          >
                            {member.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <div
                      key={`empty-${idx}`}
                      className="flex aspect-square items-center justify-center rounded-xl border border-dashed border-white/30 bg-white/10 text-white/40"
                    >
                      <Users className="h-3.5 w-3.5" />
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setSelectedPackId(pack.id)}
                className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#ff8a2a] text-sm font-bold text-white shadow-md transition-colors hover:bg-[#ff9a45]"
              >
                <span>{isTr ? 'Grubu İncele' : 'View Pack'}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* How Packs Work Card (tc_04_pack.png bottom card) */}
      <div className="mt-5 rounded-3xl border border-indigo-400/20 bg-[#18162b] p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
          {isTr ? '16’LI GRUP NASIL ÇALIŞIR?' : 'HOW PACKS WORK'}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-200">
          {isTr
            ? '16 geliştirici bir gruba katılır ve 16 gün boyunca birbirlerinin uygulamalarını test eder. Herkes uygulaması için gerçek testçiler alır — bekleme yok, şans yok, sadece takım çalışması.'
            : '16 developers join one Pack and test each other’s apps for 16 days. Everyone gets guaranteed real testers above Google Play’s 12-tester minimum — no waiting, no luck, pure teamwork.'}
        </p>
      </div>
    </div>
  );
}
