import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, ZoomIn, ZoomOut, CheckCircle2, Film } from 'lucide-react';
import { VIDEO_CLIPS, VideoClip } from '../data/caseData';
import { playClickSound, playClueDiscovered } from '../utils/sound';

interface VideoArchiveViewProps {
  discoveredClues: string[];
  muted: boolean;
  onDiscoverClue: (clueId: string) => void;
}

function formatTimecode(start: string, offsetSec: number): string {
  const [h, m, s] = start.split(':').map(Number);
  const total = h * 3600 + m * 60 + s + Math.floor(offsetSec);
  const hh = String(Math.floor(total / 3600) % 24).padStart(2, '0');
  const mm = String(Math.floor((total % 3600) / 60)).padStart(2, '0');
  const ss = String(total % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

function drawVideoScene(
  ctx: CanvasRenderingContext2D,
  clip: VideoClip,
  timeSec: number,
  zoomed: boolean
) {
  const w = 640;
  const h = 360;
  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Camera zoom transform centered on the key detail
  if (zoomed) {
    if (clip.sceneType === 'atm_sveavagen') {
      ctx.translate(-350, -135);
      ctx.scale(2, 2);
    } else if (clip.sceneType === 'super8_grand') {
      ctx.translate(-395, -240);
      ctx.scale(2, 2);
    } else {
      ctx.translate(-220, -155);
      ctx.scale(1.9, 1.9);
    }
  }

  // Background tint per film stock
  if (clip.sceneType === 'super8_grand') {
    ctx.fillStyle = '#1d1914';
  } else {
    ctx.fillStyle = '#11161d';
  }
  ctx.fillRect(0, 0, w, h);

  // Perspective street & sidewalk
  ctx.fillStyle = clip.sceneType === 'super8_grand' ? '#2c251d' : '#1e2530';
  ctx.fillRect(0, 235, w, 125);
  ctx.strokeStyle = 'rgba(255,255,255,0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 235);
  ctx.lineTo(w, 235);
  ctx.stroke();

  // Buildings in background
  ctx.fillStyle = clip.sceneType === 'super8_grand' ? '#262019' : '#171d26';
  ctx.fillRect(20, 45, 190, 190);
  ctx.fillRect(230, 60, 175, 175);
  ctx.fillRect(425, 35, 195, 200);

  // Glowing shop windows
  ctx.fillStyle =
    clip.sceneType === 'super8_grand' ? 'rgba(255, 198, 92, 0.35)' : 'rgba(226, 232, 240, 0.18)';
  ctx.fillRect(45, 120, 75, 75);
  ctx.fillRect(255, 130, 95, 65);
  ctx.fillRect(465, 125, 110, 70);

  // Streetlamp glow
  const lampX = clip.sceneType === 'street_kungsgatan' ? 500 : 185;
  const grad = ctx.createRadialGradient(lampX, 75, 5, lampX, 75, 145);
  grad.addColorStop(
    0,
    clip.sceneType === 'super8_grand' ? 'rgba(255, 204, 102, 0.48)' : 'rgba(248, 250, 252, 0.25)'
  );
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Streetlamp post
  ctx.fillStyle = '#0a0d12';
  ctx.fillRect(lampX - 3, 75, 6, 160);
  ctx.beginPath();
  ctx.arc(lampX, 75, 8, 0, Math.PI * 2);
  ctx.fillStyle = clip.sceneType === 'super8_grand' ? '#fde68a' : '#e2e8f0';
  ctx.fill();

  const progress = Math.min(1, Math.max(0, timeSec / clip.durationSec));

  if (clip.sceneType === 'atm_sveavagen') {
    // Sign: SVEAVÄGEN 40
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.fillText('BANKOMAT · SVEAVÄGEN 40', 42, 110);

    // Folke & Astrid walking left-to-right in foreground
    const coupleX = 90 + progress * 220;
    const bob = Math.sin(timeSec * 5) * 2;
    // Folke
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(coupleX, 178 + bob, 20, 48);
    ctx.beginPath();
    ctx.arc(coupleX + 10, 167 + bob, 9, 0, Math.PI * 2);
    ctx.fill();
    // Astrid
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(coupleX + 24, 182 - bob, 18, 44);
    ctx.beginPath();
    ctx.arc(coupleX + 33, 172 - bob, 8, 0, Math.PI * 2);
    ctx.fill();

    // Pursuer in dark jacket & cap walking behind
    const pursuerX = 285 + progress * 115;
    const isUsingRadio = timeSec >= 4.5 && timeSec <= 9.5;
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(pursuerX, 174 + bob, 26, 52);
    // Cap & head
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(pursuerX + 13, 163 + bob, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#090d16';
    ctx.fillRect(pursuerX + 4, 152 + bob, 22, 6); // cap brim

    // Arm & Walkie-talkie with RED ANTENNA KNOB!
    if (isUsingRadio) {
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(pursuerX + 22, 186 + bob);
      ctx.lineTo(pursuerX + 34, 170 + bob);
      ctx.stroke();

      // Radio body
      ctx.fillStyle = '#020617';
      ctx.fillRect(pursuerX + 31, 157 + bob, 8, 16);
      // Antenna + bright red tip
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pursuerX + 35, 157 + bob);
      ctx.lineTo(pursuerX + 35, 144 + bob);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(pursuerX + 35, 143 + bob, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#ef4444';
      ctx.fill();

      // Subtle inspection ring when paused/at moment
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(pursuerX + 35, 154 + bob, 22, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (clip.sceneType === 'super8_grand') {
    // Biograf Grand Neon Sign
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(38, 68, 130, 34);
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 16px Bricolage Grotesque, sans-serif';
    ctx.fillText('GRAND BIO', 55, 91);

    // Crowd silhouette near theater
    for (let i = 0; i < 4; i++) {
      const cx = 65 + i * 28 + Math.sin(timeSec * 2 + i) * 6;
      ctx.fillStyle = '#443a31';
      ctx.fillRect(cx, 188, 16, 46);
      ctx.beginPath();
      ctx.arc(cx + 8, 178, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Red Phone Booth on the right side
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(465, 128, 46, 107);
    ctx.fillStyle = 'rgba(254, 243, 199, 0.25)';
    ctx.fillRect(473, 140, 30, 52);

    // Watcher standing next to booth
    const isBootFocus = timeSec >= 6.5;
    ctx.fillStyle = '#1e293b'; // dark blue jacket
    ctx.fillRect(425, 175, 24, 46);
    ctx.beginPath();
    ctx.arc(437, 164, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#a89f91';
    ctx.fill();
    // Large winter boots (Tretorn 44)
    ctx.fillStyle = '#090d16';
    ctx.fillRect(423, 221, 13, 14);
    ctx.fillRect(438, 221, 13, 14);
    // Snow footprints next to boots
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.ellipse(412, 244, 8, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.ellipse(430, 248, 8, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (isBootFocus) {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(435, 232, 26, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // Kungsgatan Korvkiosk
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(240, 118, 140, 117);
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(246, 102, 128, 22);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('KORVKIOSK', 274, 117);
    // Counter window
    ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
    ctx.fillRect(258, 145, 104, 45);

    // Henrik Ek in LIGHT BEIGE TRENCHCOAT calmly standing in line
    const henrikX = 215 + Math.sin(timeSec) * 3;
    ctx.fillStyle = '#d6c7ae'; // Light beige trenchcoat!
    ctx.fillRect(henrikX, 174, 24, 54);
    ctx.fillStyle = '#e2d6c3';
    ctx.beginPath();
    ctx.arc(henrikX + 12, 163, 9, 0, Math.PI * 2);
    ctx.fill();
    // Legs
    ctx.fillStyle = '#334155';
    ctx.fillRect(henrikX + 4, 228, 6, 10);
    ctx.fillRect(henrikX + 14, 228, 6, 10);

    if (timeSec >= 4.5) {
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(henrikX + 12, 195, 32, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Winter snow particles deterministic by time
  ctx.fillStyle = 'rgba(255,255,255,0.45)';
  for (let i = 0; i < 38; i++) {
    const sx = ((i * 73 + timeSec * (22 + (i % 5) * 6)) % w);
    const sy = ((i * 41 + timeSec * (35 + (i % 4) * 10)) % h);
    ctx.fillRect(sx, sy, 2, 2);
  }

  ctx.restore();

  // HUD Overlays (always unzoomed)
  ctx.fillStyle = 'rgba(0,0,0,0.62)';
  ctx.fillRect(14, 14, 245, 28);
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 12px JetBrains Mono, monospace';
  ctx.fillText(clip.cameraLabel, 24, 32);

  ctx.fillStyle = 'rgba(0,0,0,0.68)';
  ctx.fillRect(14, h - 42, 225, 28);
  ctx.fillStyle = '#ef4444';
  ctx.beginPath();
  ctx.arc(28, h - 28, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 13px JetBrains Mono, monospace';
  ctx.fillText(`28 FEB 1986  ${formatTimecode(clip.dateTimeStart, timeSec)}`, 40, h - 24);
}

export const VideoArchiveView: React.FC<VideoArchiveViewProps> = ({
  discoveredClues,
  muted,
  onDiscoverClue,
}) => {
  const [selectedClipId, setSelectedClipId] = useState<string>(VIDEO_CLIPS[0].id);
  const [playing, setPlaying] = useState<boolean>(true);
  const [timeSec, setTimeSec] = useState<number>(0);
  const [zoomed, setZoomed] = useState<boolean>(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const clip = VIDEO_CLIPS.find((c) => c.id === selectedClipId) ?? VIDEO_CLIPS[0];
  const isAtClueMoment = Math.abs(timeSec - clip.clueTimestampSec) <= 2.4;
  const clueAlreadyFound = clip.clueId ? discoveredClues.includes(clip.clueId) : false;

  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTimeSec((prev) => {
        const next = prev + dt;
        return next >= clip.durationSec ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, clip.durationSec]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawVideoScene(ctx, clip, timeSec, zoomed);
  }, [clip, timeSec, zoomed]);

  const handleSelectClip = (id: string) => {
    playClickSound(muted);
    setSelectedClipId(id);
    setTimeSec(0);
    setZoomed(false);
    setPlaying(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-slate-500 mb-1">
            TEKNISKA ROTELN · UPPHITTADE ÖVERVAKNINGS- & PRIVATFILMER
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0F1E36]">
            Filmarkiv (VHS & Super-8)
          </h2>
        </div>
        <p className="text-sm text-slate-600">
          Spela upp klippen, pausa vid rätt sekund och förstora bilden för att säkra bildbevis.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Clip Selector */}
        <div className="lg:col-span-4 space-y-3">
          {VIDEO_CLIPS.map((item) => {
            const active = item.id === selectedClipId;
            const found = item.clueId && discoveredClues.includes(item.clueId);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectClip(item.id)}
                className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                  active
                    ? 'bg-[#0F1E36] border-[#0F1E36] text-white'
                    : 'bg-white border-slate-200 hover:border-slate-300 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-mono">
                  <span className={active ? 'text-slate-300' : 'text-slate-500'}>
                    {item.cameraLabel}
                  </span>
                  {found && (
                    <span className={active ? 'text-emerald-300' : 'text-emerald-700'}>
                      Säkrat
                    </span>
                  )}
                </div>
                <div className="font-display font-bold text-base leading-snug flex items-start gap-2">
                  <Film className={`w-4 h-4 mt-1 shrink-0 ${active ? 'text-sky-300' : 'text-[#0369A1]'}`} />
                  <span>{item.title}</span>
                </div>
                <div className={`text-xs ${active ? 'text-slate-300' : 'text-slate-600'}`}>
                  {item.location} · Start {item.dateTimeStart}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: VHS Video Player */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-4 sm:p-6 space-y-5">
          <div className="relative rounded-lg overflow-hidden bg-black border border-slate-800">
            <canvas
              ref={canvasRef}
              width={640}
              height={360}
              className="w-full h-auto block"
            />
            <div className="vhs-scanlines pointer-events-none absolute inset-0 opacity-45" />
          </div>

          {/* Video Controls */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    setPlaying((p) => !p);
                  }}
                  className="px-4 py-2 rounded-lg bg-[#0F1E36] hover:bg-[#1E3A5F] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  <span>{playing ? 'Pausa' : 'Spela'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    setTimeSec(0);
                    setPlaying(true);
                  }}
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Börja om</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playClickSound(muted);
                    setZoomed((z) => !z);
                  }}
                  className={`px-3 py-2 rounded-lg border text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                    zoomed
                      ? 'bg-sky-50 border-[#0369A1] text-[#0369A1]'
                      : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  <span>{zoomed ? 'Normal vy' : 'Förstora (x2)'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  playClickSound(muted);
                  setTimeSec(clip.clueTimestampSec);
                  setPlaying(false);
                }}
                className="px-3.5 py-2 rounded-lg border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs sm:text-sm font-semibold cursor-pointer"
              >
                Hoppa till nyckelögonblick ({clip.clueTimestampLabel})
              </button>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-500 tabular-nums w-16">
                {formatTimecode(clip.dateTimeStart, timeSec)}
              </span>
              <input
                type="range"
                min={0}
                max={clip.durationSec}
                step={0.2}
                value={timeSec}
                onChange={(e) => {
                  setPlaying(false);
                  setTimeSec(Number(e.target.value));
                }}
                aria-label="Spola i filmklippet"
                className="flex-1 accent-[#0369A1] cursor-pointer"
              />
              <span className="font-mono text-xs text-slate-500 tabular-nums">
                {clip.durationSec}s
              </span>
            </div>
          </div>

          {/* Analysis & Clue Capture */}
          <div className="p-4 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-3">
            <div className="text-sm text-slate-700 leading-relaxed">{clip.description}</div>

            {isAtClueMoment ? (
              <div className="p-3.5 rounded-lg bg-amber-50 border border-amber-200 space-y-3">
                <div className="font-mono text-xs text-amber-900 font-bold">
                  VIKTIG OBSERVATION VID KL. {clip.clueTimestampLabel}
                </div>
                <p className="text-sm text-slate-900 font-medium leading-relaxed">
                  {clip.clueHighlightText}
                </p>

                {clip.clueId && (
                  clueAlreadyFound ? (
                    <div className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                      <span>Bildbeviset är sparat i Bevistavlan</span>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        playClueDiscovered(muted);
                        onDiscoverClue(clip.clueId!);
                      }}
                      className="px-4 py-2.5 rounded-lg bg-[#C81E1E] hover:bg-[#991B1B] text-white text-sm font-semibold transition-colors cursor-pointer"
                    >
                      Säkra bildbevis till Bevistavlan
                    </button>
                  )
                )}
              </div>
            ) : (
              <div className="text-xs text-slate-500">
                Tips: Låt filmen rulla till {clip.clueTimestampLabel} eller klicka på ”Hoppa till nyckelögonblick” för att granska detaljen.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
