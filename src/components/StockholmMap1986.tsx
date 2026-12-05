import React, { useState } from 'react';
import { MapPin, CheckCircle2, Compass, Footprints, Search } from 'lucide-react';
import {
  MAP_LOCATIONS,
  TRAVEL_CHECKS,
  CLUES,
  MapLocation,
  TravelCheck,
} from '../data/caseData';
import { playClickSound, playClueDiscovered } from '../utils/sound';

interface StockholmMap1986Props {
  discoveredClues: string[];
  visitedLocations: string[];
  muted: boolean;
  onVisitLocation: (locationId: string) => void;
  onDiscoverClue: (clueId: string) => void;
}

export const StockholmMap1986: React.FC<StockholmMap1986Props> = ({
  discoveredClues,
  visitedLocations,
  muted,
  onVisitLocation,
  onDiscoverClue,
}) => {
  const [selectedLocId, setSelectedLocId] = useState<string>('crime_scene');
  const [activeTravelCheck, setActiveTravelCheck] = useState<TravelCheck | null>(null);

  const selectedLoc: MapLocation =
    MAP_LOCATIONS.find((l) => l.id === selectedLocId) ?? MAP_LOCATIONS[2];

  const linkedClue = selectedLoc.clueId
    ? CLUES.find((c) => c.id === selectedLoc.clueId)
    : undefined;
  const isClueFound = linkedClue ? discoveredClues.includes(linkedClue.id) : false;

  const handleSelectPin = (locId: string) => {
    playClickSound(muted);
    setSelectedLocId(locId);
    onVisitLocation(locId);
  };

  const handleCollectClue = (clueId: string) => {
    playClueDiscovered(muted);
    onDiscoverClue(clueId);
  };

  const fromLoc = activeTravelCheck
    ? MAP_LOCATIONS.find((l) => l.id === activeTravelCheck.fromId)
    : null;
  const toLoc = activeTravelCheck
    ? MAP_LOCATIONS.find((l) => l.id === activeTravelCheck.toId)
    : null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-slate-500 mb-1">
            STADSINGENJÖRSKONTORETS KARTA · NORRMALM & CITY 1986
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36]">
            Stockholms innerstad — Vinterkvällen 28 feb
          </h2>
        </div>
        <div className="text-sm text-slate-600">
          Klicka på platserna på kartan för att undersöka spår och kontrollera gångtider.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive 1986 Stockholm SVG Map */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-3 sm:p-4 flex flex-col justify-between">
          <div className="relative w-full overflow-hidden rounded-lg border border-[#D4CBB8] bg-[#EDE9DE]">
            <svg
              viewBox="0 0 1000 640"
              className="w-full h-auto block select-none"
              role="img"
              aria-label="Karta över Stockholms innerstad 1986"
            >
              {/* City Blocks Background */}
              <rect width="1000" height="640" fill="#EAE4D3" />

              {/* Parks (Observatorielunden / Johannes / Kungsträdgården) */}
              <polygon points="85,15 215,15 215,85 85,85" fill="#D5DEC8" />
              <text x="150" y="54" textAnchor="middle" fill="#5D6B51" fontSize="11" fontFamily="Plus Jakarta Sans">
                Observatorielunden
              </text>

              <polygon points="505,130 615,130 615,245 505,245" fill="#D5DEC8" />
              <text x="560" y="160" textAnchor="middle" fill="#5D6B51" fontSize="11" fontFamily="Plus Jakarta Sans">
                Johannes kyrkopark
              </text>

              <polygon points="565,530 695,530 695,625 565,625" fill="#D5DEC8" />
              <text x="630" y="582" textAnchor="middle" fill="#5D6B51" fontSize="11" fontFamily="Plus Jakarta Sans">
                Kungsträdgården
              </text>

              {/* Water: Nybroviken (bottom right) & Klara sjö (bottom left) */}
              <path
                d="M 790,535 Q 890,525 1000,545 L 1000,640 L 760,640 Z"
                fill="#B8D4E3"
                stroke="#8BB2C9"
                strokeWidth="2"
              />
              <text x="895" y="605" textAnchor="middle" fill="#3D6880" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans">
                Nybroviken
              </text>

              <path
                d="M 0,480 Q 45,530 35,640 L 0,640 Z"
                fill="#B8D4E3"
                stroke="#8BB2C9"
                strokeWidth="2"
              />

              {/* City Street Grid (Blocks) */}
              <g fill="#E1D9C5" stroke="#CFC5AE" strokeWidth="1.5">
                <rect x="110" y="105" width="120" height="75" rx="3" />
                <rect x="295" y="95" width="145" height="85" rx="3" />
                <rect x="110" y="210" width="125" height="80" rx="3" />
                <rect x="295" y="210" width="125" height="80" rx="3" />
                <rect x="110" y="335" width="125" height="85" rx="3" />
                <rect x="295" y="335" width="145" height="85" rx="3" />
                <rect x="465" y="270" width="135" height="80" rx="3" />
                <rect x="465" y="375" width="160" height="75" rx="3" />
                <rect x="655" y="290" width="165" height="120" rx="3" />
                <rect x="655" y="430" width="135" height="65" rx="3" />
              </g>

              {/* Major Streets */}
              {/* Sveavägen (North-South main artery) */}
              <line x1="268" y1="0" x2="268" y2="640" stroke="#FAF6EB" strokeWidth="26" />
              <line x1="268" y1="0" x2="268" y2="640" stroke="#C5B99E" strokeWidth="1" strokeDasharray="6 6" />

              {/* Kungsgatan (East-West) */}
              <line x1="0" y1="468" x2="860" y2="468" stroke="#FAF6EB" strokeWidth="22" />

              {/* Tunnelgatan (West to Stairs, then Brunkebergstunneln / Stairs East) */}
              <line x1="80" y1="312" x2="405" y2="312" stroke="#FAF6EB" strokeWidth="15" />

              {/* Tunnelgatans 89 Trappor (Staircase graphic) */}
              <g>
                <line x1="395" y1="312" x2="452" y2="275" stroke="#8C7A5B" strokeWidth="10" strokeDasharray="3 3" />
                <text x="415" y="340" textAnchor="middle" fill="#6E5A3E" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
                  89 TRAPPSTEG
                </text>
              </g>

              {/* Malmskillnadsgatan (Ridge North-South) */}
              <line x1="452" y1="40" x2="452" y2="560" stroke="#F7F2E4" strokeWidth="13" />

              {/* David Bagares gata */}
              <line x1="452" y1="222" x2="720" y2="222" stroke="#FAF6EB" strokeWidth="12" />

              {/* Hamngatan / Nybroplan */}
              <line x1="268" y1="515" x2="865" y2="515" stroke="#FAF6EB" strokeWidth="18" />

              {/* Birger Jarlsgatan (diagonal right) */}
              <line x1="780" y1="60" x2="845" y2="530" stroke="#FAF6EB" strokeWidth="18" />

              {/* Street Labels */}
              <g fill="#474137" fontFamily="Plus Jakarta Sans" fontWeight="700" fontSize="12">
                <text x="268" y="218" textAnchor="middle" transform="rotate(-90 268 218)" letterSpacing="2">
                  SVEAVÄGEN
                </text>
                <text x="268" y="575" textAnchor="middle" transform="rotate(-90 268 575)" letterSpacing="2">
                  SVEAVÄGEN
                </text>
                <text x="145" y="472" letterSpacing="1.5">KUNGSGATAN</text>
                <text x="530" y="472" letterSpacing="1.5">KUNGSGATAN</text>
                <text x="180" y="306" fontSize="10.5" letterSpacing="1">TUNNELGATAN</text>
                <text x="640" y="216" fontSize="10.5">DAVID BAGARES GATA</text>
                <text x="452" y="130" textAnchor="middle" transform="rotate(-90 452 130)" fontSize="10">
                  MALMSKILLNADSGATAN
                </text>
                <text x="715" y="519" fontSize="11" letterSpacing="1">HAMNGATAN</text>
                <text x="802" y="295" textAnchor="middle" transform="rotate(82 802 295)" fontSize="10.5">
                  BIRGER JARLSGATAN
                </text>
              </g>

              {/* Escape Route Dashed Line (Visible if David Bagare or Stairs visited) */}
              {(visitedLocations.includes('stairs') || visitedLocations.includes('david_bagare')) && (
                <path
                  d="M 268,312 L 412,312 L 452,275 L 452,222 L 545,222"
                  fill="none"
                  stroke="#C81E1E"
                  strokeWidth="3.5"
                  strokeDasharray="7 5"
                />
              )}

              {/* Active Travel Check Line */}
              {fromLoc && toLoc && (
                <g>
                  <line
                    x1={fromLoc.x}
                    y1={fromLoc.y}
                    x2={toLoc.x}
                    y2={toLoc.y}
                    stroke="#0369A1"
                    strokeWidth="4"
                    strokeDasharray="8 6"
                  />
                  <circle cx={fromLoc.x} cy={fromLoc.y} r="18" fill="none" stroke="#0369A1" strokeWidth="2.5" />
                  <circle cx={toLoc.x} cy={toLoc.y} r="18" fill="none" stroke="#0369A1" strokeWidth="2.5" />
                </g>
              )}

              {/* Map Location Pins */}
              {MAP_LOCATIONS.map((loc) => {
                const isSelected = loc.id === selectedLocId;
                const clueDone = loc.clueId && discoveredClues.includes(loc.clueId);
                const isCrime = loc.kind === 'crime';

                const fillColor = isCrime
                  ? '#C81E1E'
                  : clueDone
                  ? '#047857'
                  : loc.kind === 'clue'
                  ? '#0F1E36'
                  : '#64748B';

                return (
                  <g
                    key={loc.id}
                    transform={`translate(${loc.x}, ${loc.y})`}
                    onClick={() => handleSelectPin(loc.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${loc.name}, ${loc.address}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectPin(loc.id);
                      }
                    }}
                  >
                    {isSelected && (
                      <circle r="22" fill="none" stroke="#0369A1" strokeWidth="3" />
                    )}
                    <circle r="28" fill="transparent" />
                    <circle
                      r="14"
                      fill={fillColor}
                      stroke="#FFFFFF"
                      strokeWidth="2.5"
                    />
                    {clueDone ? (
                      <path
                        d="M -5 0 L -1.5 3.5 L 5 -3.5"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <circle r="4" fill="#FFFFFF" />
                    )}

                    {/* Label pill-free clean text backing */}
                    <rect
                      x="-68"
                      y="18"
                      width="136"
                      height="20"
                      rx="4"
                      fill={isSelected ? '#0F1E36' : 'rgba(255,255,255,0.92)'}
                      stroke={isSelected ? '#0F1E36' : '#CBD5E1'}
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="32"
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight="700"
                      fontFamily="Plus Jakarta Sans"
                      fill={isSelected ? '#FFFFFF' : '#0F1E36'}
                    >
                      {loc.name.length > 20 ? `${loc.name.slice(0, 19)}…` : loc.name}
                    </text>
                  </g>
                );
              })}

              {/* Compass & Scale Bar */}
              <g transform="translate(925, 65)">
                <circle r="24" fill="rgba(255,255,255,0.85)" stroke="#94A3B8" strokeWidth="1" />
                <polygon points="0,-17 5,0 0,-4 -5,0" fill="#C81E1E" />
                <polygon points="0,17 5,0 0,4 -5,0" fill="#334155" />
                <text x="0" y="-27" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F1E36" fontFamily="JetBrains Mono">
                  N
                </text>
              </g>

              <g transform="translate(26, 612)">
                <rect x="0" y="0" width="160" height="20" rx="3" fill="rgba(255,255,255,0.88)" />
                <line x1="10" y1="12" x2="90" y2="12" stroke="#0F1E36" strokeWidth="2.5" />
                <line x1="10" y1="8" x2="10" y2="16" stroke="#0F1E36" strokeWidth="2" />
                <line x1="90" y1="8" x2="90" y2="16" stroke="#0F1E36" strokeWidth="2" />
                <text x="100" y="15" fontSize="10" fontFamily="JetBrains Mono" fill="#0F1E36">
                  200 m
                </text>
              </g>
            </svg>
          </div>

          {/* Map Legend + Route Time Checker */}
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#C81E1E] inline-block" /> Brottsplats
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#0F1E36] inline-block" /> Plats att undersöka
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-[#047857] inline-block" /> Säkrat bevis
              </span>
            </div>

            <div className="text-xs font-mono text-slate-500">
              {discoveredClues.filter((id) => id.startsWith('clue_grand') || id.startsWith('clue_antenna') || id.startsWith('clue_stairs') || id.startsWith('clue_jacket')).length} / 4 kartspår säkrade
            </div>
          </div>
        </div>

        {/* Right: Selected Location Inspector & Travel Time Tool */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Location Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                <span>{selectedLoc.address}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLoc.timeTag}</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#0F1E36] flex items-center gap-2">
                <MapPin className="w-5 h-5 text-[#C81E1E] shrink-0" />
                <span>{selectedLoc.name}</span>
              </h3>
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">
              {selectedLoc.shortDesc}
            </p>

            <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-2">
              <div className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                <Search className="w-3.5 h-3.5" />
                <span>POLISENS FÄLTOBSERVATION</span>
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">
                {selectedLoc.investigationNote}
              </p>
            </div>

            {linkedClue && (
              <div className="pt-1">
                {isClueFound ? (
                  <div className="w-full px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <span>Spår {linkedClue.code} sparat i Bevistavlan</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleCollectClue(linkedClue.id)}
                    className="w-full px-4 py-3 rounded-lg bg-[#0F1E36] hover:bg-[#1E3A5F] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Säkra spår till Bevistavlan ({linkedClue.code})
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Time & Distance Checker */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 flex-1">
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#0369A1]" />
              <h4 className="font-display text-base font-bold text-[#0F1E36]">
                Kartspanarens gångtidskontroll
              </h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Testa om tiderna i misstänktas alibin faktiskt är fysiskt möjliga!
            </p>

            <div className="space-y-2">
              {TRAVEL_CHECKS.map((tc) => {
                const active = activeTravelCheck?.id === tc.id;
                return (
                  <button
                    key={tc.id}
                    type="button"
                    onClick={() => {
                      playClickSound(muted);
                      setActiveTravelCheck(active ? null : tc);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#EFF6FF] border-[#0369A1] text-[#0F1E36]'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="flex items-center gap-1.5">
                        <Footprints className="w-3.5 h-3.5 text-[#0369A1]" />
                        {tc.fromLabel} → {tc.toLabel}
                      </span>
                      <span className="font-mono text-slate-500 tabular-nums">
                        {tc.distanceMeters} m
                      </span>
                    </div>
                    {active && (
                      <div className="mt-2 pt-2 border-t border-blue-200/70 space-y-1 text-xs">
                        <div className="font-mono text-[#0369A1] font-semibold">
                          Tid: {tc.timeWalkOrRun}
                        </div>
                        <p className="text-slate-700 leading-relaxed">{tc.conclusion}</p>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
