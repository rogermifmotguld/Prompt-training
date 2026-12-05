import React, { useEffect, useState } from 'react';
import { Volume2, VolumeX, RotateCcw } from 'lucide-react';
import { CLUES, DETECTIVE_ROLES, DetectiveRoleId } from './data/caseData';
import { CaseBriefingView } from './components/CaseBriefingView';
import { StockholmMap1986 } from './components/StockholmMap1986';
import { PoliceReportsView } from './components/PoliceReportsView';
import { VideoArchiveView } from './components/VideoArchiveView';
import { InterviewsView } from './components/InterviewsView';
import { EvidenceBoardView } from './components/EvidenceBoardView';
import { SolveCaseModal } from './components/SolveCaseModal';
import { playClickSound } from './utils/sound';

type AppTab = 'karta' | 'rapporter' | 'filmklipp' | 'forhor' | 'bevistavla';

const STORAGE_KEY = 'spaning_sveavagen_1986_v1';

interface SavedState {
  started: boolean;
  activeTab: AppTab;
  detectiveNames: Record<DetectiveRoleId, string>;
  discoveredClues: string[];
  visitedLocations: string[];
  resolvedClaims: string[];
}

const DEFAULT_NAMES: Record<DetectiveRoleId, string> = {
  kartspanare: DETECTIVE_ROLES[0].defaultName,
  tekniker: DETECTIVE_ROLES[1].defaultName,
  forhorsledare: DETECTIVE_ROLES[2].defaultName,
};

function loadInitialState(): SavedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as SavedState;
    }
  } catch {
    // ignore storage read errors
  }
  return {
    started: false,
    activeTab: 'karta',
    detectiveNames: DEFAULT_NAMES,
    discoveredClues: [],
    visitedLocations: ['crime_scene'],
    resolvedClaims: [],
  };
}

export const App: React.FC = () => {
  const [state, setState] = useState<SavedState>(() => loadInitialState());
  const [muted, setMuted] = useState(false);
  const [solveOpen, setSolveOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage write errors
    }
  }, [state]);

  const handleChangeName = (roleId: DetectiveRoleId, name: string) => {
    setState((prev) => ({
      ...prev,
      detectiveNames: { ...prev.detectiveNames, [roleId]: name },
    }));
  };

  const handleStartInvestigation = () => {
    playClickSound(muted);
    setState((prev) => ({ ...prev, started: true, activeTab: 'karta' }));
  };

  const handleSwitchTab = (tab: AppTab) => {
    playClickSound(muted);
    setState((prev) => ({ ...prev, started: true, activeTab: tab }));
  };

  const handleVisitLocation = (locationId: string) => {
    setState((prev) =>
      prev.visitedLocations.includes(locationId)
        ? prev
        : { ...prev, visitedLocations: [...prev.visitedLocations, locationId] }
    );
  };

  const handleDiscoverClue = (clueId: string) => {
    setState((prev) =>
      prev.discoveredClues.includes(clueId)
        ? prev
        : { ...prev, discoveredClues: [...prev.discoveredClues, clueId] }
    );
  };

  const handleResolveClaim = (claimId: string) => {
    setState((prev) =>
      prev.resolvedClaims.includes(claimId)
        ? prev
        : { ...prev, resolvedClaims: [...prev.resolvedClaims, claimId] }
    );
  };

  const handleResetCase = () => {
    playClickSound(muted);
    setSolveOpen(false);
    setState({
      started: false,
      activeTab: 'karta',
      detectiveNames: DEFAULT_NAMES,
      discoveredClues: [],
      visitedLocations: ['crime_scene'],
      resolvedClaims: [],
    });
  };

  const navItems: { id: AppTab; label: string }[] = [
    { id: 'karta', label: 'Stockholmskarta' },
    { id: 'rapporter', label: 'Rapporter' },
    { id: 'filmklipp', label: 'Filmklipp' },
    { id: 'forhor', label: 'Förhör' },
    { id: 'bevistavla', label: `Bevistavla (${state.discoveredClues.length}/${CLUES.length})` },
  ];

  return (
    <div className="min-h-screen bg-[#F1F4F8] text-slate-900 flex flex-col">
      {/* Three-Zone Top Bar */}
      <header className="bg-white border-b border-slate-200 lg:sticky lg:top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              playClickSound(muted);
              setState((prev) => ({ ...prev, started: false }));
            }}
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0F1E36] hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Spaning Sveavägen 1986
          </button>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = state.started && state.activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-[#0F1E36] text-[#0F1E36] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                playClickSound(muted);
                if (!state.started) {
                  handleStartInvestigation();
                } else {
                  setSolveOpen(true);
                }
              }}
              className="px-4 py-2 rounded-lg bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {state.started ? 'Lös fallet' : 'Starta utredning'}
            </button>
          </div>
        </div>

        {/* Mobile/Tablet Secondary Tab Bar when Investigation is Active */}
        {state.started && (
          <div className="lg:hidden border-t border-slate-100 px-4 py-2 flex items-center gap-2 overflow-x-auto bg-slate-50">
            {navItems.map((item) => {
              const isActive = state.activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSwitchTab(item.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#0F1E36] text-white'
                      : 'bg-white text-slate-700 border border-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </header>

      {/* Main Content */}
      <div className="flex-1">
        {!state.started && (
          <CaseBriefingView
            detectiveNames={state.detectiveNames}
            onChangeName={handleChangeName}
            onStartInvestigation={handleStartInvestigation}
          />
        )}

        {state.started && state.activeTab === 'karta' && (
          <StockholmMap1986
            discoveredClues={state.discoveredClues}
            visitedLocations={state.visitedLocations}
            muted={muted}
            onVisitLocation={handleVisitLocation}
            onDiscoverClue={handleDiscoverClue}
          />
        )}

        {state.started && state.activeTab === 'rapporter' && (
          <PoliceReportsView
            discoveredClues={state.discoveredClues}
            muted={muted}
            onDiscoverClue={handleDiscoverClue}
          />
        )}

        {state.started && state.activeTab === 'filmklipp' && (
          <VideoArchiveView
            discoveredClues={state.discoveredClues}
            muted={muted}
            onDiscoverClue={handleDiscoverClue}
          />
        )}

        {state.started && state.activeTab === 'forhor' && (
          <InterviewsView
            discoveredClues={state.discoveredClues}
            resolvedClaims={state.resolvedClaims}
            muted={muted}
            onResolveClaim={handleResolveClaim}
          />
        )}

        {state.started && state.activeTab === 'bevistavla' && (
          <EvidenceBoardView
            detectiveNames={state.detectiveNames}
            discoveredClues={state.discoveredClues}
            resolvedClaims={state.resolvedClaims}
            onOpenSolveModal={() => {
              playClickSound(muted);
              setSolveOpen(true);
            }}
          />
        )}
      </div>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <div>
            Spaning Sveavägen 1986 · Interaktivt detektivmysterium för tre unga utredare (8–12 år)
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{muted ? 'Ljud av' : 'Ljud på'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetCase}
              className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Börja om fallet</span>
            </button>
          </div>
        </div>
      </footer>

      {solveOpen && (
        <SolveCaseModal
          detectiveNames={state.detectiveNames}
          discoveredCount={state.discoveredClues.length}
          totalClues={CLUES.length}
          muted={muted}
          onClose={() => setSolveOpen(false)}
          onRestart={handleResetCase}
        />
      )}
    </div>
  );
};

export default App;
