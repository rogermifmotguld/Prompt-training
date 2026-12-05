import React, { useState } from 'react';
import { X, CheckCircle2, AlertCircle, Award, RotateCcw } from 'lucide-react';
import { ACCUSATION_QUESTIONS, DETECTIVE_ROLES, DetectiveRoleId } from '../data/caseData';
import bjornPortrait from '../assets/images/suspect_bjorn_holm_1796466512480.jpg';
import { PressConferenceFilm } from './PressConferenceFilm';
import { playClickSound, playErrorSound, playVictoryFanfare } from '../utils/sound';

interface SolveCaseModalProps {
  detectiveNames: Record<DetectiveRoleId, string>;
  discoveredCount: number;
  totalClues: number;
  muted: boolean;
  onClose: () => void;
  onRestart: () => void;
}

export const SolveCaseModal: React.FC<SolveCaseModalProps> = ({
  detectiveNames,
  discoveredCount,
  totalClues,
  muted,
  onClose,
  onRestart,
}) => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [solved, setSolved] = useState(false);

  const allAnswered = ACCUSATION_QUESTIONS.every((q) => Boolean(answers[q.id]));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allAnswered) return;
    setSubmitted(true);
    const allCorrect = ACCUSATION_QUESTIONS.every(
      (q) => answers[q.id] === q.correctOptionId
    );
    if (allCorrect) {
      playVictoryFanfare(muted);
      setSolved(true);
    } else {
      playErrorSound(muted);
    }
  };

  const teamNamesList = DETECTIVE_ROLES.map(
    (r) => detectiveNames[r.id]?.trim() || r.defaultName
  ).join(', ');

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="solve-case-title"
    >
      <div
        className={`bg-white border border-slate-200 rounded-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-pop-in ${
          solved ? 'max-w-4xl' : 'max-w-3xl'
        }`}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4 sticky top-0 bg-white z-10">
          <div>
            <div className="font-mono text-xs text-slate-500">
              ÅKLAGARENS BEVISPRÖVNING · {discoveredCount}/{totalClues} SPÅR SÄKRADE
            </div>
            <h2
              id="solve-case-title"
              className="font-display text-xl sm:text-2xl font-bold text-[#0F1E36]"
            >
              {solved ? 'Fallet löst! Mördaren gripen' : 'Lämna in åtalet — Lös mordet'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
            aria-label="Stäng fönster"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {solved ? (
          <div className="p-6 sm:p-8 space-y-6">
            {/* Fictional 1986 Police Press Conference Film */}
            <PressConferenceFilm teamNamesList={teamNamesList} muted={muted} />

            {/* 1986 Newspaper Front Page Celebration */}
            <div className="border-2 border-[#0F1E36] rounded-lg p-6 bg-[#FAF8F2] space-y-4">
              <div className="flex items-center justify-between border-b-2 border-[#0F1E36] pb-3">
                <span className="font-display font-extrabold text-xl tracking-tight text-[#0F1E36]">
                  STOCKHOLMS EXTRABLAD
                </span>
                <span className="font-mono text-xs text-slate-600">
                  MARS 1986 · SPECIALUPPLAGA
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                <img
                  src={bjornPortrait}
                  alt="Gripen misstänkt Björn Holm"
                  referrerPolicy="no-referrer"
                  className="w-28 h-28 rounded object-cover border border-slate-400 shrink-0"
                />
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-[#C81E1E]">
                    EXTRA · GENOMBROTT PÅ SVEAVÄGEN
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F1E36] leading-tight">
                    TRE UNGA DETEKTIVER KNÄCKTE GÅTAN!
                  </h3>
                  <p className="text-sm text-slate-800 leading-relaxed">
                    Spaningsledningen riktar ett stort tack till{' '}
                    <strong className="font-bold">{teamNamesList}</strong> som
                    genom skarpt samarbete avslöjade säkerhetsvakten{' '}
                    <strong>Björn Holm</strong>, genomskådade systern Ullas falska alibi
                    och band stöldvapnet från Hamngatan till brottsplatsen.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 font-display font-bold text-[#0F1E36]">
                <Award className="w-5 h-5 text-amber-600" />
                <span>Så hängde allt ihop:</span>
              </div>
              <div className="space-y-2.5">
                {ACCUSATION_QUESTIONS.map((q) => (
                  <div
                    key={q.id}
                    className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-sm text-slate-800"
                  >
                    <div className="font-semibold text-emerald-950">{q.question}</div>
                    <div className="mt-1 text-slate-700">{q.explanation}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold cursor-pointer"
              >
                Tillbaka till materialet
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="px-5 py-2.5 rounded-lg bg-[#0F1E36] hover:bg-[#1E3A5F] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Spela igen från början</span>
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            <p className="text-sm text-slate-700 leading-relaxed">
              Diskutera tillsammans i laget ({teamNamesList}) och svara på alla fyra frågor för att få åklagaren att godkänna ert åtal.
            </p>

            <div className="space-y-6">
              {ACCUSATION_QUESTIONS.map((q) => {
                const selected = answers[q.id];
                const isWrongAfterSubmit =
                  submitted && selected && selected !== q.correctOptionId;
                const isRightAfterSubmit =
                  submitted && selected && selected === q.correctOptionId;

                return (
                  <div key={q.id} className="space-y-2.5">
                    <div className="font-display font-bold text-base text-[#0F1E36]">
                      {q.question}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const checked = selected === opt.id;
                        return (
                          <label
                            key={opt.id}
                            className={`flex items-start gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                              checked
                                ? 'bg-sky-50 border-[#0369A1]'
                                : 'bg-[#F8FAFC] border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name={q.id}
                              value={opt.id}
                              checked={checked}
                              onChange={() => {
                                playClickSound(muted);
                                setSubmitted(false);
                                setAnswers((prev) => ({ ...prev, [q.id]: opt.id }));
                              }}
                              className="mt-1 accent-[#0369A1]"
                            />
                            <span className="text-sm font-medium text-slate-900 leading-snug">
                              {opt.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>

                    {isWrongAfterSubmit && (
                      <div className="flex items-center gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded p-2.5">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        <span>Det här svaret stämmer inte med alla ledtrådar. Kolla era bevis igen!</span>
                      </div>
                    )}
                    {isRightAfterSubmit && (
                      <div className="flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 rounded p-2.5">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Helt rätt! Det här stämmer med utredningen.</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200">
              <div className="text-xs text-slate-500">
                Tips: Har ni minst 6–8 säkrade spår blir åtalet mycket lättare!
              </div>
              <button
                type="submit"
                disabled={!allAnswered}
                className={`px-6 py-3 rounded-lg font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  allAnswered
                    ? 'bg-[#C81E1E] hover:bg-[#991B1B] text-white'
                    : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                }`}
              >
                Pröva åtalet nu
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
