import React, { useEffect, useRef, useState } from 'react';
import {
  Droplets,
  Sparkles,
  Waves,
  Wind,
  Brush,
  ShoppingBag,
  RefreshCw,
  Cookie,
  Check,
} from 'lucide-react';
import {
  BATH_STEPS,
  BathStage,
  BathTool,
  PET_SHOP_ITEMS,
  PetShopItemId,
} from '../data/gameData';
import { AnimatedGirl, GirlPose } from './AnimatedGirl';
import { AnimatedDog } from './AnimatedDog';
import {
  playBathCompleteFanfare,
  playBubblePop,
  playClickSound,
  playDogBark,
  playWaterSplash,
} from '../utils/sound';

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  type: 'bubble' | 'drop' | 'heart' | 'sparkle';
  size: number;
  color: string;
}

interface BathRoomStageProps {
  bathStage: BathStage;
  stepProgress: number;
  ownedItems: PetShopItemId[];
  equippedAccessories: PetShopItemId[];
  muted: boolean;
  onAdvanceBath: (amount: number) => void;
  onResetForNewBath: () => void;
  onToggleAccessory: (itemId: PetShopItemId) => void;
  onGoToShop: () => void;
}

const TOOL_ICONS: Record<BathTool, React.ReactNode> = {
  shower: <Droplets className="w-5 h-5" />,
  shampoo: <Sparkles className="w-5 h-5" />,
  rinse: <Waves className="w-5 h-5" />,
  towel: <Wind className="w-5 h-5" />,
  brush: <Brush className="w-5 h-5" />,
};

export const BathRoomStage: React.FC<BathRoomStageProps> = ({
  bathStage,
  stepProgress,
  ownedItems,
  equippedAccessories,
  muted,
  onAdvanceBath,
  onResetForNewBath,
  onToggleAccessory,
  onGoToShop,
}) => {
  const [particles, setParticles] = useState<FloatingParticle[]>([]);
  const [isInteracting, setIsInteracting] = useState(false);
  const [dogMessage, setDogMessage] = useState<string>('Voff! Jag har strössel och lera på nosen!');
  const [treatsGiven, setTreatsGiven] = useState(0);
  const nextParticleId = useRef(1);
  const lastSoundTime = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const hasDuck = ownedItems.includes('badanka');
  const hasStrawberry = ownedItems.includes('jordgubbsschampo');
  const hasBall = ownedItems.includes('pipboll');
  const hasCarrot = ownedItems.includes('morotsleksak');
  const hasTreats = ownedItems.includes('hundkex');

  const activeStepIndex = (() => {
    switch (bathStage) {
      case 'dirty':
        return 0;
      case 'wet':
        return 1;
      case 'soapy':
        return 2;
      case 'rinsed':
        return 3;
      case 'dried':
        return 4;
      case 'finished':
        return 5;
    }
  })();

  const currentStep = BATH_STEPS[Math.min(activeStepIndex, BATH_STEPS.length - 1)];

  useEffect(() => {
    if (bathStage === 'dirty') {
      setDogMessage('Voff! Jag har lekt ute och fått strössel på pälsen!');
    } else if (bathStage === 'wet') {
      setDogMessage('Plask! Nu är pälsen blöt. Dags för schampo!');
    } else if (bathStage === 'soapy') {
      setDogMessage(
        hasStrawberry
          ? 'Mmm, jordgubbsbubblor! Skölj rent nu!'
          : 'Så mycket lödder! Skölj bort skummet med duschen!'
      );
    } else if (bathStage === 'rinsed') {
      setDogMessage('Skönt och rent! Nu vill jag bli torkad med handduken.');
    } else if (bathStage === 'dried') {
      setDogMessage('Brrr! Borsta pälsen så blir jag extra fluffig!');
    } else {
      setDogMessage('Voff voff! Jag är skinande ren och superglad!');
    }
  }, [bathStage, hasStrawberry]);

  useEffect(() => {
    if (bathStage === 'finished') {
      playBathCompleteFanfare(muted);
    }
  }, [bathStage, muted]);

  const spawnParticlesAt = (
    clientX: number,
    clientY: number,
    type: FloatingParticle['type'],
    count = 3
  ) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = ((clientX - rect.left) / rect.width) * 100;
    const relY = ((clientY - rect.top) / rect.height) * 100;

    const bubblePalette = hasStrawberry
      ? ['#F472B6', '#FBCFE8', '#C084FC']
      : ['#38BDF8', '#BAE6FD', '#FFFFFF'];

    const newOnes: FloatingParticle[] = Array.from({ length: count }).map((_, i) => {
      const id = nextParticleId.current++;
      let color = '#38BDF8';
      if (type === 'bubble') color = bubblePalette[i % bubblePalette.length];
      if (type === 'heart') color = '#FB7185';
      if (type === 'sparkle') color = '#FACC15';

      return {
        id,
        x: Math.max(10, Math.min(90, relX + (Math.random() - 0.5) * 12)),
        y: Math.max(12, Math.min(88, relY + (Math.random() - 0.5) * 10)),
        type,
        size: 10 + Math.random() * 14,
        color,
      };
    });

    setParticles((prev) => [...prev.slice(-24), ...newOnes]);
    setTimeout(() => {
      const ids = new Set(newOnes.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 1100);
  };

  const triggerStepFeedback = (clientX: number, clientY: number, advanceAmount: number) => {
    if (bathStage === 'finished') {
      spawnParticlesAt(clientX, clientY, 'heart', 2);
      return;
    }

    const now = Date.now();
    if (now - lastSoundTime.current > 180) {
      lastSoundTime.current = now;
      if (currentStep.tool === 'shower' || currentStep.tool === 'rinse') {
        playWaterSplash(muted);
      } else if (currentStep.tool === 'shampoo') {
        playBubblePop(muted);
      } else {
        playClickSound(muted);
      }
    }

    const particleType: FloatingParticle['type'] =
      currentStep.tool === 'shower' || currentStep.tool === 'rinse'
        ? 'drop'
        : currentStep.tool === 'shampoo'
        ? 'bubble'
        : 'sparkle';

    spawnParticlesAt(clientX, clientY, particleType, 2);
    onAdvanceBath(advanceAmount);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsInteracting(true);
    triggerStepFeedback(e.clientX, e.clientY, 20);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteracting || bathStage === 'finished') return;
    triggerStepFeedback(e.clientX, e.clientY, 5);
  };

  const handlePointerUp = () => {
    setIsInteracting(false);
  };

  const handleQuickButtonUse = () => {
    if (bathStage === 'finished') return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      triggerStepFeedback(rect.left + rect.width * 0.58, rect.top + rect.height * 0.48, 34);
    } else {
      onAdvanceBath(34);
    }
  };

  const handlePetDog = () => {
    playDogBark(muted);
    setDogMessage('Voff! Det kittlas skönt!');
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      spawnParticlesAt(rect.left + rect.width * 0.6, rect.top + rect.height * 0.42, 'heart', 4);
    }
  };

  const handleFeedTreat = () => {
    playDogBark(muted);
    setTreatsGiven((t) => t + 1);
    setDogMessage('Mums! Knaprigt hundkex!');
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      spawnParticlesAt(rect.left + rect.width * 0.6, rect.top + rect.height * 0.4, 'heart', 5);
    }
  };

  const girlPose: GirlPose =
    bathStage === 'finished'
      ? 'celebrating'
      : isInteracting
      ? currentStep.tool === 'towel'
        ? 'drying'
        : 'bathing'
      : 'idle';

  const heldItem =
    bathStage === 'finished'
      ? 'none'
      : currentStep.tool === 'shower' || currentStep.tool === 'rinse'
      ? 'shower'
      : currentStep.tool === 'shampoo'
      ? 'shampoo'
      : currentStep.tool === 'towel'
      ? 'towel'
      : 'brush';

  const wearableAccessories = PET_SHOP_ITEMS.filter(
    (item) => item.category === 'Pynt' && ownedItems.includes(item.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Interactive Bathroom Stage (Left 8 cols) */}
        <div className="lg:col-span-8 flex flex-col">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white min-h-[470px] sm:min-h-[530px] flex flex-col justify-between select-none touch-none"
          >
            {/* Bathroom Wall Tiles Backdrop */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 62%, #F8FAFC 62%, #E2E8F0 100%)',
              }}
            >
              {/* Subtle tile grid on upper wall */}
              <div
                className="w-full h-[62%] opacity-45"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, #BAE6FD 1px, transparent 1px), linear-gradient(to bottom, #BAE6FD 1px, transparent 1px)',
                  backgroundSize: '44px 36px',
                }}
              />
            </div>

            {/* Sunny Bathroom Window */}
            <div className="relative z-10 flex items-start justify-between p-5 sm:p-6 pointer-events-none">
              <div className="bg-white/95 border border-slate-200 rounded-xl px-4 py-2.5 max-w-sm">
                <div className="text-xs font-semibold text-[#0284C7]">
                  {bathStage === 'finished'
                    ? 'Hunden är ren och glad'
                    : `Steg ${currentStep.stepNumber} av ${BATH_STEPS.length} · ${currentStep.label}`}
                </div>
                <p className="text-sm text-slate-700 mt-0.5">{dogMessage}</p>
              </div>

              {/* Decorative sunlit window */}
              <div className="hidden sm:block w-28 h-24 rounded-xl border-4 border-white bg-gradient-to-b from-sky-200 to-sky-100 shadow-sm overflow-hidden">
                <div className="w-full h-full relative">
                  <div className="absolute top-2 right-3 w-5 h-5 rounded-full bg-amber-300" />
                  <div className="absolute bottom-0 inset-x-0 h-6 bg-emerald-400/70 rounded-t-full" />
                  <div className="absolute inset-y-0 left-1/2 w-1 bg-white -translate-x-1/2" />
                  <div className="absolute inset-x-0 top-1/2 h-1 bg-white -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Characters & Bathtub Scene */}
            <div className="relative z-10 flex items-end justify-center gap-2 sm:gap-6 px-4 pb-6 pt-2">
              {/* Animated Girl standing next to tub */}
              <div className="shrink-0 -mr-4 sm:mr-0 z-20 pointer-events-none">
                <AnimatedGirl
                  pose={girlPose}
                  holdingItem={heldItem}
                  className="w-40 h-60 sm:w-48 sm:h-72"
                />
              </div>

              {/* Bathtub + Animated Dog inside */}
              <div className="relative flex flex-col items-center">
                {/* Dog sitting inside tub */}
                <div className="-mb-16 sm:-mb-20 z-10 relative">
                  <AnimatedDog
                    stage={bathStage}
                    isShaking={bathStage === 'dried' || (isInteracting && currentStep.tool === 'towel')}
                    equippedAccessories={equippedAccessories}
                    strawberryShampoo={hasStrawberry}
                    onPetDog={handlePetDog}
                    className="w-48 h-44 sm:w-56 sm:h-52"
                  />
                </div>

                {/* Optional Yellow Rubber Duck floating on tub water */}
                {hasDuck && (
                  <div className="absolute right-6 bottom-24 z-20 animate-gentle-bob pointer-events-none">
                    <svg viewBox="0 0 48 44" className="w-11 h-10" aria-label="Gul badanka">
                      <ellipse cx="22" cy="28" rx="15" ry="11" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
                      <circle cx="30" cy="15" r="9" fill="#FACC15" stroke="#CA8A04" strokeWidth="1.8" />
                      <path d="M38 14 L46 16 L38 19 Z" fill="#EA580C" />
                      <circle cx="32" cy="13" r="1.6" fill="#0F172A" />
                    </svg>
                  </div>
                )}

                {/* Bathtub SVG */}
                <svg
                  viewBox="0 0 320 135"
                  className="w-64 sm:w-80 h-auto z-20 pointer-events-none"
                  aria-label="Badkar"
                >
                  {/* Tub shadow */}
                  <ellipse cx="160" cy="126" rx="132" ry="9" fill="#CBD5E1" opacity="0.7" />
                  {/* Water surface visible at rim */}
                  <ellipse cx="160" cy="30" rx="134" ry="16" fill="#7DD3FC" />
                  {/* Tub body */}
                  <path
                    d="M22 30 L298 30 C294 86, 266 114, 160 114 C54 114, 26 86, 22 30 Z"
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="2.5"
                  />
                  {/* Tub rim */}
                  <rect
                    x="14"
                    y="20"
                    width="292"
                    height="16"
                    rx="8"
                    fill="#F8FAFC"
                    stroke="#94A3B8"
                    strokeWidth="2.2"
                  />
                  {/* Claw feet */}
                  <path d="M62 108 L54 124 L68 124 Z" fill="#94A3B8" />
                  <path d="M258 108 L266 124 L252 124 Z" fill="#94A3B8" />
                </svg>

                {/* Floor toys bought from Pet Store */}
                <div className="flex items-center gap-4 -mt-3 z-20 pointer-events-none">
                  {hasBall && (
                    <svg viewBox="0 0 36 36" className="w-9 h-9" aria-label="Blå pipboll">
                      <circle cx="18" cy="18" r="15" fill="#0284C7" stroke="#0369A1" strokeWidth="2" />
                      <circle cx="13" cy="12" r="4" fill="#7DD3FC" opacity="0.7" />
                    </svg>
                  )}
                  {hasCarrot && (
                    <svg viewBox="0 0 54 32" className="w-12 h-8" aria-label="Mjuk morot">
                      <path d="M8 18 L40 10 L40 24 Z" fill="#F97316" stroke="#C2410C" strokeWidth="1.8" />
                      <path d="M40 14 Q48 8 50 14 Q45 18 40 18 Q48 22 46 27 Q41 24 40 20" fill="#22C55E" />
                    </svg>
                  )}
                </div>
              </div>
            </div>

            {/* Interactive Pointer Particles (Bubbles, Drops, Hearts, Sparkles) */}
            <div className="absolute inset-0 pointer-events-none z-30 overflow-hidden">
              {particles.map((p) => (
                <div
                  key={p.id}
                  className="absolute animate-float-bubble"
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                  }}
                >
                  {p.type === 'bubble' && (
                    <div
                      className="rounded-full border-2 border-white/90"
                      style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: p.color,
                        opacity: 0.78,
                      }}
                    />
                  )}
                  {p.type === 'drop' && (
                    <div
                      className="rounded-full"
                      style={{
                        width: p.size * 0.55,
                        height: p.size * 0.85,
                        backgroundColor: p.color,
                      }}
                    />
                  )}
                  {p.type === 'heart' && (
                    <span style={{ color: p.color, fontSize: p.size + 4 }}>♥</span>
                  )}
                  {p.type === 'sparkle' && (
                    <span style={{ color: p.color, fontSize: p.size + 4 }}>✦</span>
                  )}
                </div>
              ))}
            </div>

            {/* Gentle hint bar at bottom of stage */}
            <div className="relative z-20 bg-white/90 border-t border-slate-200 px-5 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs sm:text-sm text-slate-600">
                {bathStage === 'finished'
                  ? 'Klappa hunden för att höra ett glatt voff, eller gå till Djuraffären!'
                  : 'Tips: Gnugga eller klicka direkt på hunden i badkaret!'}
              </div>
              {bathStage !== 'finished' && (
                <div className="flex items-center gap-2 text-xs font-mono tabular-nums text-slate-700">
                  <span>Steg {stepProgress}%</span>
                  <div className="w-24 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0284C7] transition-all duration-150"
                      style={{ width: `${stepProgress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Control & Accessory Deck (Right 4 cols) */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Bath Steps Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-xl font-bold text-slate-900">Bada hunden</h2>
              <span className="text-xs text-slate-500 tabular-nums">
                {Math.min(activeStepIndex, 5)} / {BATH_STEPS.length} steg
              </span>
            </div>

            {bathStage === 'finished' ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-4">
                <div>
                  <div className="text-sm font-bold text-emerald-900">
                    Badet klart · +10 Tassmynt!
                  </div>
                  <p className="text-sm text-emerald-800 mt-1">
                    Pälsen är ren, torr och fluffig. Nu kan ni gå till djuraffären och handla!
                  </p>
                </div>
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(muted);
                      onGoToShop();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Gå till Djuraffären</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound(muted);
                      onResetForNewBath();
                    }}
                    className="w-full py-2.5 px-4 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>Busa ute och bada igen</span>
                  </button>
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm text-slate-600 mb-4">{currentStep.instruction}</p>

                {/* Step Checklist */}
                <div className="space-y-2 mb-4">
                  {BATH_STEPS.map((step, idx) => {
                    const isDone = idx < activeStepIndex;
                    const isCurrent = idx === activeStepIndex;
                    return (
                      <div
                        key={step.tool}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm transition-colors ${
                          isCurrent
                            ? 'bg-sky-50 border-[#0284C7] text-slate-900 font-semibold'
                            : isDone
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800'
                            : 'bg-slate-50 border-slate-200 text-slate-500'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                              isCurrent
                                ? 'bg-[#0284C7] text-white'
                                : isDone
                                ? 'bg-emerald-600 text-white'
                                : 'bg-slate-200 text-slate-500'
                            }`}
                          >
                            {isDone ? <Check className="w-4 h-4" /> : TOOL_ICONS[step.tool]}
                          </span>
                          <span>
                            {step.stepNumber}. {step.label}
                          </span>
                        </div>
                        <span className="text-xs tabular-nums">
                          {isDone ? 'Klar' : isCurrent ? `${stepProgress}%` : 'Väntar'}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Big tactile action button for easy click-play */}
                <button
                  type="button"
                  onClick={handleQuickButtonUse}
                  className="w-full py-3 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] active:scale-[0.99] text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap"
                >
                  {TOOL_ICONS[currentStep.tool]}
                  <span>{currentStep.label} nu</span>
                </button>
              </>
            )}
          </div>

          {/* Owned Accessories & Dog Treats Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="flex items-baseline justify-between mb-3">
              <h3 className="font-display text-base font-bold text-slate-900">
                Prylar från djuraffären
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {ownedItems.length} / {PET_SHOP_ITEMS.length}
              </span>
            </div>

            {ownedItems.length === 0 ? (
              <div className="text-sm text-slate-600 space-y-3">
                <p>
                  Du har inga nya saker än. Lös 10-kompisar i djuraffären för att köpa leksaker och pynt!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    onGoToShop();
                  }}
                  className="text-sm font-semibold text-[#0284C7] hover:underline cursor-pointer"
                >
                  Besök djuraffären →
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {wearableAccessories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {wearableAccessories.map((acc) => {
                      const active = equippedAccessories.includes(acc.id);
                      return (
                        <button
                          key={acc.id}
                          type="button"
                          onClick={() => {
                            playClickSound(muted);
                            onToggleAccessory(acc.id);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {active ? `På: ${acc.name}` : `Ta på: ${acc.name}`}
                        </button>
                      );
                    })}
                  </div>
                )}

                {hasTreats && (
                  <button
                    type="button"
                    onClick={handleFeedTreat}
                    className="w-full py-2.5 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Cookie className="w-4 h-4 text-amber-700" />
                    <span>Ge hundkex ({treatsGiven} givna)</span>
                  </button>
                )}

                {!hasTreats && wearableAccessories.length === 0 && (
                  <p className="text-xs text-slate-600">
                    Dina bad- och leksaker ({ownedItems.length} st) är framme i badrummet!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
