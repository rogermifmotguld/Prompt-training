import React, { useState } from 'react';
import { Check, Eye, EyeOff, RotateCcw, Star } from 'lucide-react';
import {
  MathTask,
  WEEKLY_MATH_SHEETS,
  WeekdayId,
} from '../data/gameData';
import {
  playClickSound,
  playCorrectMath,
  playErrorSound,
} from '../utils/sound';

interface WeeklyMathViewProps {
  selectedDay: WeekdayId;
  solvedTaskIds: string[];
  muted: boolean;
  onSelectDay: (dayId: WeekdayId) => void;
  onSolveTask: (taskId: string, dayCompletedBonus: boolean) => void;
  onResetDayTasks: (dayId: WeekdayId) => void;
}

export const WeeklyMathView: React.FC<WeeklyMathViewProps> = ({
  selectedDay,
  solvedTaskIds,
  muted,
  onSelectDay,
  onSolveTask,
  onResetDayTasks,
}) => {
  const sheet =
    WEEKLY_MATH_SHEETS.find((d) => d.id === selectedDay) ?? WEEKLY_MATH_SHEETS[0];

  const unsolvedInDay = sheet.tasks.filter((t) => !solvedTaskIds.includes(t.id));
  const [focusedTaskId, setFocusedTaskId] = useState<string | null>(
    unsolvedInDay[0]?.id ?? sheet.tasks[0].id
  );
  const [showTenFrame, setShowTenFrame] = useState(true);
  const [wrongGuess, setWrongGuess] = useState<number | null>(null);
  const [lastSolvedFeedback, setLastSolvedFeedback] = useState<string | null>(null);

  const activeTask: MathTask =
    sheet.tasks.find((t) => t.id === focusedTaskId) ??
    unsolvedInDay[0] ??
    sheet.tasks[0];

  const solvedCountForDay = sheet.tasks.filter((t) =>
    solvedTaskIds.includes(t.id)
  ).length;
  const isDayComplete = solvedCountForDay === sheet.tasks.length;

  const leftTasks = sheet.tasks.filter((t) => t.column === 'left');
  const rightTasks = sheet.tasks.filter((t) => t.column === 'right');

  const handleSelectDayTab = (dayId: WeekdayId) => {
    playClickSound(muted);
    onSelectDay(dayId);
    const nextSheet = WEEKLY_MATH_SHEETS.find((d) => d.id === dayId)!;
    const firstUnsolved = nextSheet.tasks.find((t) => !solvedTaskIds.includes(t.id));
    setFocusedTaskId(firstUnsolved?.id ?? nextSheet.tasks[0].id);
    setWrongGuess(null);
    setLastSolvedFeedback(null);
  };

  const handleAnswer = (guess: number) => {
    if (guess === activeTask.answer) {
      playCorrectMath(muted);
      const alreadySolved = solvedTaskIds.includes(activeTask.id);
      const willCompleteDay =
        !alreadySolved && solvedCountForDay + 1 === sheet.tasks.length;

      onSolveTask(activeTask.id, willCompleteDay);
      setWrongGuess(null);

      if (alreadySolved) {
        setLastSolvedFeedback(`Rätt igen! ${activeTask.leftAddend} + ${guess} = 10`);
      } else if (willCompleteDay) {
        setLastSolvedFeedback(
          `Hurra! Hela ${sheet.label} klar! +2 mynt + 5 bonusmynt!`
        );
      } else {
        setLastSolvedFeedback(
          `Snyggt! ${activeTask.leftAddend} + ${guess} = 10 (+2 Tassmynt)`
        );
      }

      // Move automatically to next unsolved task in this day
      const remaining = sheet.tasks.filter(
        (t) => t.id !== activeTask.id && !solvedTaskIds.includes(t.id)
      );
      if (remaining.length > 0) {
        setFocusedTaskId(remaining[0].id);
      }
    } else {
      playErrorSound(muted);
      setWrongGuess(guess);
      setLastSolvedFeedback(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header & Weekday Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold text-[#0284C7]">
              Träna 10-kompisarna varje dag i veckan
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
              Veckans matteblad
            </h1>
          </div>
          <div className="text-sm text-slate-600">
            Varje löst uppgift ger <strong className="text-amber-700">+2 Tassmynt</strong> till djuraffären
          </div>
        </div>

        {/* 6 Weekday Selector Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {WEEKLY_MATH_SHEETS.map((day) => {
            const solved = day.tasks.filter((t) => solvedTaskIds.includes(t.id)).length;
            const complete = solved === day.tasks.length;
            const active = day.id === selectedDay;

            return (
              <button
                key={day.id}
                type="button"
                onClick={() => handleSelectDayTab(day.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white'
                    : 'border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-display text-sm font-bold truncate">
                    {day.label}
                  </span>
                  {complete && (
                    <Star
                      className={`w-4 h-4 shrink-0 ${
                        active ? 'text-amber-300 fill-amber-300' : 'text-amber-500 fill-amber-500'
                      }`}
                    />
                  )}
                </div>
                <div
                  className={`text-xs mt-1 tabular-nums ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {solved} / {day.tasks.length} klara
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Layout: Paper Worksheet on Left, Interactive Solver on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Paper Worksheet Reproduction (Left 7 cols) */}
        <div
          className="lg:col-span-7 rounded-2xl border p-6 sm:p-7 transition-colors"
          style={{
            backgroundColor: sheet.surfaceBg,
            borderColor: sheet.borderHex,
          }}
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-slate-900">
                {sheet.label}
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">{sheet.subtitle}</p>
            </div>

            {isDayComplete && (
              <button
                type="button"
                onClick={() => {
                  playClickSound(muted);
                  onResetDayTasks(sheet.id);
                  setFocusedTaskId(sheet.tasks[0].id);
                  setLastSolvedFeedback(null);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Öva dagen igen</span>
              </button>
            )}
          </div>

          {/* 2-Column Worksheet Equations Matching the Real Paper Sheet */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Left Column (7 tasks) */}
            <div className="space-y-2.5">
              {leftTasks.map((task) => {
                const isSolved = solvedTaskIds.includes(task.id);
                const isSelected = activeTask.id === task.id;
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => {
                      playClickSound(muted);
                      setFocusedTaskId(task.id);
                      setWrongGuess(null);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border font-mono text-lg font-bold tabular-nums transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-slate-900 ring-2 ring-slate-900/10 text-slate-900'
                        : isSolved
                        ? 'bg-white/80 border-emerald-300 text-emerald-900'
                        : 'bg-white/90 border-white/80 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span>
                      {task.leftAddend} +{' '}
                      <span
                        className={`inline-block min-w-[2.2rem] text-center border-b-2 ${
                          isSolved
                            ? 'border-emerald-500 text-emerald-700'
                            : 'border-slate-400 text-[#0284C7]'
                        }`}
                      >
                        {isSolved ? task.answer : '___'}
                      </span>{' '}
                      = 10
                    </span>
                    {isSolved && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Right Column (4 tasks) */}
            <div className="space-y-2.5">
              {rightTasks.map((task) => {
                const isSolved = solvedTaskIds.includes(task.id);
                const isSelected = activeTask.id === task.id;
                return (
                  <button
                    key={task.id}
                    type="button"
                    onClick={() => {
                      playClickSound(muted);
                      setFocusedTaskId(task.id);
                      setWrongGuess(null);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border font-mono text-lg font-bold tabular-nums transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-white border-slate-900 ring-2 ring-slate-900/10 text-slate-900'
                        : isSolved
                        ? 'bg-white/80 border-emerald-300 text-emerald-900'
                        : 'bg-white/90 border-white/80 hover:border-slate-300 text-slate-800'
                    }`}
                  >
                    <span>
                      {task.leftAddend} +{' '}
                      <span
                        className={`inline-block min-w-[2.2rem] text-center border-b-2 ${
                          isSolved
                            ? 'border-emerald-500 text-emerald-700'
                            : 'border-slate-400 text-[#0284C7]'
                        }`}
                      >
                        {isSolved ? task.answer : '___'}
                      </span>{' '}
                      = 10
                    </span>
                    {isSolved && <Check className="w-4 h-4 text-emerald-600 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Interactive Math Solver Panel (Right 5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Skriv ditt svar
            </h3>
            <button
              type="button"
              onClick={() => setShowTenFrame((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              {showTenFrame ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showTenFrame ? 'Dölj tiostöd' : 'Visa tiostöd'}</span>
            </button>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 text-center space-y-4">
            <div className="font-mono text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums flex items-center justify-center gap-3">
              <span>{activeTask.leftAddend}</span>
              <span>+</span>
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white border-2 border-[#0284C7] text-[#0284C7]">
                {solvedTaskIds.includes(activeTask.id) ? activeTask.answer : '?'}
              </span>
              <span>=</span>
              <span>10</span>
            </div>

            {showTenFrame && (
              <div className="grid grid-cols-5 gap-2 max-w-[230px] mx-auto bg-white p-3 rounded-xl border border-slate-200">
                {Array.from({ length: 10 }).map((_, idx) => {
                  const filled = idx < activeTask.leftAddend;
                  return (
                    <div
                      key={idx}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        filled
                          ? 'bg-amber-400 text-amber-950 border border-amber-500'
                          : 'bg-slate-100 border-2 border-dashed border-sky-300'
                      }`}
                    >
                      {filled ? '●' : ''}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {lastSolvedFeedback && (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-sm font-semibold text-emerald-900">
              {lastSolvedFeedback}
            </div>
          )}

          {wrongGuess !== null && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2.5 text-sm text-amber-900">
              {activeTask.leftAddend} + {wrongGuess} blir {activeTask.leftAddend + wrongGuess}.
              Pröva ett annat tal så det blir 10!
            </div>
          )}

          {/* Tactile Number Keypad 0–10 */}
          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => handleAnswer(num)}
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
  );
};
