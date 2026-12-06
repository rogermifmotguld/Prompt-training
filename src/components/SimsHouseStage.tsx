import React, { useEffect, useRef, useState } from 'react';
import {
  Bath,
  BatteryCharging,
  BookOpen,
  Coins,
  Heart,
  Sparkles,
  Smile,
  Utensils,
  Users,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import {
  BathStage,
  COOP_WANTS,
  CoopWant,
  HOUSE_STATIONS,
  HouseRoomId,
  PetShopItemId,
  SimsNeeds,
  getCareerTitle,
} from '../data/gameData';
import { AnimatedGirl, GirlPose } from './AnimatedGirl';
import { AnimatedDog } from './AnimatedDog';
import { Plumbob } from './Plumbob';
import {
  playClickSound,
  playDogBark,
  playEatCrunch,
  playTreasureFound,
} from '../utils/sound';

interface SimsHouseStageProps {
  needs: SimsNeeds;
  teamXp: number;
  bathStage: BathStage;
  ownedItems: PetShopItemId[];
  equippedAccessories: PetShopItemId[];
  activeRoom: HouseRoomId;
  completedWantIds: string[];
  muted: boolean;
  onMoveToRoom: (roomId: HouseRoomId) => void;
  onPerformRoomAction: (roomId: HouseRoomId, isCoop: boolean) => string;
  onOpenBathRoom: () => void;
  onOpenMathDesk: () => void;
  onOpenShop: () => void;
}

function getNeedColor(value: number): { bar: string; text: string } {
  if (value >= 65) return { bar: 'bg-emerald-500', text: 'text-emerald-700' };
  if (value >= 35) return { bar: 'bg-amber-400', text: 'text-amber-700' };
  return { bar: 'bg-rose-500', text: 'text-rose-700' };
}

function getMoodFromNeeds(needs: SimsNeeds): 'great' | 'okay' | 'low' {
  const avg = (needs.energy + needs.hunger + needs.hygiene + needs.fun) / 4;
  if (avg >= 62) return 'great';
  if (avg >= 35) return 'okay';
  return 'low';
}

export const SimsHouseStage: React.FC<SimsHouseStageProps> = ({
  needs,
  teamXp,
  bathStage,
  ownedItems,
  equippedAccessories,
  activeRoom,
  completedWantIds,
  muted,
  onMoveToRoom,
  onPerformRoomAction,
  onOpenBathRoom,
  onOpenMathDesk,
  onOpenShop,
}) => {
  const [selectedCharacter, setSelectedCharacter] = useState<'girl' | 'dog'>('girl');
  const [isWalking, setIsWalking] = useState(false);
  const [facingLeft, setFacingLeft] = useState(false);
  const [girlPose, setGirlPose] = useState<GirlPose>('idle');
  const [dogTrickSpin, setDogTrickSpin] = useState(false);
  const [thoughtBubble, setThoughtBubble] = useState<{
    text: string;
    emoji: string;
  } | null>({
    text: 'Vad ska vi göra ihop?',
    emoji: '💚',
  });
  const walkTimeoutRef = useRef<number | null>(null);
  const actionTimeoutRef = useRef<number | null>(null);
  const prevXRef = useRef<number>(18);

  const currentStation =
    HOUSE_STATIONS.find((s) => s.id === activeRoom) ?? HOUSE_STATIONS[0];
  const career = getCareerTitle(teamXp);
  const overallMood = getMoodFromNeeds(needs);

  // Pick 2 visible active Wants (prioritizing incomplete ones)
  const visibleWants: CoopWant[] = (() => {
    const remaining = COOP_WANTS.filter((w) => !completedWantIds.includes(w.id));
    if (remaining.length >= 2) return remaining.slice(0, 2);
    if (remaining.length === 1) return [remaining[0], COOP_WANTS[0]];
    return COOP_WANTS.slice(0, 2);
  })();

  useEffect(() => {
    return () => {
      if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
      if (actionTimeoutRef.current) window.clearTimeout(actionTimeoutRef.current);
    };
  }, []);

  const handleSelectRoom = (roomId: HouseRoomId) => {
    const target = HOUSE_STATIONS.find((s) => s.id === roomId);
    if (!target) return;

    playClickSound(muted);
    if (target.girlTargetX < prevXRef.current) {
      setFacingLeft(true);
    } else if (target.girlTargetX > prevXRef.current) {
      setFacingLeft(false);
    }
    prevXRef.current = target.girlTargetX;

    setIsWalking(true);
    setThoughtBubble({ text: `På väg till ${target.name}!`, emoji: target.thoughtEmoji });
    onMoveToRoom(roomId);

    if (walkTimeoutRef.current) window.clearTimeout(walkTimeoutRef.current);
    walkTimeoutRef.current = window.setTimeout(() => {
      setIsWalking(false);
    }, 760);
  };

  const handleTriggerAction = (roomId: HouseRoomId, isCoop: boolean) => {
    if (roomId === 'badrum') {
      playClickSound(muted);
      onOpenBathRoom();
      return;
    }
    if (roomId === 'skrivbord' && !isCoop) {
      playClickSound(muted);
      onOpenMathDesk();
      return;
    }

    if (roomId !== activeRoom) {
      handleSelectRoom(roomId);
    }

    if (roomId === 'kok') {
      playEatCrunch(muted);
    } else if (roomId === 'tradgard') {
      playTreasureFound(muted);
    } else if (roomId === 'vardagsrum') {
      playDogBark(muted);
      setDogTrickSpin(true);
    } else {
      playClickSound(muted);
    }

    const message = onPerformRoomAction(roomId, isCoop);
    setGirlPose(isCoop ? 'celebrating' : 'idle');
    setThoughtBubble({
      text: message,
      emoji: isCoop ? '🌟' : currentStation.thoughtEmoji,
    });

    if (actionTimeoutRef.current) window.clearTimeout(actionTimeoutRef.current);
    actionTimeoutRef.current = window.setTimeout(() => {
      setGirlPose('idle');
      setDogTrickSpin(false);
    }, 1150);

    if (roomId === 'skrivbord' && isCoop) {
      window.setTimeout(() => {
        onOpenMathDesk();
      }, 420);
    }
  };

  const hasBall = ownedItems.includes('pipboll');
  const hasCarrot = ownedItems.includes('morotsleksak');
  const hasDuck = ownedItems.includes('badanka');
  const hasTreats = ownedItems.includes('hundkex');

  const needRows = [
    { key: 'energy', label: 'Energi', value: needs.energy, icon: <BatteryCharging className="w-4 h-4" /> },
    { key: 'hunger', label: 'Hunger', value: needs.hunger, icon: <Utensils className="w-4 h-4" /> },
    { key: 'hygiene', label: 'Hygien', value: needs.hygiene, icon: <Bath className="w-4 h-4" /> },
    { key: 'fun', label: 'Kul', value: needs.fun, icon: <Smile className="w-4 h-4" /> },
    { key: 'teamBond', label: 'Samarbete', value: needs.teamBond, icon: <Users className="w-4 h-4" /> },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Sims 2 Dollhouse & Yard Stage (Left 8 cols) */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="relative rounded-2xl border border-slate-200 bg-white overflow-hidden">
            {/* Top Dollhouse Bar */}
            <div className="px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
              <div className="flex items-center gap-3">
                <Plumbob mood={overallMood} className="w-4 h-6 shrink-0" />
                <div>
                  <div className="font-display text-base font-bold text-slate-900">
                    Huset & Trädgården · {currentStation.name}
                  </div>
                  <div className="text-xs text-slate-500">
                    Klicka på ett rum så går flickan och hunden dit och jobbar ihop!
                  </div>
                </div>
              </div>

              {/* Character Switcher (Girl or Dog Plumbob focus) */}
              <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    setSelectedCharacter('girl');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCharacter === 'girl'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Flickan
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playDogBark(muted);
                    setSelectedCharacter('dog');
                  }}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCharacter === 'dog'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Hunden
                </button>
              </div>
            </div>

            {/* Dollhouse Cross-Section Scene */}
            <div className="relative w-full h-[460px] sm:h-[510px] bg-[#E8F1F8] select-none overflow-hidden">
              {/* Background Architectural House & Yard SVG */}
              <svg
                viewBox="0 0 900 500"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {/* Sky behind upstairs & yard */}
                <rect x="0" y="0" width="900" height="235" fill="#DCEEFB" />
                {/* Fluffy clouds */}
                <ellipse cx="140" cy="48" rx="45" ry="16" fill="#FFFFFF" opacity="0.85" />
                <ellipse cx="760" cy="42" rx="52" ry="18" fill="#FFFFFF" opacity="0.85" />

                {/* UPSTAIRS LEFT: Läxhörnan (Study Loft) */}
                <rect x="28" y="34" width="465" height="196" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="4" />
                {/* Study wallpaper stripe */}
                <rect x="30" y="36" width="461" height="140" fill="#FEF9EE" />
                {/* Loft wood floor */}
                <rect x="30" y="176" width="461" height="52" fill="#E6C9A2" />
                {/* Desk & Lamp */}
                <rect x="230" y="132" width="120" height="12" rx="3" fill="#B45309" />
                <rect x="242" y="144" width="10" height="40" fill="#92400E" />
                <rect x="328" y="144" width="10" height="40" fill="#92400E" />
                <rect x="268" y="124" width="38" height="8" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
                {/* Bookshelf */}
                <rect x="70" y="76" width="76" height="106" rx="4" fill="#D97706" opacity="0.85" />
                <rect x="78" y="92" width="60" height="14" fill="#38BDF8" rx="2" />
                <rect x="78" y="118" width="60" height="14" fill="#F472B6" rx="2" />
                <rect x="78" y="144" width="60" height="14" fill="#4ADE80" rx="2" />

                {/* UPSTAIRS RIGHT: Trädgården (Sunny Roof/Garden Terrace) */}
                <rect x="493" y="34" width="379" height="196" fill="#DCFCE7" stroke="#CBD5E1" strokeWidth="4" />
                {/* Sun & green grass */}
                <circle cx="826" cy="72" r="24" fill="#FDE047" />
                <rect x="495" y="168" width="375" height="60" fill="#86EFAC" />
                {/* Wooden fence */}
                <path d="M510 132 L855 132" stroke="#D97706" strokeWidth="5" />
                {[530, 580, 630, 680, 730, 780, 830].map((fx) => (
                  <rect key={fx} x={fx} y="118" width="12" height="52" rx="3" fill="#F59E0B" />
                ))}
                {/* Treasure Dig Spot X */}
                <ellipse cx="685" cy="198" rx="32" ry="12" fill="#D97706" opacity="0.45" />
                <text x="685" y="203" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#78350F">
                  ✕
                </text>

                {/* DOWNSTAIRS LEFT: Vardagsrummet (Living Room with Parquet Floor!) */}
                <rect x="28" y="230" width="286" height="242" fill="#FFFDF9" stroke="#CBD5E1" strokeWidth="4" />
                <rect x="30" y="388" width="282" height="82" fill="#DEB887" />
                {/* Cozy Sofa */}
                <rect x="74" y="334" width="142" height="46" rx="10" fill="#93C5FD" stroke="#3B82F6" strokeWidth="2" />
                <rect x="86" y="314" width="118" height="28" rx="8" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="2" />
                {/* Christmas / Houseplant corner */}
                <rect x="248" y="352" width="24" height="34" rx="4" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
                <circle cx="260" cy="340" r="16" fill="#22C55E" />

                {/* DOWNSTAIRS MIDDLE: Köket (Kitchen) */}
                <rect x="314" y="230" width="276" height="242" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="4" />
                <rect x="316" y="388" width="272" height="82" fill="#F1F5F9" />
                {/* Kitchen Counter & Cabinets */}
                <rect x="348" y="324" width="160" height="66" rx="4" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
                <rect x="344" y="316" width="168" height="12" rx="3" fill="#CBD5E1" />
                {/* Dog food & water bowls */}
                <ellipse cx="542" cy="410" rx="18" ry="8" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
                <ellipse cx="500" cy="414" rx="16" ry="7" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />

                {/* DOWNSTAIRS RIGHT: Badrummet (Bathroom) */}
                <rect x="590" y="230" width="282" height="242" fill="#F0F9FF" stroke="#CBD5E1" strokeWidth="4" />
                <rect x="592" y="388" width="278" height="82" fill="#E0F2FE" />
                {/* Bathtub */}
                <path
                  d="M652 344 L832 344 C828 386, 804 402, 742 402 C680 402, 656 386, 652 344 Z"
                  fill="#FFFFFF"
                  stroke="#64748B"
                  strokeWidth="2.5"
                />
                <rect x="646" y="336" width="192" height="12" rx="6" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
              </svg>

              {/* Unlocked Shop Items Placed Inside the Dollhouse! */}
              {hasBall && (
                <div
                  className="absolute left-[11%] bottom-[8%] pointer-events-none z-10"
                  title="Blå pipboll"
                >
                  <svg viewBox="0 0 36 36" className="w-7 h-7">
                    <circle cx="18" cy="18" r="14" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
                  </svg>
                </div>
              )}
              {hasCarrot && (
                <div
                  className="absolute left-[22%] bottom-[7%] pointer-events-none z-10"
                  title="Mjuk morot"
                >
                  <svg viewBox="0 0 54 32" className="w-10 h-6">
                    <path d="M8 18 L40 10 L40 24 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
                    <path d="M40 14 Q48 8 50 14 Q45 18 40 18" fill="#22C55E" />
                  </svg>
                </div>
              )}
              {hasTreats && (
                <div
                  className="absolute left-[43%] top-[59%] pointer-events-none z-10"
                  title="Burk med hundkex"
                >
                  <div className="w-6 h-7 rounded-md bg-amber-300 border-2 border-amber-700 flex items-center justify-center text-[10px] font-bold text-amber-950">
                    ★
                  </div>
                </div>
              )}
              {hasDuck && (
                <div
                  className="absolute right-[13%] top-[63%] pointer-events-none z-10 animate-gentle-bob"
                  title="Gul badanka"
                >
                  <svg viewBox="0 0 48 44" className="w-7 h-7">
                    <ellipse cx="22" cy="28" rx="14" ry="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
                    <circle cx="30" cy="16" r="8" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
                    <path d="M37 15 L45 17 L37 20 Z" fill="#EA580C" />
                  </svg>
                </div>
              )}

              {/* Clickable Room Hotspots */}
              {HOUSE_STATIONS.map((station) => {
                const isActive = station.id === activeRoom;
                return (
                  <button
                    key={station.id}
                    type="button"
                    onClick={() => handleSelectRoom(station.id)}
                    style={{ left: `${station.xPct}%`, top: `${station.yPct}%` }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md scale-105'
                        : 'bg-white/95 text-slate-800 border-slate-300 hover:border-[#0284C7] hover:text-[#0284C7]'
                    }`}
                  >
                    {station.name}
                  </button>
                );
              })}

              {/* Moving Animated Girl Character */}
              <div
                style={{
                  left: `${currentStation.girlTargetX}%`,
                  top: `${currentStation.girlTargetY}%`,
                  transition:
                    'left 0.75s cubic-bezier(0.22, 1, 0.36, 1), top 0.75s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center"
              >
                {/* Sims Plumbob above Girl when selected */}
                {selectedCharacter === 'girl' && (
                  <Plumbob mood={overallMood} className="w-5 h-7 -mb-1" />
                )}
                {/* Floating Thought Bubble */}
                {thoughtBubble && (
                  <div className="mb-1 px-2.5 py-1 rounded-xl bg-white border border-slate-200 shadow-sm text-[11px] font-semibold text-slate-800 whitespace-nowrap animate-pop-in">
                    <span className="mr-1">{thoughtBubble.emoji}</span>
                    {thoughtBubble.text}
                  </div>
                )}
                <div
                  className={`${isWalking ? 'animate-walk-trot' : ''}`}
                  style={{
                    transform: facingLeft ? 'scaleX(-1)' : 'scaleX(1)',
                  }}
                >
                  <AnimatedGirl pose={girlPose} className="w-20 h-28 sm:w-24 sm:h-36" />
                </div>
              </div>

              {/* Moving Animated Dog Character */}
              <div
                onClick={() => {
                  playDogBark(muted);
                  setSelectedCharacter('dog');
                  setThoughtBubble({ text: 'Voff! Redo att jobba ihop!', emoji: '🐾' });
                }}
                style={{
                  left: `${currentStation.dogTargetX}%`,
                  top: `${currentStation.dogTargetY}%`,
                  transition:
                    'left 0.85s cubic-bezier(0.22, 1, 0.36, 1), top 0.85s cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer flex flex-col items-center"
              >
                {selectedCharacter === 'dog' && (
                  <Plumbob mood={overallMood} className="w-5 h-7 -mb-1" />
                )}
                <div
                  className={`${isWalking ? 'animate-walk-trot' : ''} ${
                    dogTrickSpin ? 'animate-trick-spin' : ''
                  }`}
                >
                  <AnimatedDog
                    stage={bathStage}
                    equippedAccessories={equippedAccessories}
                    strawberryShampoo={ownedItems.includes('jordgubbsschampo')}
                    className="w-16 h-16 sm:w-20 sm:h-20"
                  />
                </div>
              </div>
            </div>

            {/* Bottom Sims-Style Selected Room Command Bar */}
            <div className="p-4 sm:p-5 bg-white border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#0284C7]">
                  Aktuellt rum · {currentStation.name}
                </div>
                <p className="text-sm text-slate-700 mt-0.5">{currentStation.description}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => handleTriggerAction(currentStation.id, false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {currentStation.actionLabel}
                </button>
                <button
                  type="button"
                  onClick={() => handleTriggerAction(currentStation.id, true)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Users className="w-4 h-4" />
                  <span>{currentStation.coopActionLabel}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sims 2 Needs, Team Career & Co-op Wants Panel (Right 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Team Career Rank Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-xs font-semibold text-emerald-700">
                  Teamnivå {career.level} · Jobbar ihop
                </div>
                <h2 className="font-display text-xl font-extrabold text-slate-900 mt-0.5">
                  {career.title}
                </h2>
              </div>
              <span className="font-mono text-xs font-bold text-slate-500 tabular-nums">
                {teamXp} / {career.nextXp} XP
              </span>
            </div>

            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${Math.min(100, Math.round((teamXp / career.nextXp) * 100))}%` }}
              />
            </div>

            <p className="text-xs text-slate-600">
              Gör saker tillsammans i rummen för att höja samarbete och låsa upp nya teamnivåer!
            </p>
          </div>

          {/* Sims 2 Needs Bars */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3.5">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-base font-bold text-slate-900">
                Behov & Humör
              </h3>
              <span className="text-xs text-slate-500">
                {overallMood === 'great'
                  ? 'Toppenhumör'
                  : overallMood === 'okay'
                  ? 'Ganska nöjda'
                  : 'Behöver omtanke'}
              </span>
            </div>

            <div className="space-y-2.5">
              {needRows.map((row) => {
                const colors = getNeedColor(row.value);
                return (
                  <div key={row.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="inline-flex items-center gap-1.5 text-slate-700">
                        {row.icon}
                        <span>{row.label}</span>
                      </span>
                      <span className={`font-mono tabular-nums ${colors.text}`}>
                        {Math.round(row.value)}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${colors.bar}`}
                        style={{ width: `${Math.max(4, Math.min(100, row.value))}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sims 2 Co-op Wants / Missions */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-baseline justify-between">
              <h3 className="font-display text-base font-bold text-slate-900">
                Önskningar · Jobba ihop
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {completedWantIds.length} klarade
              </span>
            </div>

            <div className="space-y-2.5">
              {visibleWants.map((want) => {
                const isDone = completedWantIds.includes(want.id);
                return (
                  <button
                    key={want.id}
                    type="button"
                    onClick={() => handleSelectRoom(want.roomId)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                      isDone
                        ? 'bg-emerald-50/70 border-emerald-200'
                        : 'bg-slate-50 hover:bg-sky-50 border-slate-200 hover:border-[#0284C7]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-bold text-slate-900">
                        {want.title}
                      </div>
                      {isDone ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <ArrowRight className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{want.description}</p>
                    <div className="flex items-center gap-3 mt-2 text-xs font-semibold text-amber-700 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Coins className="w-3.5 h-3.5" />+{want.rewardCoins} mynt
                      </span>
                      <span className="inline-flex items-center gap-1 text-emerald-700">
                        <Heart className="w-3.5 h-3.5" />+{want.rewardBond} samarbete
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-1 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  playClickSound(muted);
                  onOpenMathDesk();
                }}
                className="py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Mattebladet</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playClickSound(muted);
                  onOpenShop();
                }}
                className="py-2 px-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Djuraffären</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
