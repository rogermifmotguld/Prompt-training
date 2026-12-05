import React from 'react';
import { CheckCircle2, Lock, AlertTriangle, ArrowRight } from 'lucide-react';
import { CLUES, INTERVIEWS, DETECTIVE_ROLES, DetectiveRoleId } from '../data/caseData';

interface EvidenceBoardViewProps {
  detectiveNames: Record<DetectiveRoleId, string>;
  discoveredClues: string[];
  resolvedClaims: string[];
  onOpenSolveModal: () => void;
}

export const EvidenceBoardView: React.FC<EvidenceBoardViewProps> = ({
  detectiveNames,
  discoveredClues,
  resolvedClaims,
  onOpenSolveModal,
}) => {
  const allClaims = INTERVIEWS.flatMap((person) =>
    person.claims.map((claim) => ({ ...claim, personName: person.name }))
  );

  const revealedLies = allClaims.filter(
    (c) => resolvedClaims.includes(c.id) && c.verdict === 'lie'
  );
  const confirmedTruths = allClaims.filter(
    (c) => resolvedClaims.includes(c.id) && c.verdict !== 'lie'
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-slate-500 mb-1">
            SPANINGSLEDNINGENS TAVLA · AKT K-86-0228
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36]">
            Lagets Bevistavla
          </h2>
        </div>

        <button
          type="button"
          onClick={onOpenSolveModal}
          className="px-5 py-3 rounded-lg bg-[#C81E1E] hover:bg-[#991B1B] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer self-start md:self-auto"
        >
          <span>Gå till Åtal & Lös mordet</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Team Progress Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {DETECTIVE_ROLES.map((role) => {
          const roleClues = CLUES.filter((c) => c.recommendedRole === role.id);
          const foundInRole = roleClues.filter((c) => discoveredClues.includes(c.id)).length;
          return (
            <div
              key={role.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-1.5"
            >
              <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                <span>{role.title.toUpperCase()}</span>
                <span className="tabular-nums font-bold text-[#0F1E36]">
                  {foundInRole}/{roleClues.length} spår
                </span>
              </div>
              <div className="font-display text-lg font-bold text-[#0F1E36]">
                {detectiveNames[role.id]?.trim() || role.defaultName}
              </div>
              <div className="text-xs text-slate-600">{role.responsibility}</div>
            </div>
          );
        })}
      </div>

      {/* Physical & Documentary Clues Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-xl font-bold text-[#0F1E36]">
            Säkrade bevis ({discoveredClues.length} av {CLUES.length})
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CLUES.map((clue) => {
            const found = discoveredClues.includes(clue.id);
            const roleObj = DETECTIVE_ROLES.find((r) => r.id === clue.recommendedRole);
            return (
              <div
                key={clue.id}
                className={`p-5 rounded-xl border ${
                  found
                    ? 'bg-white border-slate-200'
                    : 'bg-slate-100/80 border-slate-200/70'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono mb-1.5">
                  <span className="text-slate-500">
                    {clue.code} · {clue.sourceLabel}
                  </span>
                  {found ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Säkrat</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-slate-500">
                      <Lock className="w-3.5 h-3.5" />
                      <span>Ej hittat än</span>
                    </span>
                  )}
                </div>

                {found ? (
                  <>
                    <h4 className="font-display text-base font-bold text-[#0F1E36]">
                      {clue.title}
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed mt-1">
                      {clue.summary}
                    </p>
                  </>
                ) : (
                  <p className="text-sm text-slate-500">
                    Leta här: <strong className="text-slate-700">{clue.sourceLabel}</strong> ({roleObj?.title})
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Revealed Contradictions & Verified Alibis */}
      <section className="space-y-4">
        <h3 className="font-display text-xl font-bold text-[#0F1E36]">
          Avslöjade lögner & kontrollerade alibin ({resolvedClaims.length} av {allClaims.length})
        </h3>

        {resolvedClaims.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-xl p-6 text-sm text-slate-600">
            Inga förhörspåståenden har granskats än. Gå till fliken <strong>Förhör</strong> och jämför vad misstänkta och vittnen säger med era säkrade bevis!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {revealedLies.map((item) => (
              <div
                key={item.id}
                className="bg-red-50/70 border border-red-200 rounded-xl p-5 space-y-1.5"
              >
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-[#C81E1E]">
                  <AlertTriangle className="w-4 h-4" />
                  <span>{item.personName.toUpperCase()} · {item.resolutionTitle}</span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {item.resolutionDetail}
                </p>
              </div>
            ))}

            {confirmedTruths.map((item) => (
              <div
                key={item.id}
                className="bg-emerald-50/70 border border-emerald-200 rounded-xl p-5 space-y-1.5"
              >
                <div className="flex items-center gap-1.5 font-mono text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{item.personName.toUpperCase()} · {item.resolutionTitle}</span>
                </div>
                <p className="text-sm text-slate-800 leading-relaxed">
                  {item.resolutionDetail}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
