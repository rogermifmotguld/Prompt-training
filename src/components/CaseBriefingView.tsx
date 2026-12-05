import React from 'react';
import { MapPin, FileText, Film, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { DETECTIVE_ROLES, DetectiveRoleId } from '../data/caseData';
import crimeSceneImg from '../assets/images/crime_scene_sveavagen_1986_1796466514005.jpg';

interface CaseBriefingViewProps {
  detectiveNames: Record<DetectiveRoleId, string>;
  onChangeName: (roleId: DetectiveRoleId, name: string) => void;
  onStartInvestigation: () => void;
}

export const CaseBriefingView: React.FC<CaseBriefingViewProps> = ({
  detectiveNames,
  onChangeName,
  onStartInvestigation,
}) => {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* Hero Split: Crime Scene Briefing */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-slate-500">
              <span>AKT K-86-0228</span>
              <span aria-hidden="true">·</span>
              <span>FREDAG 28 FEBRUARI 1986</span>
              <span aria-hidden="true">·</span>
              <span className="text-red-700 font-semibold">KL. 23:21 SVEAVÄGEN</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#0F1E36] leading-[1.1] text-balance">
              Mysteriet på Sveavägen 1986
            </h1>

            <p className="text-base text-slate-700 leading-relaxed max-w-2xl">
              En snöslaskig vinterkväll i centrala Stockholm blir Sveriges statsminister
              Folke Lind skjuten på öppen gata när han promenerar hem från Biograf Grand
              utan livvakter. Fallet är inspirerat av det kända Olof Palme-mordet — men
              i det här spelet finns alla ledtrådar som krävs för att{' '}
              <strong className="font-semibold text-slate-900">
                tre skarpa detektiver ska kunna lösa gåtan helt och hållet!
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-slate-100">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
              <MapPin className="w-4 h-4 text-[#0369A1] mb-1.5" />
              <div className="text-sm font-semibold text-slate-900">80-talskarta</div>
              <div className="text-xs text-slate-600">10 platser & flyktväg</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
              <FileText className="w-4 h-4 text-[#0369A1] mb-1.5" />
              <div className="text-sm font-semibold text-slate-900">6 Rapporter</div>
              <div className="text-xs text-slate-600">SKL, kvitton & register</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
              <Film className="w-4 h-4 text-[#0369A1] mb-1.5" />
              <div className="text-sm font-semibold text-slate-900">3 Filmklipp</div>
              <div className="text-xs text-slate-600">Övervakning & Super-8</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200/70">
              <Users className="w-4 h-4 text-[#0369A1] mb-1.5" />
              <div className="text-sm font-semibold text-slate-900">7 Förhör</div>
              <div className="text-xs text-slate-600">Avslöja ljugande vittnen</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-[#0F1E36]">
          <img
            src={crimeSceneImg}
            alt="Snöig gata och stentrappa i centrala Stockholm på kvällen 1986"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1E36]/90 via-[#0F1E36]/30 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
            <div className="font-mono text-xs text-slate-300 mb-1">
              BROTTSPLATS · NORRMALM
            </div>
            <div className="text-sm sm:text-base font-medium leading-snug">
              Korsningen Sveavägen / Tunnelgatan. Gärningsmannen försvann uppför trapporna in i vinternatten.
            </div>
          </div>
        </div>
      </section>

      {/* Three Detectives Team Setup */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="space-y-1">
            <div className="font-mono text-xs text-slate-500">
              SPANINGSGRUPP TRE · ÅLDER 8–12 ÅR
            </div>
            <h2 className="font-display text-2xl font-bold text-[#0F1E36]">
              Skriv in era tre detektivnamn
            </h2>
            <p className="text-sm text-slate-600">
              Ni samarbetar kring samma utredningsbord. Varje detektiv kan ta ansvar för sitt specialområde — eller så hjälps ni åt med allt!
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-600 shrink-0">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>Åldersanpassat polismaterial</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {DETECTIVE_ROLES.map((role, index) => (
            <div
              key={role.id}
              className="p-5 rounded-lg bg-[#F8FAFC] border border-slate-200 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                  <span>DETEKTIV 0{index + 1}</span>
                  <span>{role.title}</span>
                </div>
                <label className="block">
                  <span className="sr-only">{role.title} namn</span>
                  <input
                    type="text"
                    maxLength={24}
                    value={detectiveNames[role.id]}
                    onChange={(e) => onChangeName(role.id, e.target.value)}
                    placeholder={role.defaultName}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-slate-900 font-semibold text-base focus:outline-none focus:ring-2 focus:ring-[#0369A1] focus:border-[#0369A1]"
                  />
                </label>
                <div className="text-sm font-semibold text-[#0F1E36]">
                  Ansvar: {role.responsibility}
                </div>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed pt-2 border-t border-slate-200/70">
                Tips: {role.tip}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <div className="text-sm text-slate-600">
            Målet: Samla bevis från kartan, rapporterna och filmerna — avslöja lögnerna i förhören — och lämna in åtalet!
          </div>
          <button
            type="button"
            onClick={onStartInvestigation}
            className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-[#C81E1E] hover:bg-[#991B1B] text-white font-semibold text-base flex items-center justify-center gap-2.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <span>Öppna utredningen</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>
    </main>
  );
};
