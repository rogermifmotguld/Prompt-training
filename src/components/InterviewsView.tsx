import React, { useState } from 'react';
import { AlertTriangle, Search, UserCheck } from 'lucide-react';
import { INTERVIEWS, CLUES, InterviewPerson, InterviewClaim } from '../data/caseData';
import { playClickSound, playContradictionCaught, playErrorSound } from '../utils/sound';

interface InterviewsViewProps {
  discoveredClues: string[];
  resolvedClaims: string[];
  muted: boolean;
  onResolveClaim: (claimId: string) => void;
}

const WitnessSketchSvg: React.FC<{ variant: 'ulla' | 'sven' | 'erik' }> = ({ variant }) => {
  if (variant === 'ulla') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full bg-[#E6EBF2]" aria-hidden="true">
        <rect width="120" height="120" fill="#E2E8F0" />
        {/* Shoulders / Kiosk apron */}
        <path d="M 22 120 C 24 90, 96 90, 98 120 Z" fill="#334155" />
        <path d="M 42 94 L 78 94 L 74 120 L 46 120 Z" fill="#F8FAFC" />
        {/* Hair & Head */}
        <circle cx="60" cy="52" r="24" fill="#475569" />
        <circle cx="60" cy="55" r="19" fill="#CBD5E1" />
        {/* Glasses & expression */}
        <rect x="46" y="50" width="11" height="8" rx="2" fill="none" stroke="#1E293B" strokeWidth="1.8" />
        <rect x="63" y="50" width="11" height="8" rx="2" fill="none" stroke="#1E293B" strokeWidth="1.8" />
        <line x1="57" y1="53" x2="63" y2="53" stroke="#1E293B" strokeWidth="1.8" />
        <path d="M 54 66 Q 60 64 66 66" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (variant === 'sven') {
    return (
      <svg viewBox="0 0 120 120" className="w-full h-full bg-[#E2E8F0]" aria-hidden="true">
        <rect width="120" height="120" fill="#E2E8F0" />
        {/* Taxi jacket */}
        <path d="M 20 120 C 24 88, 96 88, 100 120 Z" fill="#1E293B" />
        {/* Head */}
        <circle cx="60" cy="56" r="20" fill="#CBD5E1" />
        {/* Taxi Cap */}
        <path d="M 38 45 C 40 28, 80 28, 82 45 Z" fill="#0F172A" />
        <rect x="35" y="43" width="50" height="5" rx="2" fill="#334155" />
        {/* Mustache */}
        <path d="M 50 64 Q 60 60 70 64" fill="none" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="52" cy="54" r="2" fill="#1E293B" />
        <circle cx="68" cy="54" r="2" fill="#1E293B" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full bg-[#E2E8F0]" aria-hidden="true">
      <rect width="120" height="120" fill="#E2E8F0" />
      {/* Parka */}
      <path d="M 20 120 C 24 88, 96 88, 100 120 Z" fill="#0369A1" />
      <circle cx="60" cy="56" r="19" fill="#CBD5E1" />
      {/* Beanie */}
      <path d="M 40 46 C 42 26, 78 26, 80 46 Z" fill="#1E293B" />
      <rect x="39" y="43" width="42" height="7" rx="3" fill="#334155" />
      <circle cx="53" cy="55" r="2" fill="#1E293B" />
      <circle cx="67" cy="55" r="2" fill="#1E293B" />
      <path d="M 54 66 Q 60 69 66 66" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
};

export const InterviewsView: React.FC<InterviewsViewProps> = ({
  discoveredClues,
  resolvedClaims,
  muted,
  onResolveClaim,
}) => {
  const [filter, setFilter] = useState<'all' | 'suspect' | 'witness'>('all');
  const [selectedPersonId, setSelectedPersonId] = useState<string>(INTERVIEWS[0].id);
  const [checkingClaimId, setCheckingClaimId] = useState<string | null>(null);
  const [wrongFeedback, setWrongFeedback] = useState<string>('');

  const filteredPeople = INTERVIEWS.filter((p) =>
    filter === 'all' ? true : p.kind === filter
  );
  const person: InterviewPerson =
    INTERVIEWS.find((p) => p.id === selectedPersonId) ?? INTERVIEWS[0];

  const foundClueObjects = CLUES.filter((c) => discoveredClues.includes(c.id));

  const handleSelectPerson = (id: string) => {
    playClickSound(muted);
    setSelectedPersonId(id);
    setCheckingClaimId(null);
    setWrongFeedback('');
  };

  const handleTestClueAgainstClaim = (claim: InterviewClaim, clueId: string) => {
    if (claim.requiredClueIds.includes(clueId)) {
      playContradictionCaught(muted);
      onResolveClaim(claim.id);
      setCheckingClaimId(null);
      setWrongFeedback('');
    } else {
      playErrorSound(muted);
      setWrongFeedback(
        'Det där spåret motbevisar eller bekräftar inte just det här påståendet. Testa ett annat bevis!'
      );
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-slate-500 mb-1">
            FÖRHÖRSRUMMET · KLARA POLISSTATION
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36]">
            Misstänkta & Vittnen — Avslöja motsägelser
          </h2>
        </div>

        {/* Segmented Filter Control */}
        <div className="flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
          {[
            { id: 'all', label: 'Alla (7)' },
            { id: 'suspect', label: 'Misstänkta (4)' },
            { id: 'witness', label: 'Vittnen (3)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playClickSound(muted);
                setFilter(tab.id as 'all' | 'suspect' | 'witness');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === tab.id
                  ? 'bg-white text-[#0F1E36] shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Person Directory */}
        <div className="lg:col-span-4 space-y-2.5">
          {filteredPeople.map((p) => {
            const active = p.id === person.id;
            const resolvedCount = p.claims.filter((c) => resolvedClaims.includes(c.id)).length;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPerson(p.id)}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-3.5 ${
                  active
                    ? 'bg-[#0F1E36] border-[#0F1E36] text-white'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900'
                }`}
              >
                <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-300/40 bg-slate-200">
                  {p.portraitUrl ? (
                    <img
                      src={p.portraitUrl}
                      alt={p.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <WitnessSketchSvg variant={p.sketchVariant ?? 'ulla'} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-display font-bold text-base truncate">{p.name}</div>
                  <div className={`text-xs truncate ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                    {p.role}
                  </div>
                  <div className={`text-xs font-mono mt-0.5 ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                    {resolvedCount}/{p.claims.length} granskade
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Interview Dossier */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row gap-5 pb-6 border-b border-slate-200">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-xl overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
              {person.portraitUrl ? (
                <img
                  src={person.portraitUrl}
                  alt={`Arkivfoto på ${person.name}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <WitnessSketchSvg variant={person.sketchVariant ?? 'ulla'} />
              )}
            </div>

            <div className="space-y-2 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
                <span>{person.kind === 'suspect' ? 'MISSTÄNKT' : 'VITTNE'}</span>
                <span aria-hidden="true">·</span>
                <span>{person.age} ÅR</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0F1E36]">{person.name}</h3>
              <div className="text-sm font-medium text-slate-700">{person.role}</div>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                {person.motiveOrContext}
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-slate-600 pt-1 font-mono">
                <span>Klädsel: {person.coatColor}</span>
                <span>Skostorlek: {person.shoeSize}</span>
              </div>
            </div>
          </div>

          {/* Statements / Claims to Cross-Examine */}
          <div className="space-y-4">
            <h4 className="font-display text-base font-bold text-[#0F1E36]">
              Uttalanden från förhöret — Jämför med dina bevis
            </h4>

            {person.claims.map((claim) => {
              const isResolved = resolvedClaims.includes(claim.id);
              const isChecking = checkingClaimId === claim.id;
              const isLie = claim.verdict === 'lie';

              return (
                <div
                  key={claim.id}
                  className={`p-5 rounded-xl border space-y-3 ${
                    isResolved
                      ? isLie
                        ? 'bg-red-50/70 border-red-200'
                        : 'bg-emerald-50/70 border-emerald-200'
                      : 'bg-[#F8FAFC] border-slate-200'
                  }`}
                >
                  <blockquote className="text-base font-medium text-slate-900 leading-relaxed">
                    {claim.quote}
                  </blockquote>

                  {isResolved ? (
                    <div className="pt-2 border-t border-slate-200/70 space-y-1.5 animate-pop-in">
                      <div
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-bold ${
                          isLie ? 'text-[#C81E1E]' : 'text-emerald-800'
                        }`}
                      >
                        {isLie ? (
                          <AlertTriangle className="w-4 h-4 shrink-0" />
                        ) : (
                          <UserCheck className="w-4 h-4 shrink-0" />
                        )}
                        <span>{claim.resolutionTitle}</span>
                      </div>
                      <p className="text-sm text-slate-700 leading-relaxed">
                        {claim.resolutionDetail}
                      </p>
                    </div>
                  ) : (
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          playClickSound(muted);
                          setWrongFeedback('');
                          setCheckingClaimId(isChecking ? null : claim.id);
                        }}
                        className="px-4 py-2 rounded-lg bg-[#0F1E36] hover:bg-[#1E3A5F] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <Search className="w-4 h-4" />
                        <span>{isChecking ? 'Stäng granskning' : 'Granska påstående mot bevis'}</span>
                      </button>

                      {isChecking && (
                        <div className="mt-4 p-4 rounded-lg bg-white border border-slate-200 space-y-3 animate-pop-in">
                          <div className="text-xs font-semibold text-slate-700">
                            Välj vilket spår från Bevistavlan som avslöjar eller bekräftar det här påståendet:
                          </div>

                          {foundClueObjects.length === 0 ? (
                            <div className="text-xs text-slate-600 p-3 bg-slate-50 rounded border border-slate-200">
                              Ni har inte sparat några bevis i Bevistavlan än! Leta på Stockholmskartan, i Polisrapporterna och i Filmklippen först.
                            </div>
                          ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              {foundClueObjects.map((clue) => (
                                <button
                                  key={clue.id}
                                  type="button"
                                  onClick={() => handleTestClueAgainstClaim(claim, clue.id)}
                                  className="text-left p-2.5 rounded-lg border border-slate-200 hover:border-[#0369A1] hover:bg-sky-50/50 transition-colors cursor-pointer"
                                >
                                  <div className="font-mono text-[11px] text-slate-500">
                                    {clue.code} · {clue.sourceLabel}
                                  </div>
                                  <div className="text-xs font-semibold text-slate-900 mt-0.5">
                                    {clue.title}
                                  </div>
                                </button>
                              ))}
                            </div>
                          )}

                          {wrongFeedback && (
                            <div className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded p-2.5">
                              {wrongFeedback}
                            </div>
                          )}

                          <div className="text-xs text-slate-500 pt-1">
                            Ledtråd om ni fastnar: {claim.hintText}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
