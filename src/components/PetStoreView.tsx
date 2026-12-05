import React, { useState } from 'react';
import { Check, Eye, EyeOff, ShoppingBag, X } from 'lucide-react';
import {
  BathStage,
  MathTask,
  PET_SHOP_ITEMS,
  PetShopItem,
  PetShopItemId,
  WEEKLY_MATH_SHEETS,
  WeekdayId,
} from '../data/gameData';
import { AnimatedGirl } from './AnimatedGirl';
import { AnimatedDog } from './AnimatedDog';
import { ShopItemArt } from './ShopItemArt';
import {
  playCashRegister,
  playClickSound,
  playErrorSound,
} from '../utils/sound';

interface PetStoreViewProps {
  coins: number;
  ownedItems: PetShopItemId[];
  equippedAccessories: PetShopItemId[];
  bathStage: BathStage;
  selectedDay: WeekdayId;
  muted: boolean;
  onSelectDay: (dayId: WeekdayId) => void;
  onPurchaseItem: (item: PetShopItem, solvedTaskId: string) => void;
  onGoToMath: () => void;
  onGoToBath: () => void;
}

export const PetStoreView: React.FC<PetStoreViewProps> = ({
  coins,
  ownedItems,
  equippedAccessories,
  bathStage,
  selectedDay,
  muted,
  onSelectDay,
  onPurchaseItem,
  onGoToMath,
  onGoToBath,
}) => {
  const [checkoutItem, setCheckoutItem] = useState<PetShopItem | null>(null);
  const [activeTask, setActiveTask] = useState<MathTask | null>(null);
  const [showTenFrame, setShowTenFrame] = useState(true);
  const [wrongGuess, setWrongGuess] = useState<number | null>(null);
  const [justBought, setJustBought] = useState<string | null>(null);

  const daySheet =
    WEEKLY_MATH_SHEETS.find((d) => d.id === selectedDay) ?? WEEKLY_MATH_SHEETS[0];

  const handleOpenCheckout = (item: PetShopItem) => {
    playClickSound(muted);
    const randomTask =
      daySheet.tasks[Math.floor(Math.random() * daySheet.tasks.length)];
    setActiveTask(randomTask);
    setCheckoutItem(item);
    setWrongGuess(null);
  };

  const handleGuessAnswer = (num: number) => {
    if (!checkoutItem || !activeTask) return;

    if (num === activeTask.answer) {
      playCashRegister(muted);
      const boughtName = checkoutItem.name;
      onPurchaseItem(checkoutItem, activeTask.id);
      setCheckoutItem(null);
      setActiveTask(null);
      setWrongGuess(null);
      setJustBought(boughtName);
    } else {
      playErrorSound(muted);
      setWrongGuess(num);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Store Welcome Counter Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-semibold text-[#0284C7]">
              Djuraffären · Betala med {daySheet.label}s 10-kompisar
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 text-balance">
              Handla roliga saker till hunden
            </h1>
            <p className="text-sm sm:text-base text-slate-600 max-w-xl leading-relaxed">
              Välj en sak från hyllan. I kassan räknar du ut en 10-kompis från veckans matteblad för att få köpa den!
            </p>

            {/* Day selector to pick which worksheet supplies the checkout math */}
            <div className="pt-2">
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Välj matteblad för kassans uppgifter:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {WEEKLY_MATH_SHEETS.map((day) => {
                  const active = day.id === selectedDay;
                  return (
                    <button
                      key={day.id}
                      type="button"
                      onClick={() => {
                        playClickSound(muted);
                        onSelectDay(day.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {day.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {justBought && (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex flex-wrap items-center justify-between gap-3">
                <span className="text-sm font-semibold text-emerald-900">
                  Grattis! Du köpte {justBought}. Den finns nu i badrummet!
                </span>
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    onGoToBath();
                  }}
                  className="text-xs font-bold text-emerald-800 underline cursor-pointer whitespace-nowrap"
                >
                  Gå till badrummet →
                </button>
              </div>
            )}
          </div>

          {/* Animated Girl & Dog at the Store Counter */}
          <div className="lg:col-span-5 flex items-end justify-center gap-2 bg-sky-50/70 border border-sky-100 rounded-2xl p-4">
            <AnimatedGirl
              pose={justBought ? 'celebrating' : 'shopping'}
              holdingItem={justBought ? 'none' : 'basket'}
              className="w-36 h-52"
            />
            <AnimatedDog
              stage={bathStage}
              equippedAccessories={equippedAccessories}
              strawberryShampoo={ownedItems.includes('jordgubbsschampo')}
              className="w-36 h-36"
            />
          </div>
        </div>
      </div>

      {/* Pet Store Shelf Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PET_SHOP_ITEMS.map((item) => {
          const isOwned = ownedItems.includes(item.id);
          const canAfford = coins >= item.priceCoins;

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-3">
                  <span>{item.category}</span>
                  <span className="font-mono font-bold text-amber-700 tabular-nums">
                    {item.priceCoins} Tassmynt
                  </span>
                </div>

                <div className="h-24 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4">
                  <ShopItemArt itemId={item.id} className="w-16 h-16" />
                </div>

                <h3 className="font-display text-lg font-bold text-slate-900">
                  {item.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-snug">
                  {item.description}
                </p>
                <p className="text-xs font-medium text-[#0284C7] mt-2">
                  {item.effectText}
                </p>
              </div>

              {isOwned ? (
                <div className="w-full py-2.5 px-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap">
                  <Check className="w-4 h-4" />
                  <span>Köpt!</span>
                </div>
              ) : canAfford ? (
                <button
                  type="button"
                  onClick={() => handleOpenCheckout(item)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Handla ({item.priceCoins} mynt)</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    onGoToMath();
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  Saknar {item.priceCoins - coins} mynt · Tjäna i matte
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* 10-Kompis Cash Register Modal */}
      {checkoutItem && activeTask && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
        >
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 animate-pop-in space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs font-semibold text-[#0284C7]">
                  Kassan · {daySheet.label}s 10-kompis
                </div>
                <h2
                  id="checkout-title"
                  className="font-display text-2xl font-extrabold text-slate-900 mt-0.5"
                >
                  Köp {checkoutItem.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCheckoutItem(null)}
                aria-label="Stäng kassan"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Selected item preview */}
            <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-3.5">
              <ShopItemArt itemId={checkoutItem.id} className="w-12 h-12 shrink-0" />
              <div className="text-sm text-slate-700">
                Pris: <strong className="tabular-nums">{checkoutItem.priceCoins} Tassmynt</strong>.
                <div className="text-xs text-slate-500 mt-0.5">
                  Lös 10-kompisen nedan så slår vi in köpet i kassan!
                </div>
              </div>
            </div>

            {/* Big Equation Display */}
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-center space-y-4">
              <div className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums tracking-tight flex items-center justify-center gap-3">
                <span>{activeTask.leftAddend}</span>
                <span>+</span>
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white border-2 border-[#0284C7] text-[#0284C7]">
                  ?
                </span>
                <span>=</span>
                <span>10</span>
              </div>

              {/* Optional visual 10-frame helper */}
              {showTenFrame && (
                <div className="space-y-1.5">
                  <div className="grid grid-cols-5 gap-2 max-w-[230px] mx-auto bg-white p-3 rounded-xl border border-sky-200">
                    {Array.from({ length: 10 }).map((_, idx) => {
                      const filled = idx < activeTask.leftAddend;
                      return (
                        <div
                          key={idx}
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                            filled
                              ? 'bg-amber-400 text-amber-950 border border-amber-500'
                              : 'bg-slate-100 border-2 border-dashed border-sky-300 text-sky-400'
                          }`}
                        >
                          {filled ? '●' : ''}
                        </div>
                      );
                    })}
                  </div>
                  <p className="text-xs text-slate-600">
                    Räkna de tomma rutorna så att det blir 10 tillsammans!
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowTenFrame((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                {showTenFrame ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showTenFrame ? 'Dölj 10-ramen' : 'Visa 10-ramen'}</span>
              </button>
            </div>

            {wrongGuess !== null && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-sm text-amber-900">
                Inte riktigt {wrongGuess}. {activeTask.leftAddend} + {wrongGuess} blir{' '}
                {activeTask.leftAddend + wrongGuess}. Försök hitta talet som gör det till 10!
              </div>
            )}

            {/* Tactile 0–10 Number Keypad */}
            <div>
              <div className="text-xs font-semibold text-slate-500 mb-2">
                Tryck på rätt 10-kompis:
              </div>
              <div className="grid grid-cols-6 gap-2">
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleGuessAnswer(num)}
                    className={`h-12 rounded-xl font-mono text-lg font-bold border transition-all cursor-pointer tabular-nums ${
                      wrongGuess === num
                        ? 'bg-red-50 border-red-300 text-red-700'
                        : 'bg-white hover:bg-[#0284C7] hover:text-white hover:border-[#0284C7] border-slate-200 text-slate-900'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
