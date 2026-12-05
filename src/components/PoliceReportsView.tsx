import React, { useState } from 'react';
import { FileText, CheckCircle2, Stamp } from 'lucide-react';
import { POLICE_REPORTS } from '../data/caseData';
import { playClickSound, playClueDiscovered } from '../utils/sound';

interface PoliceReportsViewProps {
  discoveredClues: string[];
  muted: boolean;
  onDiscoverClue: (clueId: string) => void;
}

export const PoliceReportsView: React.FC<PoliceReportsViewProps> = ({
  discoveredClues,
  muted,
  onDiscoverClue,
}) => {
  const [selectedId, setSelectedId] = useState<string>(POLICE_REPORTS[0].id);

  const report = POLICE_REPORTS.find((r) => r.id === selectedId) ?? POLICE_REPORTS[0];
  const isClueFound = report.clueId ? discoveredClues.includes(report.clueId) : false;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-slate-500 mb-1">
            STOCKHOLMSPOLISENS UTREDNINGSAKT · DIARIENUMMER K-86-0228
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36]">
            Polisrapporter & Labbanalyser
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          Läs alla sex rapporter noggrant och spara nyckelspår till lagets Bevistavla.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Dossier List */}
        <div className="lg:col-span-4 space-y-2.5">
          {POLICE_REPORTS.map((rep) => {
            const active = rep.id === selectedId;
            const found = rep.clueId && discoveredClues.includes(rep.clueId);
            return (
              <button
                key={rep.id}
                type="button"
                onClick={() => {
                  playClickSound(muted);
                  setSelectedId(rep.id);
                }}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1 ${
                  active
                    ? 'bg-[#0F1E36] border-[#0F1E36] text-white'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className={active ? 'text-slate-300' : 'text-slate-500'}>
                    {rep.number}
                  </span>
                  {found && (
                    <span className={active ? 'text-emerald-300' : 'text-emerald-700'}>
                      Säkrat
                    </span>
                  )}
                </div>
                <div className="font-display font-bold text-base leading-snug flex items-start gap-2">
                  <FileText className={`w-4 h-4 mt-1 shrink-0 ${active ? 'text-sky-300' : 'text-[#0369A1]'}`} />
                  <span>{rep.title}</span>
                </div>
                <div className={`text-xs ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                  {rep.classification} · {rep.date}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Official 1986 Police Report Sheet */}
        <article className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div className="space-y-1.5">
              <div className="font-mono text-xs text-slate-500">
                {report.number} · {report.department}
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0F1E36]">
                {report.title}
              </h3>
              <div className="text-xs font-mono text-slate-500">
                Upprättad: {report.date}
              </div>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-[#C81E1E] text-[#C81E1E] font-mono text-xs font-bold rounded shrink-0 self-start">
              <Stamp className="w-3.5 h-3.5" />
              <span>{report.classification.toUpperCase()}</span>
            </div>
          </div>

          <p className="text-base text-slate-700 leading-relaxed">
            {report.summary}
          </p>

          <div className="space-y-6">
            {report.sections.map((section) => (
              <div key={section.heading} className="space-y-3">
                <h4 className="font-display text-sm font-bold text-[#0F1E36] uppercase tracking-wide">
                  {section.heading}
                </h4>
                <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 overflow-hidden">
                  {section.rows.map((row) => (
                    <div
                      key={row.label}
                      className={`px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4 ${
                        row.highlight ? 'bg-amber-50/60' : 'bg-white'
                      }`}
                    >
                      <span className="text-sm font-medium text-slate-600">
                        {row.label}
                      </span>
                      <span
                        className={`text-sm font-semibold tabular-nums sm:text-right ${
                          row.highlight ? 'text-[#0F1E36]' : 'text-slate-900'
                        }`}
                      >
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {report.clueId && (
            <div className="pt-4 border-t border-slate-100">
              {isClueFound ? (
                <div className="px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm font-semibold flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                  <span>Spåret från denna rapport är sparat i Bevistavlan</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    playClueDiscovered(muted);
                    onDiscoverClue(report.clueId!);
                  }}
                  className="px-5 py-3 rounded-lg bg-[#0F1E36] hover:bg-[#1E3A5F] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  {report.clueButtonLabel ?? 'Säkra spår till Bevistavlan'}
                </button>
              )}
            </div>
          )}
        </article>
      </div>
    </div>
  );
};
