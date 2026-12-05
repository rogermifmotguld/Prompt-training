import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Tv } from 'lucide-react';
import bjornPortrait from '../assets/images/suspect_bjorn_holm_1796466512480.jpg';
import henrikPortrait from '../assets/images/suspect_henrik_ek_1796466512735.jpg';
import karinPortrait from '../assets/images/suspect_karin_sjoberg_1796466513213.jpg';
import gregerPortrait from '../assets/images/suspect_greger_blom_1796466515400.jpg';

interface PressConferenceFilmProps {
  teamNamesList: string;
  muted: boolean;
}

interface Chapter {
  id: number;
  startSec: number;
  endSec: number;
  label: string;
  headline: string;
  speech: string;
}

const TOTAL_DURATION = 48;

function buildChapters(teamNamesList: string): Chapter[] {
  return [
    {
      id: 0,
      startSec: 0,
      endSec: 8,
      label: '1. Inledning',
      headline: 'EXTRA SÄNDNING · KLARA POLISSTATION',
      speech: `Välkomna till polisens presskonferens. Tack vare det enastående arbetet av ${teamNamesList} är mordet på statsminister Folke Lind nu helt uppklarat.`,
    },
    {
      id: 1,
      startSec: 8,
      endSec: 16,
      label: '2. Oskyldiga frias',
      headline: 'TRE MISSTÄNKTA HELT AVSKRIVNA',
      speech:
        'Karin Sjöberg var på tunnelbanan 23:16. Henrik Ek stod i korvkön på Kungsgatan 23:22. Och Greger Blom låg gipsad på Sabbatsbergs sjukhus hela kvällen.',
    },
    {
      id: 2,
      startSec: 16,
      endSec: 24,
      label: '3. Tekniska bevis',
      headline: 'SKL & VAPENREGISTRET BINDER VAPNET',
      speech:
        'En .357 Magnum stals från Hamngatan 12 med en väktarnyckel utan brytmärken. På brottsplatsen fanns skoavtryck i storlek 44 och en tappad röd antennknopp.',
    },
    {
      id: 3,
      startSec: 24,
      endSec: 32,
      label: '4. Falskt alibi',
      headline: 'SYSTERN ULLA AVSLÖJAD SOM LJUGANDE VITTNE',
      speech:
        'Kioskbiträdet Ulla Lindqvist påstod att hennes bror köpte kaffe 23:20. Men kassarullen bevisar att kiosken stängde 23:00 — sista kaffet såldes redan 22:20!',
    },
    {
      id: 4,
      startSec: 32,
      endSec: 40,
      label: '5. Rekonstruktion',
      headline: 'SÅ GICK MORDET TILL KL. 23:12–23:23',
      speech:
        'Gärningsmannen spanade vid Biograf Grand, följde efter i mörkblå jacka med polisradio på 79.4 MHz, sköt kl. 23:21 och flydde uppför 89 trappsteg till David Bagares gata.',
    },
    {
      id: 5,
      startSec: 40,
      endSec: 48,
      label: '6. Mördaren avslöjas',
      headline: 'BJÖRN HOLM GRIPEN & HÄKTAD',
      speech:
        'I mörkblå jackan fanns krutstänk på höger ärm, och i Björn Holms skåp låg Tretorn-kängor storlek 44 och radion utan röd knopp. Fallet är löst!',
    },
  ];
}

function drawPressConferenceFrame(
  ctx: CanvasRenderingContext2D,
  timeSec: number,
  chapters: Chapter[],
  images: Record<string, HTMLImageElement | null>
) {
  const w = 640;
  const h = 360;
  const chapterIndex = Math.min(
    chapters.length - 1,
    Math.max(0, Math.floor(timeSec / 8))
  );
  const localT = (timeSec % 8) / 8;

  ctx.save();
  ctx.clearRect(0, 0, w, h);

  // Studio wall backdrop (1986 Swedish police press room navy & wood)
  ctx.fillStyle = '#0F1E36';
  ctx.fillRect(0, 0, w, h);

  // Subtle vertical acoustic panels on wall
  ctx.fillStyle = '#142746';
  for (let x = 20; x < w; x += 48) {
    ctx.fillRect(x, 0, 22, 265);
  }

  // Official Police Emblem Shield on left wall
  ctx.fillStyle = '#1E3A5F';
  ctx.beginPath();
  ctx.roundRect(28, 30, 120, 74, 8);
  ctx.fill();
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#E2E8F0';
  ctx.font = 'bold 11px JetBrains Mono, monospace';
  ctx.fillText('POLISEN', 62, 56);
  ctx.fillStyle = '#93C5FD';
  ctx.font = '10px JetBrains Mono, monospace';
  ctx.fillText('NORRMALM 1986', 47, 74);
  ctx.fillText('AKT K-86-0228', 47, 90);

  // Presentation Screen Board (right/center-right)
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.roundRect(175, 24, 435, 215, 6);
  ctx.fill();
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Draw chapter-specific evidence board on the screen!
  if (chapterIndex === 0) {
    // Chapter 1: Intro + Press conference title
    ctx.fillStyle = '#0F1E36';
    ctx.font = 'bold 20px Bricolage Grotesque, sans-serif';
    ctx.fillText('PRESSKONFERENS: FALLET LÖST', 202, 72);

    ctx.fillStyle = '#C81E1E';
    ctx.fillRect(202, 86, 90, 4);

    ctx.fillStyle = '#334155';
    ctx.font = '13px Plus Jakarta Sans, sans-serif';
    ctx.fillText('Spaningsledningen redovisar samtliga bevis,', 202, 120);
    ctx.fillText('förhör och rekonstruktionen från den 28 februari.', 202, 142);

    ctx.fillStyle = '#0369A1';
    ctx.fillRect(202, 166, 380, 48);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 13px JetBrains Mono, monospace';
    ctx.fillText('SÄRSKILT TACK TILL SPANINGSGRUPP TRE', 218, 195);
  } else if (chapterIndex === 1) {
    // Chapter 2: Three Innocent Suspects cleared
    ctx.fillStyle = '#0F1E36';
    ctx.font = 'bold 15px Bricolage Grotesque, sans-serif';
    ctx.fillText('AVSKRIVNA MISSTÄNKTA (ALIBI BEKRÄFTADE)', 195, 52);

    const cleared = [
      { key: 'karin', name: 'Karin Sjöberg', note: 'T-bana 23:16', x: 195 },
      { key: 'henrik', name: 'Henrik Ek', note: 'Korvkiosk 23:22', x: 335 },
      { key: 'greger', name: 'Greger Blom', note: 'Gipsad 21:05', x: 475 },
    ];

    cleared.forEach((c, idx) => {
      const img = images[c.key];
      ctx.save();
      ctx.fillStyle = '#E2E8F0';
      ctx.fillRect(c.x, 68, 112, 95);
      if (img && img.complete) {
        ctx.drawImage(img, c.x, 68, 112, 95);
      }
      ctx.strokeStyle = '#CBD5E1';
      ctx.strokeRect(c.x, 68, 112, 95);

      ctx.fillStyle = '#0F1E36';
      ctx.font = 'bold 12px Plus Jakarta Sans, sans-serif';
      ctx.fillText(c.name, c.x, 180);
      ctx.fillStyle = '#475569';
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.fillText(c.note, c.x, 196);

      // Green stamp appears sequentially
      if (localT > idx * 0.22) {
        ctx.strokeStyle = '#047857';
        ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(236, 253, 245, 0.92)';
        ctx.fillRect(c.x + 8, 102, 96, 26);
        ctx.strokeRect(c.x + 8, 102, 96, 26);
        ctx.fillStyle = '#047857';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText('AVSKRIVEN', c.x + 22, 119);
      }
      ctx.restore();
    });
  } else if (chapterIndex === 2) {
    // Chapter 3: Forensic Evidence
    ctx.fillStyle = '#0F1E36';
    ctx.font = 'bold 15px Bricolage Grotesque, sans-serif';
    ctx.fillText('TEKNISKA SPÅR & VAPENREGISTER', 195, 52);

    const items = [
      { code: 'VAPEN', text: '.357 Magnum stulen 25 feb med väktarnyckel (Hamngatan 12)' },
      { code: 'SKOR', text: 'Tretorn Vinter-kängor storlek 44 i snön (Grand → Trappan)' },
      { code: 'RADIO', text: 'Röd antennknopp tappad vid Tunnelgatan (79.4 MHz)' },
      { code: 'JACKA', text: 'Mörkblå täckjacka med krutstänk på höger ärm' },
    ];

    items.forEach((it, idx) => {
      const y = 72 + idx * 38;
      const visible = localT >= idx * 0.16;
      ctx.fillStyle = visible ? '#EFF6FF' : '#F1F5F9';
      ctx.fillRect(195, y, 395, 30);
      ctx.strokeStyle = visible ? '#0369A1' : '#E2E8F0';
      ctx.lineWidth = 1;
      ctx.strokeRect(195, y, 395, 30);

      if (visible) {
        ctx.fillStyle = '#0369A1';
        ctx.font = 'bold 11px JetBrains Mono, monospace';
        ctx.fillText(it.code, 205, y + 19);
        ctx.fillStyle = '#0F1E36';
        ctx.font = '11.5px Plus Jakarta Sans, sans-serif';
        ctx.fillText(it.text, 258, y + 19);
      }
    });
  } else if (chapterIndex === 3) {
    // Chapter 4: Lying Witness Ulla Lindqvist
    ctx.fillStyle = '#991B1B';
    ctx.font = 'bold 15px Bricolage Grotesque, sans-serif';
    ctx.fillText('AVSLÖJAT FALSKT ALIBI — VITTNET ULLA LJÖG', 195, 52);

    // Receipt box
    ctx.fillStyle = '#FEF2F2';
    ctx.fillRect(195, 68, 190, 148);
    ctx.strokeStyle = '#FECACA';
    ctx.strokeRect(195, 68, 190, 148);
    ctx.fillStyle = '#7F1D1D';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.fillText('KASSARULLE NYBROKAJEN', 208, 90);
    ctx.fillStyle = '#1E293B';
    ctx.font = '12px JetBrains Mono, monospace';
    ctx.fillText('Sista kaffe: 22:20', 208, 118);
    ctx.fillText('Stängde:     23:00', 208, 138);
    ctx.fillStyle = '#C81E1E';
    ctx.font = 'bold 12px JetBrains Mono, monospace';
    ctx.fillText('23:20 = OMÖJLIGT!', 208, 166);

    // Family tie box
    ctx.fillStyle = '#FFFBEB';
    ctx.fillRect(400, 68, 190, 148);
    ctx.strokeStyle = '#FDE68A';
    ctx.strokeRect(400, 68, 190, 148);
    ctx.fillStyle = '#92400E';
    ctx.font = 'bold 11px JetBrains Mono, monospace';
    ctx.fillText('FOLKBOKFÖRING', 415, 90);
    ctx.fillStyle = '#0F1E36';
    ctx.font = 'bold 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText('Ulla Lindqvist', 415, 120);
    ctx.fillText('↕  SYSKON  ↕', 435, 145);
    ctx.fillText('Björn Holm', 415, 170);
  } else if (chapterIndex === 4) {
    // Chapter 5: Animated Reconstruction Map
    ctx.fillStyle = '#0F1E36';
    ctx.font = 'bold 15px Bricolage Grotesque, sans-serif';
    ctx.fillText('REKONSTRUKTION AV FLYKTEN (KL. 23:12–23:23)', 195, 52);

    // Mini map box
    ctx.fillStyle = '#EAE4D3';
    ctx.fillRect(195, 66, 395, 152);
    ctx.strokeStyle = '#CBD5E1';
    ctx.strokeRect(195, 66, 395, 152);

    // Sveavägen vertical + Tunnelgatan horizontal + David Bagare
    ctx.fillStyle = '#FAF6EB';
    ctx.fillRect(245, 66, 18, 152);
    ctx.fillRect(245, 148, 135, 14);
    ctx.fillRect(380, 96, 170, 14);

    // Route animated path
    const points = [
      { x: 254, y: 84, label: 'Grand 23:12' },
      { x: 254, y: 120, label: 'Radio 23:18' },
      { x: 254, y: 155, label: 'Skott 23:21' },
      { x: 375, y: 155, label: '89 trappsteg' },
      { x: 475, y: 103, label: 'Jacka 23:23' },
    ];

    ctx.strokeStyle = '#C81E1E';
    ctx.lineWidth = 3;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    const maxStep = Math.min(points.length - 1, Math.floor(localT * points.length));
    for (let i = 1; i <= maxStep; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    points.forEach((pt, idx) => {
      if (idx <= maxStep) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = idx === 2 ? '#C81E1E' : '#0F1E36';
        ctx.fill();
        ctx.fillStyle = '#0F1E36';
        ctx.font = 'bold 10px JetBrains Mono, monospace';
        ctx.fillText(pt.label, pt.x + 10, pt.y + 4);
      }
    });
  } else {
    // Chapter 6: Culprit Reveal - Björn Holm
    ctx.fillStyle = '#991B1B';
    ctx.font = 'bold 16px Bricolage Grotesque, sans-serif';
    ctx.fillText('GÄRNINGSMANNEN GRIPEN: BJÖRN HOLM', 195, 52);

    const img = images.bjorn;
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(198, 68, 130, 145);
    if (img && img.complete) {
      ctx.drawImage(img, 198, 68, 130, 145);
    }
    ctx.strokeStyle = '#0F1E36';
    ctx.lineWidth = 2;
    ctx.strokeRect(198, 68, 130, 145);

    ctx.fillStyle = '#0F1E36';
    ctx.font = 'bold 13px Plus Jakarta Sans, sans-serif';
    ctx.fillText('Bindande bevis i skåp #4:', 345, 88);

    ctx.font = '12px Plus Jakarta Sans, sans-serif';
    ctx.fillStyle = '#334155';
    ctx.fillText('• Huvudnyckeln till vapenstölden 25 feb', 345, 114);
    ctx.fillText('• Tretorn-kängor storlek 44 (ljög: 42)', 345, 136);
    ctx.fillText('• Polisradio 79.4 MHz utan röd knopp', 345, 158);

    ctx.strokeStyle = '#C81E1E';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(345, 176, 175, 32);
    ctx.fillStyle = '#C81E1E';
    ctx.font = 'bold 14px JetBrains Mono, monospace';
    ctx.fillText('HÄKTAD · ÅTAL VÄCKT', 356, 197);
  }

  // Police Chief Presenter at Podium (left foreground)
  ctx.fillStyle = '#334155';
  ctx.fillRect(18, 250, 150, 110); // Podium desk
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(18, 245, 150, 8);

  // Chief figure
  const talkBob = Math.sin(timeSec * 10) * 1.5;
  ctx.fillStyle = '#0F172A';
  ctx.fillRect(58, 185, 68, 65); // Uniform shoulders
  // Gold epaulets
  ctx.fillStyle = '#F59E0B';
  ctx.fillRect(60, 185, 14, 5);
  ctx.fillRect(110, 185, 14, 5);
  // Head
  ctx.fillStyle = '#E2C6B0';
  ctx.beginPath();
  ctx.arc(92, 162, 19, 0, Math.PI * 2);
  ctx.fill();
  // Hair
  ctx.fillStyle = '#475569';
  ctx.beginPath();
  ctx.arc(92, 156, 19, Math.PI, 0);
  ctx.fill();
  // Animated mouth while speaking
  ctx.fillStyle = '#7C2D12';
  ctx.fillRect(86, 170 + talkBob * 0.4, 12, 2.5 + Math.abs(talkBob));

  // Microphones on podium
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(75, 245);
  ctx.lineTo(84, 212);
  ctx.moveTo(112, 245);
  ctx.lineTo(102, 212);
  ctx.stroke();

  // Camera flash bursts occasionally
  const flashWave = Math.sin(timeSec * 3.7);
  if (flashWave > 0.96) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.fillRect(0, 0, w, h);
  }

  // Lower Third Broadcast News Banner (1986 SVT style)
  ctx.fillStyle = '#0A1426';
  ctx.fillRect(0, 294, w, 66);
  ctx.fillStyle = '#C81E1E';
  ctx.fillRect(0, 294, 130, 24);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 11px JetBrains Mono, monospace';
  ctx.fillText('DIREKT · RAPPORT', 12, 310);

  ctx.fillStyle = '#38BDF8';
  ctx.font = 'bold 12px JetBrains Mono, monospace';
  ctx.fillText(chapters[chapterIndex].headline, 144, 310);

  // Subtle live timecode
  const mins = String(Math.floor(timeSec / 60)).padStart(2, '0');
  const secs = String(Math.floor(timeSec % 60)).padStart(2, '0');
  ctx.fillStyle = '#94A3B8';
  ctx.fillText(`${mins}:${secs} / 00:48`, 545, 310);

  // Subtitle wrap inside lower bar
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '12.5px Plus Jakarta Sans, sans-serif';
  const words = chapters[chapterIndex].speech.split(' ');
  let line1 = '';
  let line2 = '';
  for (const word of words) {
    if ((line1 + ' ' + word).length < 78 && line2 === '') {
      line1 = line1 ? `${line1} ${word}` : word;
    } else {
      line2 = line2 ? `${line2} ${word}` : word;
    }
  }
  ctx.fillText(line1, 16, 333);
  if (line2) {
    ctx.fillText(line2, 16, 350);
  }

  ctx.restore();
}

export const PressConferenceFilm: React.FC<PressConferenceFilmProps> = ({
  teamNamesList,
  muted,
}) => {
  const chapters = useMemo(() => buildChapters(teamNamesList), [teamNamesList]);
  const [playing, setPlaying] = useState(true);
  const [timeSec, setTimeSec] = useState(0);
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<Record<string, HTMLImageElement | null>>({
    bjorn: null,
    henrik: null,
    karin: null,
    greger: null,
  });
  const lastSpokenChapterRef = useRef<number>(-1);

  const currentChapterIndex = Math.min(
    chapters.length - 1,
    Math.max(0, Math.floor(timeSec / 8))
  );

  // Load suspect portraits for canvas drawing
  useEffect(() => {
    const map: Record<string, string> = {
      bjorn: bjornPortrait,
      henrik: henrikPortrait,
      karin: karinPortrait,
      greger: gregerPortrait,
    };
    Object.entries(map).forEach(([key, src]) => {
      const img = new Image();
      img.src = src;
      imagesRef.current[key] = img;
    });
  }, []);

  // Playback loop
  useEffect(() => {
    if (!playing) return;
    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setTimeSec((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_DURATION) {
          setPlaying(false);
          return TOTAL_DURATION - 0.1;
        }
        return next;
      });
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);

  // Render canvas frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    drawPressConferenceFrame(ctx, timeSec, chapters, imagesRef.current);
  }, [timeSec, chapters]);

  // Optional Swedish speech synthesis per chapter
  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (!voiceEnabled || muted || !playing) {
      window.speechSynthesis.cancel();
      lastSpokenChapterRef.current = -1;
      return;
    }

    if (lastSpokenChapterRef.current !== currentChapterIndex) {
      lastSpokenChapterRef.current = currentChapterIndex;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(chapters[currentChapterIndex].speech);
      utter.lang = 'sv-SE';
      utter.rate = 1.02;
      window.speechSynthesis.speak(utter);
    }
  }, [voiceEnabled, muted, playing, currentChapterIndex, chapters]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleJumpChapter = (idx: number) => {
    lastSpokenChapterRef.current = -1;
    setTimeSec(idx * 8);
    setPlaying(true);
  };

  return (
    <section className="border border-slate-300 rounded-xl overflow-hidden bg-[#0F1E36] text-white">
      <div className="px-4 py-3 border-b border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Tv className="w-4 h-4 text-sky-300" />
          <span className="font-display font-bold text-sm sm:text-base">
            Fiktiv TV-film: Polisens presskonferens
          </span>
        </div>
        <div className="font-mono text-xs text-slate-300">
          KAPITEL {currentChapterIndex + 1} AV {chapters.length}
        </div>
      </div>

      {/* 16:9 Broadcast Screen */}
      <div className="relative bg-black">
        <canvas
          ref={canvasRef}
          width={640}
          height={360}
          className="w-full h-auto block"
        />
        <div className="vhs-scanlines pointer-events-none absolute inset-0 opacity-35" />
      </div>

      {/* Controls & Chapter Selector */}
      <div className="p-4 bg-[#162846] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (timeSec >= TOTAL_DURATION - 0.5) {
                  setTimeSec(0);
                  setPlaying(true);
                } else {
                  setPlaying((p) => !p);
                }
              }}
              className="px-3.5 py-2 rounded-lg bg-[#C81E1E] hover:bg-[#991B1B] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{playing ? 'Pausa film' : 'Spela film'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleJumpChapter(0)}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs sm:text-sm font-medium inline-flex items-center gap-1.5 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Börja om</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setVoiceEnabled((v) => !v)}
            className={`px-3 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer border ${
              voiceEnabled && !muted
                ? 'bg-sky-900/70 border-sky-400 text-sky-100'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
            }`}
          >
            {voiceEnabled && !muted ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
            <span>{voiceEnabled ? 'Uppläsning på' : 'Läs upp tal'}</span>
          </button>
        </div>

        {/* Scrubber */}
        <input
          type="range"
          min={0}
          max={TOTAL_DURATION - 0.2}
          step={0.5}
          value={timeSec}
          onChange={(e) => {
            lastSpokenChapterRef.current = -1;
            setTimeSec(Number(e.target.value));
          }}
          aria-label="Spola i presskonferensen"
          className="w-full accent-[#38BDF8] cursor-pointer"
        />

        {/* Chapter Quick Jump Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-1.5">
          {chapters.map((ch, idx) => {
            const active = idx === currentChapterIndex;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleJumpChapter(idx)}
                className={`px-2 py-1.5 rounded text-[11px] font-semibold text-left truncate cursor-pointer transition-colors ${
                  active
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {ch.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
