import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import {
  BATH_STEPS,
  BathStage,
  PET_SHOP_ITEMS,
  PetShopItem,
  PetShopItemId,
  WEEKLY_MATH_SHEETS,
  WeekdayId,
} from './data/gameData';
import { BathRoomStage } from './components/BathRoomStage';
import { PetStoreView } from './components/PetStoreView';
import { WeeklyMathView } from './components/WeeklyMathView';
import { playClickSound } from './utils/sound';

type AppTab = 'bath' | 'shop' | 'math';

const STORAGE_KEY = 'tass_och_tval_game_v1';

interface GameState {
  activeTab: AppTab;
  coins: number;
  bathsCompleted: number;
  bathStage: BathStage;
  stepProgress: number;
  ownedItems: PetShopItemId[];
  equippedAccessories: PetShopItemId[];
  selectedDay: WeekdayId;
  solvedTaskIds: string[];
}

const DEFAULT_STATE: GameState = {
  activeTab: 'bath',
  coins: 12,
  bathsCompleted: 0,
  bathStage: 'dirty',
  stepProgress: 0,
  ownedItems: [],
  equippedAccessories: [],
  selectedDay: 'mandag',
  solvedTaskIds: [],
};

function loadState(): GameState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return { ...DEFAULT_STATE, ...(JSON.parse(raw) as Partial<GameState>) };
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

  const handleSwitchTab = (tab: AppTab) => {
    playClickSound(muted);
    setState((prev) => ({ ...prev, activeTab: tab }));
  };

  const handleAdvanceBath = (amount: number) => {
    setState((prev) => {
      if (prev.bathStage === 'finished') return prev;
      const nextProgress = prev.stepProgress + amount;
      if (nextProgress < 100) {
        return { ...prev, stepProgress: nextProgress };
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
      const earnedCoins = nextStage === 'finished' ? 10 : 0;
      const completedInc = nextStage === 'finished' ? 1 : 0;

      return {
        ...prev,
        bathStage: nextStage,
        stepProgress: 0,
        coins: prev.coins + earnedCoins,
        bathsCompleted: prev.bathsCompleted + completedInc,
      };
    });
  };

  const handleResetForNewBath = () => {
    setState((prev) => ({
      ...prev,
      bathStage: 'dirty',
      stepProgress: 0,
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

      return {
        ...prev,
        coins: prev.coins - item.priceCoins,
        ownedItems: nextOwned,
        equippedAccessories: autoEquip,
        solvedTaskIds: nextSolved,
      };
    });
  };

  const handleSolveTask = (taskId: string, dayCompletedBonus: boolean) => {
    setState((prev) => {
      if (prev.solvedTaskIds.includes(taskId)) {
        return prev;
      }
      const bonus = dayCompletedBonus ? 5 : 0;
      return {
        ...prev,
        coins: prev.coins + 2 + bonus,
        solvedTaskIds: [...prev.solvedTaskIds, taskId],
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
    { id: 'bath', label: 'Bada hunden' },
    { id: 'shop', label: 'Djuraffären' },
    { id: 'math', label: 'Veckans matte' },
  ];

  const bathStatusLabel =
    state.bathStage === 'finished'
      ? 'Ren & glad'
      : `Steg ${
          BATH_STEPS.findIndex((s) => {
            const map: Record<BathStage, number> = {
              dirty: 0,
              wet: 1,
              soapy: 2,
              rinsed: 3,
              dried: 4,
              finished: 5,
            };
            return BATH_STEPS.indexOf(s) === map[state.bathStage];
          }) + 1
        } av ${BATH_STEPS.length}`;

  return (
    <div className="min-h-screen bg-[#F6F8FB] text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="bg-white border-b border-slate-200 lg:sticky lg:top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleSwitchTab('bath')}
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
                handleSwitchTab(state.activeTab === 'shop' ? 'bath' : 'shop')
              }
              className="px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.activeTab === 'shop' ? 'Till badrummet' : 'Öppna Djuraffären'}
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
              Hundens bad: <strong className="text-slate-900">{bathStatusLabel}</strong>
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
          <div>Tass & Tvål · Bada hunden och öva 10-kompisarna i djuraffären</div>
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
