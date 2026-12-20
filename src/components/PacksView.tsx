import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  Clock,
  Crown,
  HeartPulse,
  Moon,
  ShieldCheck,
  Swords,
  Target,
  Users,
  Zap,
} from 'lucide-react';
import type { AuthUser, Language, Pack } from '../types';
import { AppIcon } from './AppIcon';

interface PacksViewProps {
  lang: Language;
  packs: Pack[];
  user: AuthUser | null;
  onJoinPackClick: (pack: Pack) => void;
  onCompletePackTask: (packId: string, appId: string) => Promise<void>;
}

function getRemainingUtcTime(isTr: boolean): string {
  const now = new Date();
  const nextMidnight = Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() + 1,
    0,
    0,
    0
  );
  const diffMs = Math.max(0, nextMidnight - now.getTime());
  const hours = Math.floor(diffMs / 3_600_000);
  const mins = Math.floor((diffMs % 3_600_000) / 60_000);
  return isTr ? `${hours}s ${mins}d` : `${hours}h ${mins}m`;
}

export function PacksView({
  lang,
  packs,
  user,
  onJoinPackClick,
  onCompletePackTask,
}: PacksViewProps) {
  const [subTab, setSubTab] = useState<'available' | 'mine'>('available');
  const [selectedPackId, setSelectedPackId] = useState<string | null>(null);
  const [detailPanel, setDetailPanel] = useState<'tasks' | 'members' | 'stats'>('tasks');
  const [countdown, setCountdown] = useState(() => getRemainingUtcTime(lang === 'tr'));
  const [busyAppId, setBusyAppId] = useState<string | null>(null);

  const isTr = lang === 'tr';

  useEffect(() => {
    setCountdown(getRemainingUtcTime(isTr));
    const timer = window.setInterval(() => {
      setCountdown(getRemainingUtcTime(isTr));
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [isTr]);

  const selectedPack = packs.find((p) => p.id === selectedPackId) ?? null;
  const visiblePacks = subTab === 'mine' ? packs.filter((p) => p.isUserMember) : packs;

  // Active / Detailed Pack Screen — "The Hunt" (matches 12_active_pack_detail.png & 13_active_pack_scroll.png)
  if (selectedPack) {
    const fellowApps = selectedPack.members.filter((m) => !m.isOwn);
    const totalTasks = fellowApps.length;
    const checkedSet = new Set(selectedPack.todayCheckedAppIds);
    const completedApps = fellowApps.filter((m) => checkedSet.has(m.appId));
    const remainingApps = fellowApps.filter((m) => !checkedSet.has(m.appId));
    const doneCount = completedApps.length;
    const pct = totalTasks > 0 ? Math.round((doneCount / totalTasks) * 100) : 0;
    const safe70 = pct >= 70;
    const displayDay = Math.max(1, selectedPack.currentDay || 1);
    const daysLeft = Math.max(0, selectedPack.durationDays - displayDay);
    const reputation = user?.reputation ?? 100;
    const strikes = user?.strikes ?? 0;

    const handleOpenTask = async (appId: string, playUrl: string) => {
      window.open(playUrl, '_blank', 'noopener,noreferrer');
      setBusyAppId(appId);
      try {
        await onCompletePackTask(selectedPack.id, appId);
      } finally {
        setBusyAppId(null);
      }
    };

    return (
      <div className="mx-auto max-w-[680px] px-4 pt-4 pb-28">
        {/* Top Bar */}
        <div className="mb-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setSelectedPackId(null);
              setDetailPanel('tasks');
            }}
            className="inline-flex items-center gap-2 text-base font-bold text-white hover:text-slate-200"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="truncate">{selectedPack.name}</span>
          </button>

          <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs font-bold text-slate-200">
            {selectedPack.members.length}/{selectedPack.maxSlots}
          </span>
        </div>

        {/* Reputation Card (matches 12_active_pack_detail.png top card) */}
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/25 bg-[#12221b] px-4 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-400">
                {isTr ? 'Güven Puanı' : 'Reputation'}
              </p>
              <p className="text-sm font-bold text-white">
                {isTr ? 'Güvenilir' : 'Reliable'} · {reputation} RP
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold text-emerald-400">
            {strikes === 0
              ? isTr
                ? '0 Uyarı'
                : '0 Strikes'
              : isTr
                ? `${strikes} Uyarı`
                : `${strikes} Strike(s)`}
          </span>
        </div>

        {/* Teal-Cyan "The Hunt" Banner (matches 12_active_pack_detail.png) */}
        <div className="mt-3.5 rounded-3xl bg-gradient-to-br from-[#06b6d4] via-[#0ea5e9] to-[#0284c7] p-5 text-white shadow-xl">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold">
              <Zap className="h-4 w-4 fill-white" />
              {selectedPack.status === 'open'
                ? isTr
                  ? 'Toplanma & Günlük Test'
                  : 'Gathering & Daily Hunt'
                : isTr
                  ? 'Günlük Görevler (The Hunt)'
                  : 'The Hunt'}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-black/20 px-3 py-1 font-mono text-xs font-bold text-amber-200">
              <Clock className="h-3.5 w-3.5" />
              {countdown}
            </span>
          </div>

          <div className="mt-2.5 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight">
              {isTr ? `Gün ${displayDay}` : `Day ${displayDay}`}
            </span>
            <span className="text-base font-medium text-white/80">
              {isTr ? `/ ${selectedPack.durationDays}` : `of ${selectedPack.durationDays}`}
            </span>
          </div>

          {/* 16-segment bar */}
          <div className="mt-3.5 grid grid-cols-16 gap-1">
            {Array.from({ length: selectedPack.durationDays }).map((_, i) => (
              <div
                key={i}
                className={`h-2 rounded-full ${
                  i < displayDay ? 'bg-white' : 'bg-white/25'
                }`}
              />
            ))}
          </div>

          <div className="mt-2 flex items-center justify-between text-xs font-medium text-white/85">
            <span>
              {selectedPack.status === 'open'
                ? isTr
                  ? `${selectedPack.members.length}/${selectedPack.maxSlots} üye`
                  : `${selectedPack.members.length}/${selectedPack.maxSlots} joined`
                : isTr
                  ? 'Başladı'
                  : 'Started'}
            </span>
            <span>
              {isTr ? `${daysLeft} gün kaldı` : `${daysLeft} days left`}
            </span>
          </div>
        </div>

        {/* Join CTA if Pack is open and user isn't in it yet */}
        {selectedPack.status === 'open' && !selectedPack.isUserMember && (
          <button
            type="button"
            onClick={() => onJoinPackClick(selectedPack)}
            className="mt-3.5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[#ff8a2a] text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#ff9a45]"
          >
            <span>{isTr ? 'Uygulamanla Bu Gruba Katıl' : 'Join This Pack with Your App'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {/* Two Quick Toggle Cards: Üyeler | İstatistikler */}
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setDetailPanel((p) => (p === 'members' ? 'tasks' : 'members'))}
            className={`rounded-2xl border p-4 text-left transition-colors ${
              detailPanel === 'members'
                ? 'border-[#4f5bff] bg-[#1a2033]'
                : 'border-white/[0.07] bg-[#181d24] hover:bg-[#1f2630]'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-300">
              <Users className="h-5 w-5" />
            </div>
            <p className="mt-3 text-base font-bold text-white">{isTr ? 'Üyeler' : 'Members'}</p>
            <p className="text-xs text-slate-400">
              {selectedPack.members.length}/{selectedPack.maxSlots} {isTr ? 'Üye' : 'Members'}
            </p>
          </button>

          <button
            type="button"
            onClick={() => setDetailPanel((p) => (p === 'stats' ? 'tasks' : 'stats'))}
            className={`rounded-2xl border p-4 text-left transition-colors ${
              detailPanel === 'stats'
                ? 'border-amber-400/60 bg-[#241f16]'
                : 'border-white/[0.07] bg-[#181d24] hover:bg-[#1f2630]'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
              <BarChart3 className="h-5 w-5" />
            </div>
            <p className="mt-3 text-base font-bold text-white">
              {isTr ? 'İstatistikler' : 'Insights'}
            </p>
            <p className="text-xs text-slate-400">
              {isTr ? `Bugün %${pct} tamamlandı` : `${pct}% done today`}
            </p>
          </button>
        </div>

        {/* Panel: Stats */}
        {detailPanel === 'stats' && (
          <div className="mt-4 rounded-2xl border border-white/[0.08] bg-[#181d24] p-4">
            <h3 className="text-sm font-bold text-white">
              {isTr ? 'Grup İstatistikleri' : 'Pack Insights'}
            </h3>
            <div className="mt-3 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-xl bg-[#12161d] p-3">
                <p className="font-mono text-xl font-bold text-cyan-400">%{pct}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {isTr ? 'Bugünkü Oran' : 'Today Rate'}
                </p>
              </div>
              <div className="rounded-xl bg-[#12161d] p-3">
                <p className="font-mono text-xl font-bold text-emerald-400">
                  {selectedPack.totalCheckins}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {isTr ? 'Toplam Açılış' : 'Total Opens'}
                </p>
              </div>
              <div className="rounded-xl bg-[#12161d] p-3">
                <p className="font-mono text-xl font-bold text-white">{reputation}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">RP</p>
              </div>
            </div>
          </div>
        )}

        {/* Panel: Members */}
        {detailPanel === 'members' && (
          <div className="mt-4 space-y-2">
            <h3 className="text-sm font-bold text-slate-300">
              {isTr
                ? `Tüm Üyeler (${selectedPack.members.length}/${selectedPack.maxSlots})`
                : `All Members (${selectedPack.members.length}/${selectedPack.maxSlots})`}
            </h3>
            {selectedPack.members.map((member) => (
              <div
                key={member.appId}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#181d24] p-3"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <AppIcon
                    name={member.name}
                    iconUrl={member.iconUrl}
                    accentColor={member.accentColor}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-white">{member.name}</p>
                    <p className="truncate text-xs text-slate-400">{member.developerName}</p>
                  </div>
                </div>
                {member.isOwn && (
                  <span className="rounded-md bg-indigo-500/20 px-2 py-0.5 text-[11px] font-bold text-indigo-300">
                    {isTr ? 'Sen' : 'You'}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Default Panel: YOUR MISSION + Daily Progress + Your Tasks (12 & 13 screenshots) */}
        {detailPanel === 'tasks' && (
          <>
            {/* YOUR MISSION Box */}
            <div className="mt-4 rounded-2xl border border-white/[0.08] border-l-4 border-l-cyan-400 bg-[#141a21] p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                <Target className="h-4 w-4" />
                <span>{isTr ? 'GÜNLÜK GÖREVİN' : 'YOUR MISSION'}</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-sm">
                <li className="flex items-center gap-2.5 text-slate-200">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      doneCount >= totalTasks && totalTasks > 0
                        ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                        : 'border-slate-500'
                    }`}
                  >
                    {doneCount >= totalTasks && totalTasks > 0 && <Check className="h-3 w-3" />}
                  </span>
                  <span>
                    {isTr
                      ? `Bugün uygulamaları aç ve test et (${doneCount}/${totalTasks} tamamlandı)`
                      : `Open & test apps today (${doneCount}/${totalTasks} done)`}
                  </span>
                </li>
                <li className="flex items-center gap-2.5 text-slate-200">
                  <span
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      safe70
                        ? 'border-emerald-400 bg-emerald-400 text-slate-950'
                        : 'border-slate-500'
                    }`}
                  >
                    {safe70 && <Check className="h-3 w-3" />}
                  </span>
                  <span>
                    {isTr
                      ? "Uyarı (strike) almamak için %70'in üzerinde kal"
                      : 'Stay above 70% to avoid a strike'}
                  </span>
                </li>
              </ul>
            </div>

            {/* Daily Progress Bar */}
            <div className="mt-3.5 rounded-2xl border border-white/[0.07] bg-[#181d24] p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-300">
                  {isTr ? 'Günlük İlerleme' : 'Daily Progress'}
                </span>
                <span className="font-mono font-bold text-cyan-400">
                  {doneCount} / {totalTasks}
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    safe70 ? 'bg-emerald-400' : 'bg-cyan-400'
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>

            {/* Your Tasks To-Do List (matching 13_active_pack_scroll.png) */}
            <div className="mt-5">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">
                  {isTr ? 'Görevlerin' : 'Your Tasks'}
                </h2>
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 font-mono text-xs font-bold text-slate-300">
                  {remainingApps.length}
                </span>
              </div>

              {remainingApps.length === 0 ? (
                <div className="mt-3 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-5 text-center text-sm font-semibold text-emerald-300">
                  {isTr
                    ? 'Harika! Bugünkü tüm Pack görevlerini tamamladın.'
                    : 'Awesome! You completed all Pack tasks for today.'}
                </div>
              ) : (
                <div className="mt-3 space-y-2.5">
                  {remainingApps.map((member) => (
                    <button
                      key={member.appId}
                      type="button"
                      disabled={busyAppId === member.appId}
                      onClick={() => void handleOpenTask(member.appId, member.playWebUrl)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#181d24] p-3.5 text-left transition-colors hover:border-cyan-400/35 hover:bg-[#1e252e] disabled:opacity-60"
                    >
                      <div className="flex min-w-0 items-center gap-3.5">
                        <AppIcon
                          name={member.name}
                          iconUrl={member.iconUrl}
                          accentColor={member.accentColor}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-white">
                            {isTr
                              ? `${member.developerName} uygulamasını aç`
                              : `Open ${member.developerName}'s app`}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-slate-400">{member.name}</p>
                        </div>
                      </div>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-cyan-400/40 text-cyan-400">
                        <ChevronRight className="h-4 w-4" />
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {/* Completed Today */}
              {completedApps.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {isTr
                      ? `Bugün Tamamlananlar (${completedApps.length})`
                      : `Completed Today (${completedApps.length})`}
                  </p>
                  <div className="mt-2 space-y-2">
                    {completedApps.map((member) => (
                      <div
                        key={member.appId}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-emerald-500/20 bg-[#131d19] px-3.5 py-2.5 opacity-85"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <AppIcon
                            name={member.name}
                            iconUrl={member.iconUrl}
                            accentColor={member.accentColor}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-white">
                              {member.name}
                            </p>
                            <p className="truncate text-xs text-slate-400">
                              {member.developerName}
                            </p>
                          </div>
                        </div>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                          <Check className="h-4 w-4" />
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[680px] px-4 pt-5 pb-28">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold tracking-tight text-white">
          {isTr ? 'Gruplar' : 'Packs'}
        </h1>
        <div className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.1] bg-[#181d24] px-4 text-sm font-bold text-white">
          <Moon className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span>{user ? user.karma : 0}</span>
        </div>
      </div>

      {/* 2-Segment Toggle: Mevcut | Pack'larım */}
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
            subTab === 'mine' ? 'bg-[#6d4aff] text-white' : 'text-slate-400 hover:text-white'
          }`}
        >
          {isTr ? "Pack'larım" : 'My Packs'}
        </button>
      </div>

      {/* Pack Cards */}
      <div className="mt-5 space-y-4">
        {visiblePacks.length === 0 ? (
          <div className="rounded-3xl border border-white/[0.08] bg-[#181d24] p-8 text-center">
            <p className="text-sm text-slate-300">
              {isTr
                ? 'Henüz bir 16’lı Pack’a katılmadın. "Mevcut" sekmesinden açık bir gruba katılabilirsin.'
                : 'You have not joined a Pack yet. Pick an open Pack from Available.'}
            </p>
          </div>
        ) : (
          visiblePacks.map((pack) => {
            const pctComplete =
              pack.status === 'active'
                ? Math.max(6, Math.round((pack.currentDay / pack.durationDays) * 100))
                : 0;
            return (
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
                          ? 'TEST DEVAM EDİYOR'
                          : 'TEST IN PROGRESS'}
                    </span>
                    <h2 className="mt-1 text-2xl font-extrabold tracking-tight">{pack.name}</h2>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-xl font-extrabold">
                      {pack.status === 'active'
                        ? isTr
                          ? `Gün ${pack.currentDay}`
                          : `Day ${pack.currentDay}`
                        : `${pack.members.length}/${pack.maxSlots}`}
                    </p>
                    <p className="text-[11px] text-white/80">
                      {pack.status === 'active'
                        ? isTr
                          ? `${pack.durationDays} günün`
                          : `of ${pack.durationDays} days`
                        : isTr
                          ? 'uygulama katıldı'
                          : 'apps joined'}
                    </p>
                  </div>
                </div>

                {/* 16-Slot Visual Grid */}
                <div className="mt-5 grid grid-cols-8 gap-2">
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

                {pack.status === 'active' && (
                  <div className="mt-4">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full rounded-full bg-white"
                        style={{ width: `${pctComplete}%` }}
                      />
                    </div>
                    <p className="mt-1.5 text-xs text-white/80">
                      {isTr ? `%${pctComplete} tamamlandı` : `${pctComplete}% completed`}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedPackId(pack.id)}
                  className={`mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-2xl text-sm font-bold text-white transition-colors ${
                    pack.isUserMember
                      ? 'border border-white/30 bg-white/15 hover:bg-white/25'
                      : 'bg-[#ff8a2a] shadow-md hover:bg-[#ff9a45]'
                  }`}
                >
                  <span>
                    {pack.isUserMember
                      ? isTr
                        ? 'Detayları Gör'
                        : 'View Details'
                      : isTr
                        ? 'Grubu İncele'
                        : 'View Pack'}
                  </span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* 4-Phase Journey Card (matches 14_pack_rules_full.png) */}
      <div className="mt-5 rounded-3xl border border-white/[0.08] bg-[#181d24] p-5">
        <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
          {isTr ? '16 GÜNLÜK PACK YOLCULUĞU' : 'THE 16-DAY PACK JOURNEY'}
        </p>
        <div className="mt-4 space-y-4">
          {[
            {
              Icon: Moon,
              color: 'bg-blue-500/20 text-blue-400',
              title: isTr ? '1. Toplanma (The Gathering)' : '1. The Gathering',
              desc: isTr
                ? 'Tüm 16 geliştirici katıldığında test otomatik başlar.'
                : 'Testing starts automatically when all 16 developers join.',
            },
            {
              Icon: Swords,
              color: 'bg-violet-500/20 text-violet-400',
              title: isTr ? '2. Kurulum (Gearing Up)' : '2. Gearing Up',
              desc: isTr
                ? "Pack'taki diğer 15 uygulamayı telefonunuza yükleyin."
                : 'Install the other 15 apps in your Pack via the shared Google Group.',
            },
            {
              Icon: HeartPulse,
              color: 'bg-cyan-500/20 text-cyan-400',
              title: isTr ? '3. Günlük Görevler (The Hunt)' : '3. The Hunt',
              desc: isTr
                ? 'Uygulamaları günlük açın (%70+ oranını koruyun) ve puan + güven puanı kazanın.'
                : 'Open apps daily (stay above 70%) to earn points & keep 100 RP reliability.',
            },
            {
              Icon: Crown,
              color: 'bg-amber-500/20 text-amber-400',
              title: isTr ? '4. Tamamlanma (Victory)' : '4. Victory',
              desc: isTr
                ? '16 gün sonra Pack otomatik tamamlanır, Play Console üretim başvurusuna hazırsınız.'
                : 'After 16 days the Pack completes automatically—ready for production review.',
            },
          ].map(({ Icon, color, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5">
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${color}`}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">{title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
