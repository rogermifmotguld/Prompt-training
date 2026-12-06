import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import {
  BathStage,
  COOP_WANTS,
  HouseRoomId,
  PET_SHOP_ITEMS,
  PetShopItem,
  PetShopItemId,
  SimsNeeds,
  WEEKLY_MATH_SHEETS,
  WeekdayId,
  getCareerTitle,
} from './data/gameData';
import { SimsHouseStage } from './components/SimsHouseStage';
import { BathRoomStage } from './components/BathRoomStage';
import { PetStoreView } from './components/PetStoreView';
import { WeeklyMathView } from './components/WeeklyMathView';
import { playClickSound } from './utils/sound';

type AppTab = 'house' | 'bath' | 'shop' | 'math';

const STORAGE_KEY = 'tass_och_tval_sims_v2';

interface GameState {
  activeTab: AppTab;
  activeRoom: HouseRoomId;
  coins: number;
  teamXp: number;
  bathsCompleted: number;
  bathStage: BathStage;
  stepProgress: number;
  ownedItems: PetShopItemId[];
  equippedAccessories: PetShopItemId[];
  selectedDay: WeekdayId;
  solvedTaskIds: string[];
  completedWantIds: string[];
  needs: SimsNeeds;
}

const DEFAULT_NEEDS: SimsNeeds = {
  energy: 84,
  hunger: 78,
  hygiene: 42,
  fun: 72,
  teamBond: 55,
};

const DEFAULT_STATE: GameState = {
  activeTab: 'house',
  activeRoom: 'vardagsrum',
  coins: 12,
  teamXp: 0,
  bathsCompleted: 0,
  bathStage: 'dirty',
  stepProgress: 0,
  ownedItems: [],
  equippedAccessories: [],
  selectedDay: 'mandag',
  solvedTaskIds: [],
  completedWantIds: [],
  needs: DEFAULT_NEEDS,
};

function clampNeed(n: number): number {
  return Math.max(15, Math.min(100, n));
}

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GameState>;
      return {
        ...DEFAULT_STATE,
        ...parsed,
        needs: { ...DEFAULT_NEEDS, ...(parsed.needs ?? {}) },
      };
    }
  } catch {
    // ignore storage read errors
  }
  return DEFAULT_STATE;
}

const TOTAL_MATH_TASKS = WEEKLY_MATH_SHEETS.reduce(
  (sum, sheet) => sum + sheet.tasks.length,
  0
);

function grantWantReward(
  prev: GameState,
  wantId: string
): { bonusCoins: number; bonusBond: number; nextWants: string[] } {
  if (prev.completedWantIds.includes(wantId)) {
    return { bonusCoins: 0, bonusBond: 0, nextWants: prev.completedWantIds };
  }
  const want = COOP_WANTS.find((w) => w.id === wantId);
  if (!want) {
    return { bonusCoins: 0, bonusBond: 0, nextWants: prev.completedWantIds };
  }
  return {
    bonusCoins: want.rewardCoins,
    bonusBond: want.rewardBond,
    nextWants: [...prev.completedWantIds, wantId],
  };
}

export const App: React.FC = () => {
  const [state, setState] = useState<GameState>(() => loadState());
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage write errors
    }
  }, [state]);

  // Gentle Sims-style needs tick (never drops below 20% automatically)
  useEffect(() => {
    const timer = window.setInterval(() => {
      setState((prev) => ({
        ...prev,
        needs: {
          ...prev.needs,
          energy: Math.max(20, prev.needs.energy - 1),
          hunger: Math.max(20, prev.needs.hunger - 1),
          fun: Math.max(20, prev.needs.fun - 1),
        },
      }));
    }, 12000);
    return () => window.clearInterval(timer);
  }, []);

  const handleSwitchTab = (tab: AppTab) => {
    playClickSound(muted);
    setState((prev) => ({ ...prev, activeTab: tab }));
  };

  const handlePerformRoomAction = (roomId: HouseRoomId, isCoop: boolean): string => {
    let feedback = 'Kul att göra saker ihop!';

    setState((prev) => {
      let nextNeeds = { ...prev.needs };
      let addedCoins = 0;
      let addedXp = isCoop ? 10 : 4;
      let nextBathStage = prev.bathStage;
      let nextStepProgress = prev.stepProgress;
      let wantIdToComplete: string | null = null;

      if (roomId === 'vardagsrum') {
        if (isCoop) {
          nextNeeds.fun = clampNeed(nextNeeds.fun + 22);
          nextNeeds.teamBond = clampNeed(nextNeeds.teamBond + 12);
          nextNeeds.energy = clampNeed(nextNeeds.energy - 4);
          addedCoins = 3;
          wantIdToComplete = 'want-tricks';
          feedback = 'Voff! Vilket fint snurr-trick! +3 mynt';
        } else {
          nextNeeds.energy = clampNeed(nextNeeds.energy + 20);
          nextNeeds.fun = clampNeed(nextNeeds.fun + 8);
          feedback = 'Skönt att vila lite i soffan!';
        }
      } else if (roomId === 'kok') {
        if (isCoop) {
          nextNeeds.hunger = clampNeed(nextNeeds.hunger + 30);
          nextNeeds.energy = clampNeed(nextNeeds.energy + 12);
          nextNeeds.teamBond = clampNeed(nextNeeds.teamBond + 10);
          addedCoins = 3;
          wantIdToComplete = 'want-bake';
          feedback = 'Mums! Nybakade hundkex ihop! +3 mynt';
        } else {
          nextNeeds.hunger = clampNeed(nextNeeds.hunger + 22);
          nextNeeds.energy = clampNeed(nextNeeds.energy + 8);
          feedback = 'Smaskens med mellanmål!';
        }
      } else if (roomId === 'tradgard') {
        nextNeeds.hygiene = clampNeed(nextNeeds.hygiene - 18);
        if (prev.bathStage === 'finished') {
          nextBathStage = 'dirty';
          nextStepProgress = 0;
        }
        if (isCoop) {
          nextNeeds.fun = clampNeed(nextNeeds.fun + 20);
          nextNeeds.teamBond = clampNeed(nextNeeds.teamBond + 14);
          addedCoins = 4;
          wantIdToComplete = 'want-dig';
          feedback = 'Skatt hittad i gräset! +4 mynt';
        } else {
          nextNeeds.fun = clampNeed(nextNeeds.fun + 16);
          feedback = 'Busigt i gräset! Snart dags att bada!';
        }
      } else if (roomId === 'skrivbord') {
        nextNeeds.teamBond = clampNeed(nextNeeds.teamBond + 8);
        feedback = 'Dags att räkna 10-kompisar ihop!';
      }

      const wantBonus = wantIdToComplete
        ? grantWantReward(prev, wantIdToComplete)
        : { bonusCoins: 0, bonusBond: 0, nextWants: prev.completedWantIds };

      nextNeeds.teamBond = clampNeed(nextNeeds.teamBond + wantBonus.bonusBond);

      return {
        ...prev,
        activeRoom: roomId,
        coins: prev.coins + addedCoins + wantBonus.bonusCoins,
        teamXp: prev.teamXp + addedXp + (wantBonus.bonusCoins > 0 ? 12 : 0),
        bathStage: nextBathStage,
        stepProgress: nextStepProgress,
        completedWantIds: wantBonus.nextWants,
        needs: nextNeeds,
      };
    });

    if (roomId === 'vardagsrum' && isCoop) return 'Voff! Vilket trick! +3 mynt';
    if (roomId === 'vardagsrum' && !isCoop) return 'Skönt att vila i soffan!';
    if (roomId === 'kok' && isCoop) return 'Mums! Hundkex ihop! +3 mynt';
    if (roomId === 'kok' && !isCoop) return 'Smaskens med mellis!';
    if (roomId === 'tradgard' && isCoop) return 'Skatt i gräset! +4 mynt';
    if (roomId === 'tradgard' && !isCoop) return 'Busigt! Snart dags för bad!';
    return feedback;
  };

  const handleAdvanceBath = (amount: number) => {
    setState((prev) => {
      if (prev.bathStage === 'finished') return prev;
      const nextProgress = prev.stepProgress + amount;
      if (nextProgress < 100) {
        return {
          ...prev,
          stepProgress: nextProgress,
          needs: {
            ...prev.needs,
            hygiene: clampNeed(prev.needs.hygiene + 2),
          },
        };
      }

      const stageOrder: BathStage[] = [
        'dirty',
        'wet',
        'soapy',
        'rinsed',
        'dried',
        'finished',
      ];
      const currentIdx = stageOrder.indexOf(prev.bathStage);
      const nextStage = stageOrder[Math.min(currentIdx + 1, stageOrder.length - 1)];
      const isFinished = nextStage === 'finished';
      const wantBonus = isFinished
        ? grantWantReward(prev, 'want-bath')
        : { bonusCoins: 0, bonusBond: 0, nextWants: prev.completedWantIds };

      return {
        ...prev,
        bathStage: nextStage,
        stepProgress: 0,
        coins: prev.coins + (isFinished ? 10 : 0) + wantBonus.bonusCoins,
        bathsCompleted: prev.bathsCompleted + (isFinished ? 1 : 0),
        teamXp: prev.teamXp + (isFinished ? 20 : 4),
        completedWantIds: wantBonus.nextWants,
        needs: {
          ...prev.needs,
          hygiene: isFinished ? 100 : clampNeed(prev.needs.hygiene + 12),
          fun: clampNeed(prev.needs.fun + (isFinished ? 18 : 4)),
          teamBond: clampNeed(
            prev.needs.teamBond + (isFinished ? 14 : 3) + wantBonus.bonusBond
          ),
        },
      };
    });
  };

  const handleResetForNewBath = () => {
    setState((prev) => ({
      ...prev,
      bathStage: 'dirty',
      stepProgress: 0,
      needs: {
        ...prev.needs,
        hygiene: 32,
        fun: clampNeed(prev.needs.fun + 10),
      },
    }));
  };

  const handleToggleAccessory = (itemId: PetShopItemId) => {
    setState((prev) => {
      const exists = prev.equippedAccessories.includes(itemId);
      return {
        ...prev,
        equippedAccessories: exists
          ? prev.equippedAccessories.filter((id) => id !== itemId)
          : [...prev.equippedAccessories, itemId],
      };
    });
  };

  const handlePurchaseItem = (item: PetShopItem, solvedTaskId: string) => {
    setState((prev) => {
      if (prev.ownedItems.includes(item.id) || prev.coins < item.priceCoins) {
        return prev;
      }
      const nextOwned = [...prev.ownedItems, item.id];
      const autoEquip =
        item.category === 'Pynt' && !prev.equippedAccessories.includes(item.id)
          ? [...prev.equippedAccessories, item.id]
          : prev.equippedAccessories;
      const nextSolved = prev.solvedTaskIds.includes(solvedTaskId)
        ? prev.solvedTaskIds
        : [...prev.solvedTaskIds, solvedTaskId];

      const wantBonus = grantWantReward(prev, 'want-math');

      return {
        ...prev,
        coins: prev.coins - item.priceCoins + wantBonus.bonusCoins,
        ownedItems: nextOwned,
        equippedAccessories: autoEquip,
        solvedTaskIds: nextSolved,
        teamXp: prev.teamXp + 12,
        completedWantIds: wantBonus.nextWants,
        needs: {
          ...prev.needs,
          fun: clampNeed(prev.needs.fun + 16),
          teamBond: clampNeed(prev.needs.teamBond + 10 + wantBonus.bonusBond),
        },
      };
    });
  };

  const handleSolveTask = (taskId: string, dayCompletedBonus: boolean) => {
    setState((prev) => {
      const wantBonus = grantWantReward(prev, 'want-math');
      if (prev.solvedTaskIds.includes(taskId)) {
        return {
          ...prev,
          coins: prev.coins + wantBonus.bonusCoins,
          teamXp: prev.teamXp + 3,
          completedWantIds: wantBonus.nextWants,
          needs: {
            ...prev.needs,
            teamBond: clampNeed(prev.needs.teamBond + 4 + wantBonus.bonusBond),
          },
        };
      }
      const bonus = dayCompletedBonus ? 5 : 0;
      return {
        ...prev,
        coins: prev.coins + 2 + bonus + wantBonus.bonusCoins,
        solvedTaskIds: [...prev.solvedTaskIds, taskId],
        teamXp: prev.teamXp + 8 + (dayCompletedBonus ? 12 : 0),
        completedWantIds: wantBonus.nextWants,
        needs: {
          ...prev.needs,
          teamBond: clampNeed(prev.needs.teamBond + 8 + wantBonus.bonusBond),
        },
      };
    });
  };

  const handleResetDayTasks = (dayId: WeekdayId) => {
    setState((prev) => ({
      ...prev,
      solvedTaskIds: prev.solvedTaskIds.filter((id) => !id.startsWith(`${dayId}-`)),
    }));
  };

  const handleResetGame = () => {
    playClickSound(muted);
    setState(DEFAULT_STATE);
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'house', label: 'Huset & Jobb' },
    { id: 'bath', label: 'Bada hunden' },
    { id: 'shop', label: 'Djuraffären' },
    { id: 'math', label: 'Veckans matte' },
  ];

  const career = getCareerTitle(state.teamXp);

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="bg-white border-b border-slate-200 lg:sticky lg:top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSwitchTab('house')}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 hover:text-[#0284C7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tass & Tvål
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = state.activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#0284C7] text-slate-900 font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() =>
                handleSwitchTab(state.activeTab === 'shop' ? 'house' : 'shop')
              }
              className="px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.activeTab === 'shop' ? 'Till Huset' : 'Öppna Djuraffären'}
            </button>
          </div>
        </div>

        {/* Mobile Secondary Tabs */}
        <div className="md:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto bg-slate-50">
          {navItems.map((item) => {
            const isActive = state.activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSwitchTab(item.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 border border-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </header>

      {/* Clean Unboxed Game HUD Strip */}
      <div className="border-b border-slate-200 bg-white/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-slate-600">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
            <span>
              Tassmynt:{' '}
              <strong className="font-mono text-amber-700">{state.coins} kr</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Teamnivå {career.level}:{' '}
              <strong className="text-slate-900">{career.title}</strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              10-kompisar:{' '}
              <strong className="text-slate-900">
                {state.solvedTaskIds.length}/{TOTAL_MATH_TASKS}
              </strong>
            </span>
            <span aria-hidden="true">·</span>
            <span>
              Prylar:{' '}
              <strong className="text-slate-900">
                {state.ownedItems.length}/{PET_SHOP_ITEMS.length}
              </strong>
            </span>
          </div>
          <div className="text-xs text-slate-500 tabular-nums">
            Färdiga bad: {state.bathsCompleted}
          </div>
        </div>
      </div>

      {/* Main Active Stage */}
      <main className="flex-1">
        {state.activeTab === 'house' && (
          <SimsHouseStage
            needs={state.needs}
            teamXp={state.teamXp}
            bathStage={state.bathStage}
            ownedItems={state.ownedItems}
            equippedAccessories={state.equippedAccessories}
            activeRoom={state.activeRoom}
            completedWantIds={state.completedWantIds}
            muted={muted}
            onMoveToRoom={(roomId) =>
              setState((prev) => ({ ...prev, activeRoom: roomId }))
            }
            onPerformRoomAction={handlePerformRoomAction}
            onOpenBathRoom={() => handleSwitchTab('bath')}
            onOpenMathDesk={() => handleSwitchTab('math')}
            onOpenShop={() => handleSwitchTab('shop')}
          />
        )}

        {state.activeTab === 'bath' && (
          <BathRoomStage
            bathStage={state.bathStage}
            stepProgress={state.stepProgress}
            ownedItems={state.ownedItems}
            equippedAccessories={state.equippedAccessories}
            muted={muted}
            onAdvanceBath={handleAdvanceBath}
            onResetForNewBath={handleResetForNewBath}
            onToggleAccessory={handleToggleAccessory}
            onGoToShop={() => handleSwitchTab('shop')}
          />
        )}

        {state.activeTab === 'shop' && (
          <PetStoreView
            coins={state.coins}
            ownedItems={state.ownedItems}
            equippedAccessories={state.equippedAccessories}
            bathStage={state.bathStage}
            selectedDay={state.selectedDay}
            muted={muted}
            onSelectDay={(dayId) =>
              setState((prev) => ({ ...prev, selectedDay: dayId }))
            }
            onPurchaseItem={handlePurchaseItem}
            onGoToMath={() => handleSwitchTab('math')}
            onGoToBath={() => handleSwitchTab('bath')}
          />
        )}

        {state.activeTab === 'math' && (
          <WeeklyMathView
            selectedDay={state.selectedDay}
            solvedTaskIds={state.solvedTaskIds}
            muted={muted}
            onSelectDay={(dayId) =>
              setState((prev) => ({ ...prev, selectedDay: dayId }))
            }
            onSolveTask={handleSolveTask}
            onResetDayTasks={handleResetDayTasks}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Tass & Tvål · Jobba ihop som i Sims 2, bada hunden och handla med 10-kompisar
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
            >
              {muted ? (
                <VolumeX className="w-3.5 h-3.5" />
              ) : (
                <Volume2 className="w-3.5 h-3.5" />
              )}
              <span>{muted ? 'Ljud av' : 'Ljud på'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetGame}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Börja om spelet</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
