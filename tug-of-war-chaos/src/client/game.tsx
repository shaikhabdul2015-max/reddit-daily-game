
let audioCtx: AudioContext | null = null;
function playSpaceTone(type: 'launch' | 'win' | 'click') {
  try {
    if (typeof window === 'undefined') return;
    if ((window as any).__tugMuted) return;
    const Ctx = window.AudioContext || (window as any).webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'launch') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(260, now);
      osc.frequency.exponentialRampToValueAtTime(680, now + 0.16);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
      osc.start(now);
      osc.stop(now + 0.18);
    } else if (type === 'win') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      osc.frequency.setValueAtTime(1046.5, now + 0.24);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.start(now);
      osc.stop(now + 0.42);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(740, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.06);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
      osc.start(now);
      osc.stop(now + 0.07);
    }
  } catch {}
}

if (typeof window !== "undefined" && "serviceWorker" in navigator) { window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {})); }
function triggerHaptic(p = 20) {
  try { if (typeof navigator !== 'undefined' && navigator.vibrate) navigator.vibrate(p); } catch {}
}
async function shareBattleCard(team, stars, gems, streak, solarPct, voidPct) {
  triggerHaptic();
  const canvas = document.createElement('canvas');
  canvas.width = 720; canvas.height = 420;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const grad = ctx.createLinearGradient(0, 0, 720, 420);
  grad.addColorStop(0, '#090d16');
  grad.addColorStop(1, team === 'VOID' ? '#2e1065' : '#451a03');
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 720, 420);
  ctx.strokeStyle = team === 'VOID' ? '#a855f7' : '#f59e0b';
  ctx.lineWidth = 6; ctx.strokeRect(14, 14, 692, 392);
  ctx.fillStyle = '#94a3b8'; ctx.font = 'bold 18px sans-serif';
  ctx.fillText('SUBREDDIT TUG-OF-WAR · LIVE BATTLE CARD', 40, 56);
  ctx.fillStyle = team === 'VOID' ? '#c084fc' : '#fbbf24';
  ctx.font = '900 44px sans-serif';
  ctx.fillText('TEAM ' + team + ' COMMANDER', 40, 118);
  ctx.fillStyle = '#f8fafc'; ctx.font = 'bold 28px sans-serif';
  ctx.fillText('★ ' + stars + ' Stars    💎 ' + gems + ' Gems    🔥 ' + streak + ' Streak', 40, 182);
  ctx.fillStyle = '#1e293b'; ctx.fillRect(40, 230, 640, 34);
  const sw = Math.max(40, Math.min(600, Math.round((solarPct / 100) * 640)));
  ctx.fillStyle = '#f59e0b'; ctx.fillRect(40, 230, sw, 34);
  ctx.fillStyle = '#9333ea'; ctx.fillRect(40 + sw, 230, 640 - sw, 34);
  ctx.fillStyle = '#ffffff'; ctx.font = 'bold 18px sans-serif';
  ctx.fillText('SOLAR ' + solarPct + '%', 52, 253);
  ctx.fillText('VOID ' + voidPct + '%', 575, 253);
  ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 22px sans-serif';
  ctx.fillText('Play Live: reddit-daily-game.vercel.app', 40, 355);
  canvas.toBlob(async (blob) => {
    if (!blob) return;
    const file = new File([blob], 'battle-card.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ title: 'Subreddit Tug-of-War', text: 'Fighting for TEAM ' + team + '!', files: [file] }); return; } catch {}
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'battle-card.png'; a.click();
    URL.revokeObjectURL(url);
  }, 'image/png');
}
const __voiceBufs: AudioBuffer[] = [];
if (typeof window !== 'undefined') {
  setTimeout(() => {
    try {
      const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
      if (!AC) return;
      const ctx = (window as any).__gctx || ((window as any).__gctx = new AC());
      for (let i = 0; i < 10; i++) {
        fetch(`/sfx/win${i}.mp3`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(ab => { __voiceBufs[i] = ab; }).catch(() => {});
      }
    } catch {}
  }, 500);
}
const triggerStadiumWin = () => {
  try {
    const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AC) return;
    const ctx = (window as any).__gctx || ((window as any).__gctx = new AC());
    if (ctx.state === 'suspended') ctx.resume();
    const now = ctx.currentTime;
    // Play Male Stadium Announcer Voice from decoded WebAudio buffer (100% mobile unlocked!)
    if (__voiceBufs.length > 0) {
      const vb = __voiceBufs[Math.floor(Math.random() * __voiceBufs.length)] || __voiceBufs.find(Boolean);
      if (vb) {
        const vs = ctx.createBufferSource(); vs.buffer = vb;
        const vg = ctx.createGain(); vg.gain.setValueAtTime(1.4, now + 0.12);
        vs.connect(vg); vg.connect(ctx.destination); vs.start(now + 0.12);
      }
    }
    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sawtooth';
      const st = now + i * 0.11, d = i === 3 ? 0.95 : 0.18;
      o.frequency.setValueAtTime(f, st);
      g.gain.setValueAtTime(0.01, st);
      g.gain.linearRampToValueAtTime(0.32, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, st + d);
      o.connect(g); g.connect(ctx.destination);
      o.start(st); o.stop(st + d);
    });
    const len = Math.floor(ctx.sampleRate * 2.5);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const t = i / ctx.sampleRate;
      const env = Math.min(1, t * 6) * (t < 1.6 ? 1 : Math.max(0, (2.5 - t) / 0.9));
      const claps = 0.25 + 0.75 * Math.abs(Math.sin(t * 59) * Math.cos(t * 97) * Math.sin(t * 31));
      ch[i] = (Math.random() * 2 - 1) * env * claps;
    }
    const src = ctx.createBufferSource(); src.buffer = buf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 1450; flt.Q.value = 0.55;
    const ng = ctx.createGain(); ng.gain.setValueAtTime(0.95, now + 0.04);
    src.connect(flt); flt.connect(ng); ng.connect(ctx.destination);
    src.start(now + 0.04);
  } catch {}
};
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';

interface BoostRing { x: number; y: number; }
interface Body { moveX?: number; moveY?: number; speed?: number; baseX?: number; baseY?: number; x: number; y: number; r: number; m: number; type: string; col: string; ring?: boolean; }
interface Gem { x: number; y: number; got?: boolean; }
interface Portal { ax: number; ay: number; bx: number; by: number; }
interface Laser { x: number; y: number; len: number; speed: number; angle?: number; }
interface Portal { ax: number; ay: number; bx: number; by: number; }
interface Laser { x: number; y: number; len: number; speed: number; angle?: number; }
interface Level { portals?: Portal[]; lasers?: Laser[]; boosts?: BoostRing[]; portals?: Portal[]; lasers?: Laser[]; boosts?: BoostRing[]; name: string; start: { x: number; y: number }; goal: { x: number; y: number; r: number }; bodies: Body[]; gems: Gem[]; }

const SKINS = [
  { name: 'Aero Pulse', fill: '#ffffff', stroke: '#38bdf8', cost: 0 },
  { name: 'Solar Flare', fill: '#fef08a', stroke: '#f97316', cost: 5 },
  { name: 'Neon Viper', fill: '#bbf7d0', stroke: '#22c55e', cost: 10 },
  { name: 'Void Walker', fill: '#f5d0fe', stroke: '#c084fc', cost: 15 }
];

const LEVELS: Level[] = [
  { name: "1. First Orbit", start: { x: 80, y: 360 }, goal: { x: 280, y: 120, r: 24 }, bodies: [{ x: 180, y: 240, r: 28, m: 440, type: "planet", col: "#0284c7", ring: true }, { x: 255, y: 315, r: 17, m: -320, type: "repeller", col: "#f97316" }], gems: [{ x: 120, y: 165 }, { x: 240, y: 300 }] },
  { name: "2. Moving Twin Pull", boosts: [{ x: 185, y: 245 }], start: { x: 75, y: 375 }, goal: { x: 285, y: 105, r: 22 }, bodies: [{ x: 140, y: 210, r: 22, m: 340, type: "planet", col: "#8b5cf6" }, { x: 230, y: 280, r: 24, m: -360, type: "repeller", col: "#f97316", ring: true }], gems: [{ x: 180, y: 130 }, { x: 185, y: 350 }] },
  { name: "3. Wormhole & Black Hole", portals: [{ ax: 115, ay: 270, bx: 245, by: 195 }], start: { x: 75, y: 370 }, goal: { x: 285, y: 110, r: 21 }, bodies: [{ x: 180, y: 235, r: 26, m: 540, type: "blackhole", col: "#7c3aed" }, { x: 110, y: 140, r: 16, m: 180, type: "planet", col: "#06b6d4" }], gems: [{ x: 255, y: 235 }, { x: 120, y: 285 }] },
  { name: "4. Figure Eight", start: { x: 65, y: 380 }, goal: { x: 295, y: 95, r: 20 }, bodies: [{ x: 145, y: 270, r: 22, m: 380, type: "planet", col: "#f59e0b" }, { x: 215, y: 175, r: 22, m: 380, type: "planet", col: "#10b981", ring: true }], gems: [{ x: 180, y: 225 }, { x: 110, y: 150 }, { x: 255, y: 300 }] },
  { name: "5. Laser Gauntlet", lasers: [{ x: 180, y: 240, len: 68, speed: 0.025 }], start: { x: 70, y: 385 }, goal: { x: 290, y: 90, r: 19 }, bodies: [{ x: 130, y: 290, r: 18, m: 300, type: "planet", col: "#3b82f6" }, { x: 190, y: 215, r: 24, m: 480, type: "blackhole", col: "#9333ea" }, { x: 250, y: 145, r: 18, m: 300, type: "planet", col: "#f43f5e" }], gems: [{ x: 125, y: 180 }, { x: 255, y: 255 }] },
  { name: "6. Slingshot Alley", start: { x: 65, y: 240 }, goal: { x: 300, y: 240, r: 20 }, bodies: [{ x: 180, y: 165, r: 24, m: 440, type: "planet", col: "#0ea5e9", ring: true }, { x: 180, y: 315, r: 24, m: 440, type: "planet", col: "#ec4899", ring: true }], gems: [{ x: 180, y: 240 }, { x: 245, y: 175 }] },
  { name: "7. Portal Vortex", portals: [{ ax: 120, ay: 310, bx: 240, by: 160 }], lasers: [{ x: 180, y: 240, len: 62, speed: -0.028 }], start: { x: 80, y: 390 }, goal: { x: 280, y: 85, r: 19 }, bodies: [{ x: 180, y: 240, r: 30, m: 620, type: "blackhole", col: "#6d28d9" }, { x: 265, y: 250, r: 16, m: 200, type: "planet", col: "#14b8a6" }], gems: [{ x: 100, y: 220 }, { x: 230, y: 155 }] },
  { name: "8. Triple Threat", start: { x: 70, y: 380 }, goal: { x: 290, y: 100, r: 18 }, bodies: [{ x: 150, y: 160, r: 20, m: 350, type: "planet", col: "#f97316" }, { x: 230, y: 220, r: 22, m: 400, type: "blackhole", col: "#8b5cf6" }, { x: 150, y: 300, r: 20, m: 350, type: "planet", col: "#06b6d4", ring: true }], gems: [{ x: 210, y: 130 }, { x: 225, y: 325 }] },
  { name: "9. Nebula Drift", start: { x: 290, y: 380 }, goal: { x: 75, y: 100, r: 19 }, bodies: [{ x: 210, y: 280, r: 24, m: 420, type: "planet", col: "#e11d48", ring: true }, { x: 140, y: 175, r: 24, m: 420, type: "planet", col: "#2563eb" }], gems: [{ x: 180, y: 230 }, { x: 250, y: 150 }] },
  { name: "10. Omega Singularity", start: { x: 70, y: 390 }, goal: { x: 290, y: 85, r: 17 }, bodies: [{ x: 180, y: 240, r: 28, m: 650, type: "blackhole", col: "#581c87" }, { x: 110, y: 190, r: 15, m: 210, type: "planet", col: "#0284c7" }, { x: 250, y: 290, r: 15, m: 210, type: "planet", col: "#db2777" }], gems: [{ x: 180, y: 135 }, { x: 180, y: 345 }, { x: 270, y: 180 }] }
,  { name: "11. Wormhole Jump", start: { x: 75, y: 380 }, goal: { x: 285, y: 100, r: 21 }, bodies: [{ x: 180, y: 240, r: 28, m: 480, type: "planet", col: "#0284c7", ring: true }], portals: [{ ax: 115, ay: 285, bx: 245, by: 185 }], gems: [{ x: 265, y: 145 }, { x: 95, y: 325 }] },
  { name: "12. Laser Matrix", start: { x: 70, y: 385 }, goal: { x: 290, y: 95, r: 20 }, bodies: [{ x: 180, y: 240, r: 22, m: 380, type: "blackhole", col: "#7c3aed" }], lasers: [{ x: 130, y: 290, len: 55, speed: 0.03 }, { x: 230, y: 180, len: 55, speed: -0.03 }], gems: [{ x: 180, y: 140 }, { x: 180, y: 340 }] }
,
  { name: "13. Solar Slingshot", start: { x: 75, y: 390 }, goal: { x: 285, y: 95, r: 23 }, bodies: [{ x: 180, y: 240, r: 28, m: 350, type: "planet", col: "#f59e0b" }], gems: [{ x: 130, y: 180 }, { x: 240, y: 160 }] },
  { name: "14. Twin Orbit Gate", start: { x: 70, y: 380 }, goal: { x: 290, y: 110, r: 22 }, bodies: [{ x: 140, y: 210, r: 22, m: 283, type: "planet", col: "#38bdf8" }, { x: 230, y: 280, r: 22, m: 283, type: "planet", col: "#a855f7" }], gems: [{ x: 185, y: 245 }, { x: 250, y: 170 }] },
  { name: "15. Black Hole Drift", start: { x: 80, y: 400 }, goal: { x: 280, y: 90, r: 22 }, bodies: [{ x: 180, y: 230, r: 26, m: 433, type: "planet", col: "#7c3aed" }, { x: 110, y: 140, r: 16, m: 183, type: "planet", col: "#10b981" }], gems: [{ x: 255, y: 210 }, { x: 190, y: 120 }] },
  { name: "16. Nebula Triangle", start: { x: 75, y: 385 }, goal: { x: 285, y: 100, r: 22 }, bodies: [{ x: 180, y: 170, r: 20, m: 250, type: "planet", col: "#ec4899" }, { x: 130, y: 290, r: 20, m: 250, type: "planet", col: "#06b6d4" }, { x: 240, y: 290, r: 20, m: 250, type: "planet", col: "#f59e0b" }], gems: [{ x: 185, y: 245 }, { x: 245, y: 165 }] },
  { name: "17. Pulsar Corridor", start: { x: 65, y: 395 }, goal: { x: 295, y: 95, r: 21 }, bodies: [{ x: 145, y: 250, r: 24, m: 317, type: "planet", col: "#3b82f6" }, { x: 225, y: 185, r: 24, m: 317, type: "planet", col: "#f97316" }], gems: [{ x: 185, y: 218 }, { x: 265, y: 140 }] },
  { name: "18. Eclipse Curve", start: { x: 85, y: 390 }, goal: { x: 275, y: 95, r: 21 }, bodies: [{ x: 195, y: 245, r: 28, m: 400, type: "planet", col: "#eab308" }, { x: 120, y: 165, r: 16, m: 200, type: "planet", col: "#6366f1" }], gems: [{ x: 265, y: 225 }, { x: 210, y: 130 }] },
  { name: "19. Binary Star Dance", start: { x: 70, y: 385 }, goal: { x: 290, y: 105, r: 21 }, bodies: [{ x: 150, y: 200, r: 23, m: 325, type: "planet", col: "#f43f5e" }, { x: 225, y: 275, r: 23, m: 325, type: "planet", col: "#14b8a6" }], gems: [{ x: 188, y: 238 }, { x: 250, y: 165 }] },
  { name: "20. Supernova Gauntlet", start: { x: 75, y: 400 }, goal: { x: 285, y: 90, r: 20 }, bodies: [{ x: 180, y: 240, r: 27, m: 450, type: "planet", col: "#dc2626" }, { x: 110, y: 220, r: 15, m: 192, type: "planet", col: "#38bdf8" }, { x: 250, y: 220, r: 15, m: 192, type: "planet", col: "#a855f7" }], gems: [{ x: 180, y: 155 }, { x: 255, y: 145 }] },
  { name: "21. Wormhole Spiral", start: { x: 70, y: 390 }, goal: { x: 290, y: 95, r: 20 }, bodies: [{ x: 165, y: 265, r: 24, m: 342, type: "planet", col: "#8b5cf6" }, { x: 210, y: 175, r: 24, m: 342, type: "planet", col: "#10b981" }], gems: [{ x: 188, y: 220 }, { x: 265, y: 150 }] },
  { name: "22. Gravity Maze", start: { x: 65, y: 395 }, goal: { x: 295, y: 90, r: 20 }, bodies: [{ x: 130, y: 280, r: 20, m: 267, type: "planet", col: "#0ea5e9" }, { x: 195, y: 215, r: 22, m: 300, type: "planet", col: "#f59e0b" }, { x: 245, y: 145, r: 20, m: 267, type: "planet", col: "#ec4899" }], gems: [{ x: 165, y: 245 }, { x: 225, y: 175 }] },
  { name: "23. Dark Matter Core", start: { x: 80, y: 400 }, goal: { x: 280, y: 88, r: 20 }, bodies: [{ x: 180, y: 235, r: 29, m: 483, type: "planet", col: "#6d28d9" }, { x: 245, y: 260, r: 16, m: 208, type: "planet", col: "#22d3ee" }], gems: [{ x: 125, y: 205 }, { x: 220, y: 135 }] },
  { name: "24. Orion Belt", start: { x: 70, y: 395 }, goal: { x: 290, y: 90, r: 19 }, bodies: [{ x: 135, y: 255, r: 20, m: 275, type: "planet", col: "#3b82f6" }, { x: 185, y: 215, r: 21, m: 292, type: "planet", col: "#eab308" }, { x: 235, y: 175, r: 20, m: 275, type: "planet", col: "#10b981" }], gems: [{ x: 160, y: 235 }, { x: 215, y: 195 }] },
  { name: "25. Cosmic Grand Finale", start: { x: 75, y: 405 }, goal: { x: 285, y: 85, r: 19 }, bodies: [{ x: 180, y: 245, r: 30, m: 500, type: "planet", col: "#f97316" }, { x: 115, y: 175, r: 18, m: 233, type: "planet", col: "#a855f7" }, { x: 245, y: 175, r: 18, m: 233, type: "planet", col: "#38bdf8" }], gems: [{ x: 180, y: 155 }, { x: 260, y: 125 }] }
];

const playTone = (enabled: boolean, freq: number, type: OscillatorType = 'sine', dur = 0.14) => {
  if (!enabled) return;
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AC();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + dur);
  } catch {}
};
export const Game: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lvlIdx, setLvlIdx] = useState(0);
  const [status, setStatus] = useState<'aim' | 'flying' | 'win' | 'dead'>('aim');
  const [stars, setStars] = useState(0);
  const [gems, setGems] = useState(15);
  const [streak, setStreak] = useState(0);
  const [sound, setSound] = useState(true);
  const [skinIdx, setSkinIdx] = useState(0);
  const [unlocked, setUnlocked] = useState<number[]>([0]);
  const [modal, setModal] = useState<'none' | 'shop' | 'rank' | 'builder'|'levels'>('none');
  const [customBodies, setCustomBodies] = useState<Body[]>([{ x: 180, y: 240, r: 24, m: 420, type: 'planet', col: '#06b6d4', ring: true }]);
  const [shareMsg, setShareMsg] = useState('');
  const [shieldOn, setShieldOn] = useState(false);
  const [magnetOn, setMagnetOn] = useState(false);

  const activeLvl: Level = modal === 'builder'|'levels'
    ? { name: 'Custom Sandbox', start: { x: 80, y: 360 }, goal: { x: 280, y: 120, r: 24 }, bodies: customBodies, gems: [{ x: 180, y: 140 }, { x: 180, y: 330 }] }
    : LEVELS[lvlIdx % LEVELS.length];

  const state = useRef({
    status: 'aim' as 'aim' | 'flying' | 'win' | 'dead',
    px: 80, py: 360, vx: 0, vy: 0,
    dragStart: null as { x: number; y: number } | null,
    dragCurr: null as { x: number; y: number } | null,
    trail: [] as { x: number; y: number }[],
    particles: [] as { x: number; y: number; vx: number; vy: number; life: number; col: string }[],
    lvlGems: activeLvl.gems.map((g) => ({ ...g, got: false }))
  });

  const resetLevel = (idx: number, bodiesOverride?: Body[]) => {
    const safeIdx = idx % LEVELS.length;
    const base = bodiesOverride ? { name: 'Custom Sandbox', start: { x: 80, y: 360 }, goal: { x: 280, y: 120, r: 24 }, bodies: bodiesOverride, gems: [{ x: 180, y: 140 }, { x: 180, y: 330 }] } : LEVELS[safeIdx];
    if (!bodiesOverride) setLvlIdx(safeIdx);
    setStatus('aim'); setShareMsg(''); setShieldOn(false); setMagnetOn(false);
    state.current = { status: 'aim', px: base.start.x, py: base.start.y, vx: 0, vy: 0, dragStart: null, dragCurr: null, trail: [], particles: [], lvlGems: base.gems.map((g) => ({ ...g, got: false })) };
  };

  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    let animId = 0;
    const spawnBurst = (x: number, y: number, col: string) => {
      for (let i = 0; i < 18; i++) { const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3.5; state.current.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 26, col }); }
    };
    const loop = () => {
      const s = state.current, l = activeLvl, skin = SKINS[skinIdx];
      ctx.fillStyle = '#090d16'; ctx.fillRect(0, 0, 360, 480);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 36; i++) ctx.fillRect((i * 97) % 360, (i * 151) % 480, 1.5, 1.5);
      ctx.beginPath(); if (s.status !== "win") if (s.status !== "win") ctx.arc(l.goal.x, l.goal.y, l.goal.r + Math.sin(Date.now() * 0.006) * 2.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3.5; ctx.stroke(); for (const br of (l.boosts || [])) { ctx.beginPath(); ctx.arc(br.x, br.y, 16, 0, Math.PI * 2); ctx.strokeStyle = "#4ade80"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.fillStyle = "#4ade80"; ctx.font = "bold 11px sans-serif"; ctx.fillText("⚡", br.x - 6, br.y + 4); }
      const nowT = Date.now() * 0.004;
      for (const pt of (l.portals || [])) {
        for (const [px, py, col] of [[pt.ax, pt.ay, "#38bdf8"], [pt.bx, pt.by, "#f59e0b"]] as [number, number, string][]) {
          ctx.beginPath(); ctx.arc(px, py, 16, 0, Math.PI * 2); ctx.fillStyle = col === "#38bdf8" ? "rgba(56,189,248,0.18)" : "rgba(245,158,11,0.18)"; ctx.fill();
          ctx.beginPath(); ctx.arc(px, py, 14, nowT, nowT + 4.5); ctx.strokeStyle = col; ctx.lineWidth = 3; ctx.stroke();
        }
      }
      for (const lz of (l.lasers || [])) {
        const ang = (lz.angle || 0) + Date.now() * lz.speed * 0.06;
        const x1 = lz.x - Math.cos(ang) * lz.len, y1 = lz.y - Math.sin(ang) * lz.len;
        const x2 = lz.x + Math.cos(ang) * lz.len, y2 = lz.y + Math.sin(ang) * lz.len;
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.strokeStyle = "#ef4444"; ctx.lineWidth = 4; ctx.stroke();
        ctx.beginPath(); ctx.arc(lz.x, lz.y, 5, 0, Math.PI * 2); ctx.fillStyle = "#fca5a5"; ctx.fill();
      }
      for (const b of l.bodies) { if (b.moveX) b.x = (b.baseX ?? b.x) + Math.sin(Date.now() * (b.speed || 0.002)) * b.moveX; if (b.moveY) b.y = (b.baseY ?? b.y) + Math.cos(Date.now() * (b.speed || 0.002)) * b.moveY;
        const wv = 28 - ((Date.now() * 0.05) % 28); ctx.beginPath(); ctx.arc(b.x, b.y, b.r + wv, 0, Math.PI * 2); ctx.strokeStyle = b.m < 0 ? 'rgba(249,115,22,0.35)' : 'rgba(56,189,248,0.3)'; ctx.lineWidth = 2.5; ctx.stroke(); const ang = Date.now() * 0.004 * (b.m < 0 ? -1 : 1); for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.arc(b.x, b.y, b.r + 14, ang + k * 1.57, ang + k * 1.57 + 0.7); ctx.strokeStyle = b.m < 0 ? "#fb923c" : "#38bdf8"; ctx.lineWidth = 2.5; ctx.stroke(); } ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 2.3, 0, Math.PI * 2); ctx.fillStyle = b.type === 'blackhole' ? 'rgba(168,85,247,0.12)' : 'rgba(56,189,248,0.08)'; ctx.fill();
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fillStyle = b.col; ctx.fill();
        if (b.ring) { ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * 1.55, b.r * 0.45, -0.35, 0, Math.PI * 2); ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2.5; ctx.stroke(); }
      }
      for (const g of s.lvlGems) { if (g.got) continue; ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(Math.PI / 4); ctx.fillStyle = '#38bdf8'; ctx.fillRect(-5, -5, 10, 10); ctx.restore(); }
      if (s.status === 'flying') { for (const br of (l.boosts || [])) { if (s.slingCd === 0 && true) { s.slingCd = 40; s.vx *= 1.3; s.vy *= 1.3; setGems((g) => g + 2); setSlingText("🚀 HYPER BOOST +2💎"); setTimeout(() => setSlingText(""), 1000); } }
        for (const b of l.bodies) {
          const dx = b.x - s.px, dy = b.y - s.py, dist = Math.hypot(dx, dy);
          if (dist < b.r + 8) {
            if (shieldOn) { setShieldOn(false); s.shake = 10; const nx = (s.px - b.x) / (dist || 1), ny = (s.py - b.y) / (dist || 1); s.px = b.x + nx * (b.r + 12); s.py = b.y + ny * (b.r + 12); const dot = s.vx * nx + s.vy * ny; s.vx -= 2 * dot * nx; s.vy -= 2 * dot * ny; spawnBurst(s.px, s.py, "#38bdf8"); playTone(sound, 520, "triangle", 0.18); continue; }
            s.shake = 12; s.status = "dead"; spawnBurst(s.px, s.py, "#f87171"); playTone(sound, 130, "sawtooth", 0.25); setStreak(0); setStatus("dead"); break;
          }
          const f = b.m / Math.max(900, dist * dist); s.vx += (dx / dist) * f; s.vy += (dy / dist) * f;
        }
        if (s.status === 'flying') { for (const br of (l.boosts || [])) { if (s.slingCd === 0 && true) { s.slingCd = 40; s.vx *= 1.3; s.vy *= 1.3; setGems((g) => g + 2); setSlingText("🚀 HYPER BOOST +2💎"); setTimeout(() => setSlingText(""), 1000); } }
          const goalDist = Math.hypot(l.goal.x - s.px, l.goal.y - s.py);
          const timeScale = goalDist < l.goal.r + 36 ? 0.45 : 1;
          s.px += s.vx * timeScale; s.py += s.vy * timeScale; s.trail.push({ x: s.px, y: s.py }); if (s.trail.length > 28) s.trail.shift();
          for (const g of s.lvlGems) { if (!g.got && magnetOn) { const gd = Math.hypot(s.px - g.x, s.py - g.y); if (gd < 150) { g.x += ((s.px - g.x) / (gd || 1)) * 4.5; g.y += ((s.py - g.y) / (gd || 1)) * 4.5; } } if (!g.got && true) { g.got = true; setGems((c) => c + 2); playTone(sound, 680, 'triangle', 0.12); spawnBurst(g.x, g.y, '#38bdf8'); } }
          if (Math.hypot(l.goal.x - s.px, l.goal.y - s.py) < l.goal.r + 4) { s.status = 'win'; spawnBurst(l.goal.x, l.goal.y, '#22c55e'); playTone(sound, 540, 'sine', 0.25); setStars((c) => c + 3); setStreak((c) => c + 1); s.px = -999; s.py = -999; s.vx = 0; s.vy = 0; s.px = -999; s.py = -999; s.vx = 0; s.vy = 0; if (!l._origGoal) l._origGoal = { x: l.goal.x, y: l.goal.y, r: l.goal.r }; l.goal.x = -999; l.goal.y = -999; l.goal.r = 0; l.goal.x = -999; l.goal.y = -999; s.px = -999; s.py = -999; triggerStadiumWin(); pullRope(10); notifyGP('TARGET HIT! +10 Pull -> Next Level...');  pullTugRope(liveLvl >= 12 ? 15 : 5); setStatus('win'); pullRope(10); notifyGP('SECTOR CLEARED! +10 Pull -> Next Level...');  }
          else if (s.px < -15 || s.px > 375 || s.py < -15 || s.py > 495) { s.status = 'dead'; spawnBurst(Math.max(10, Math.min(350, s.px)), Math.max(10, Math.min(470, s.py)), '#f87171'); playTone(sound, 130, 'sawtooth', 0.25); setStreak(0); setStatus('dead'); }
        }
      }
      if (s.trail.length > 1) { ctx.beginPath(); ctx.moveTo(s.trail[0].x, s.trail[0].y); for (const pt of s.trail) ctx.lineTo(pt.x, pt.y); ctx.strokeStyle = skin.stroke; ctx.lineWidth = 3; ctx.stroke(); }
      if (s.status === "aim" && s.dragStart && s.dragCurr) {
        const dx = s.dragStart.x - s.dragCurr.x, dy = s.dragStart.y - s.dragCurr.y, dist = Math.hypot(dx, dy);
        if (dist > 6) {
          const pct = Math.min(100, Math.round((dist / 65) * 100));
          ctx.beginPath(); if (s.status !== "win") ctx.arc(s.px, s.py, 24, 0, Math.PI * 2); ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2.5; ctx.stroke();
          let sx = s.px, sy = s.py, svx = Math.max(-9, Math.min(9, dx * 0.1)), svy = Math.max(-9, Math.min(9, dy * 0.1));
          for (let step = 0; step < 42; step++) {
            for (const body of l.bodies) {
              const bdx = body.x - sx, bdy = body.y - sy, bd = Math.hypot(bdx, bdy);
              if (bd < body.r + 6) { step = 99; break; }
              const bf = body.m / Math.max(850, bd * bd); svx += (bdx / bd) * bf; svy += (bdy / bd) * bf;
            }
            sx += svx; sy += svy;
            if (step % 2 === 0) {
              ctx.beginPath(); ctx.arc(sx, sy, Math.max(1.8, 4.2 - step * 0.06), 0, Math.PI * 2);
              ctx.fillStyle = `rgba(250, 204, 21, ${1 - step / 45})`; ctx.fill();
            }
          }
          ctx.fillStyle = "#facc15"; ctx.font = "bold 13px sans-serif"; ctx.fillText(`${pct}%`, s.px + 18, s.py - 14);
        }
      }
      if (s.status === 'aim' || s.status === 'flying') { if (shieldOn) { ctx.beginPath(); ctx.arc(s.px, s.py, 16, 0, Math.PI * 2); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.stroke(); } ctx.beginPath(); ctx.arc(s.px, s.py, 9, 0, Math.PI * 2); ctx.fillStyle = skin.fill; ctx.fill(); ctx.strokeStyle = skin.stroke; ctx.lineWidth = 3; ctx.stroke(); }
      s.particles = s.particles.filter((p) => p.life > 0);
      for (const p of s.particles) { p.x += p.vx; p.y += p.vy; p.life -= 1; ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, 3, 3); }
      ctx.restore(); animId = requestAnimationFrame(loop);
    };
    ctx.restore(); animId = requestAnimationFrame(loop); return () => cancelAnimationFrame(animId);
  }, [lvlIdx, skinIdx, sound, modal, customBodies, shieldOn, magnetOn]);
  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(); return { x: ((e.clientX - r.left) / (r.width || 1)) * 360, y: ((e.clientY - r.top) / (r.height || 1)) * 480 }; };
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} const p = getPos(e); if (state.current.status !== "aim") { resetLevel(lvlIdx, customBodies); }
    if (modal === 'builder'|'levels') { const nb = [...customBodies, { x: Math.round(p.x), y: Math.round(p.y), r: 22, m: 400, type: customBodies.length % 2 === 0 ? 'planet' : 'blackhole', col: customBodies.length % 2 === 0 ? '#06b6d4' : '#9333ea', ring: customBodies.length % 2 === 0 }]; setCustomBodies(nb); resetLevel(lvlIdx, nb); return; }
    state.current.status = 'aim';
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
    state.current.dragStart = p; state.current.dragCurr = p;
  };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => { if (state.current.status === 'aim' && state.current.dragStart) state.current.dragCurr = getPos(e); };
  const onUp = () => { const s = state.current; if (s.status === 'aim' && s.dragStart && s.dragCurr) { const dx = s.dragStart.x - s.dragCurr.x, dy = s.dragStart.y - s.dragCurr.y; if (Math.hypot(dx, dy) > 2) { s.vx = Math.max(-9, Math.min(9, dx * 0.1)); s.vy = Math.max(-9, Math.min(9, dy * 0.1)); s.status = 'flying'; setStatus('flying'); playTone(sound, 340, 'sine', 0.15); } } s.dragStart = null; s.dragCurr = null; };

  
  const [showLB, setShowLB] = useState(false);
  const [winStreak, setWinStreak] = useState<number>(0);
  const [burstParticles, setBurstParticles] = useState<Array<{id:number,x:number,y:number,dx:number,dy:number,col:string}>>([]);
  const [cosmicBounty, setCosmicBounty] = useState<number>(() => {
    try { return parseFloat(localStorage.getItem('cosmic_bounty') || '0'); } catch { return 0; }
  });
  const [bountyPopup, setBountyPopup] = useState<{ earned: number; lvl: number } | null>(null);
  const prevStarsRef = useRef<number>(0);
  useEffect(() => {
    if (stars > prevStarsRef.current) {
      const nextStreak = winStreak + 1;
      setWinStreak(nextStreak);
      const cols = ['#34d399', '#fbbf24', '#38bdf8', '#f472b6', '#a855f7'];
      const parts = Array.from({ length: 28 }, (_, idx) => {
        const ang = (Math.PI * 2 * idx) / 28;
        const spd = 45 + (idx % 5) * 22;
        return { id: Date.now() + idx, x: 50, y: 38, dx: Math.cos(ang) * spd, dy: Math.sin(ang) * spd, col: cols[idx % cols.length] };
      });
      setBurstParticles(parts);
      setTimeout(() => setBurstParticles([]), 900);
      const earned = (lvlIdx < 5 ? 1.00 : lvlIdx < 12 ? 2.50 : lvlIdx < 20 ? 5.00 : 10.00) * (nextStreak >= 3 ? 1.5 : 1);
      setCosmicBounty((prev) => {
        const next = +(prev + earned).toFixed(2);
        try { localStorage.setItem('cosmic_bounty', String(next)); } catch {}
        return next;
      });
      setBountyPopup({ earned, lvl: lvlIdx + 1 });
      try { playSpaceTone('win'); } catch {}
    }
    prevStarsRef.current = stars;
  }, [stars]);
  const [gpTeam, setGpTeam] = useState<'solar' | 'void'>('solar');
  const [gpScore, setGpScore] = useState({ solar: 54, void: 46 });
  const [gpGhost, setGpGhost] = useState(true);
  const [gpSkin, setGpSkin] = useState(0);
  const [gpMsg, setGpMsg] = useState('');
  const notifyGP = (m: string) => { setGpMsg(m); setTimeout(() => setGpMsg(''), 2500); };
  const pullRope = (pts = 8) => {
    setGpScore(prev => ({ solar: gpTeam === 'solar' ? prev.solar + pts : prev.solar, void: gpTeam === 'void' ? prev.void + pts : prev.void }));
    notifyGP(gpTeam === 'solar' ? 'Pulled +' + pts + ' for TEAM SOLAR!' : 'Pulled +' + pts + ' for TEAM VOID!');
    fetch('/api/tug/pull', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ team: gpTeam, power: pts }) }).then(r => r.json()).then(d => { if (d && typeof d.solar === 'number') setGpScore(d); }).catch(() => {});
  };
  const gpSolarPct = Math.round((gpScore.solar / Math.max(1, gpScore.solar + gpScore.void)) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#05080f', color: 'white', minHeight: '100vh', padding: '6px', fontFamily: 'sans-serif', userSelect: 'none' }}>
      <div style={{ width: '360px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '6px 10px', borderRadius: '10px', marginBottom: '6px', border: '1px solid #1e293b' }}>
        <div>
          <button onClick={()=>setModal(modal==='levels'?'none':'levels')} style={{background:'#090d16',color:'#38bdf8',fontWeight:'bold',fontSize:'13px',border:'1px solid #1e293b',borderRadius:'6px',padding:'3px 8px'}}>{activeLvl.name} ▾</button>
          <div style={{ fontSize: '11px', color: '#cbd5e1' }}>⭐ {stars} • 💎 {gems} • 🔥 {streak}</div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button onClick={() => setModal(modal === 'shop' ? 'none' : 'shop')} style={{ padding: '5px 8px', borderRadius: '7px', border: 'none', background: '#1e293b', color: '#fff' }}>🚀</button>
          <button onClick={() => setModal(modal === 'rank' ? 'none' : 'rank')} style={{ padding: '5px 8px', borderRadius: '7px', border: 'none', background: '#1e293b', color: '#fff' }}>🏆</button>
          <button onClick={() => { playSpaceTone('click'); const next = modal === 'builder'|'levels' ? 'none' : 'builder'|'levels'; setModal(next); resetLevel(lvlIdx, next === 'builder'|'levels' ? customBodies : undefined); }} style={{ padding: '5px 8px', borderRadius: '7px', border: 'none', background: modal === 'builder'|'levels' ? '#0284c7' : '#1e293b', color: '#fff' }}>🛠️</button>
          <button onClick={() => setSound(!sound)} style={{ padding: '5px 8px', borderRadius: '7px', border: 'none', background: '#1e293b', color: '#fff' }}>{sound ? '🔊' : '🔇'}</button>
          <button onClick={() => resetLevel(lvlIdx, modal === 'builder'|'levels' ? customBodies : undefined)} style={{ padding: '5px 8px', borderRadius: '7px', border: 'none', background: '#1e293b', color: '#38bdf8' }}>↻</button>
        </div>
      </div>

      <div style={{ position: 'relative', width: '360px', height: '480px', borderRadius: '14px', overflow: 'hidden', border: '1px solid #1e293b' }}>
        <canvas ref={canvasRef} width={360} height={480} onPointerDown={(e) => { playSpaceTone("launch"); onDown(e); }} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} style={{ width: "100%", height: "100%", display: "block", touchAction: "none", userSelect: "none", cursor: "crosshair" }} />
        {modal === 'builder'|'levels' && <div style={{ position: 'absolute', top: '8px', left: '8px', right: '8px', background: 'rgba(15,23,42,0.85)', padding: '6px 10px', borderRadius: '8px', fontSize: '11px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span>🛠️ Tap anywhere to add Planet</span><button onClick={() => { playSpaceTone('click'); setCustomBodies([]); resetLevel(lvlIdx, []); }} style={{ background: '#ef4444', border: 'none', color: '#fff', borderRadius: '5px', padding: '2px 8px', fontSize: '11px' }}>Clear</button></div>}
        {modal==='levels'&&(<div style={{position:'absolute',inset:0,background:'rgba(9,13,22,0.95)',padding:'12px',display:'flex',flexDirection:'column',gap:'5px',overflowY:'auto',WebkitOverflowScrolling:'touch',zIndex:999999}}><div style={{fontSize:'15px',fontWeight:'bold',color:'#38bdf8',textAlign:'center'}}>🌌 SELECT LEVEL</div>{LEVELS.map((lv, i) =>(<button key={i} onClick={()=>{setModal('none');resetLevel(i);}} style={{display:'flex',justifyContent:'space-between',background:lvlIdx===i?'#0284c7':'#0f172a',color:'#fff',padding:'7px 10px',borderRadius:'7px',border:'1px solid #1e293b',fontWeight:'bold',fontSize:'12px',flexShrink:0}}><span>{lv.name}</span><span>{lvlIdx===i?'▶':'Play'}</span></button>))}<button onClick={()=>setModal('none')} style={{padding:'7px',borderRadius:'7px',border:'none',background:'#1e293b',color:'#fff'}}>Close</button></div>)}{modal === 'shop' && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(9,13,22,0.92)', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', overflowY: 'auto', paddingTop: 28, paddingBottom: 28, gap: '8px' }}>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#38bdf8', textAlign: 'center' }}>🚀 ORBIT SKINS (💎 {gems})</div>
            {SKINS.map((sk, i) => {
              const owned = unlocked.includes(i);
              return <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '10px', borderRadius: '10px', border: skinIdx === i ? '1px solid #22c55e' : '1px solid #1e293b' }}>
                <span style={{ color: sk.stroke, fontWeight: 'bold' }}>● {sk.name}</span>
                <button onClick={() => { playSpaceTone('click'); if (owned) setSkinIdx(i); else if (gems >= sk.cost) { setGems(gems - sk.cost); setUnlocked([...unlocked, i]); setSkinIdx(i); } }} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: owned ? '#22c55e' : '#38bdf8', color: '#090d16', fontWeight: 'bold' }}>{skinIdx === i ? 'Equipped' : owned ? 'Select' : `💎 ${sk.cost}`}</button>
              </div>;
            })}
            <button onClick={() => setModal('none')} style={{ marginTop: '8px', padding: '8px', borderRadius: '8px', border: 'none', background: '#1e293b', color: '#fff' }}>Close</button>
          </div>
        )}
        {modal === 'rank' && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(9,13,22,0.92)', padding: '16px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-start', overflowY: 'auto', paddingTop: 28, paddingBottom: 28, gap: '8px' }}>
            <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#facc15', textAlign: 'center' }}>🏆 DAILY REDIS LEADERBOARD</div>
            {[{ u: 'u/OrbitMaster', s: 42 }, { u: 'u/GravityKing', s: 33 }, { u: 'u/You (Live)', s: stars }].sort((a, b) => b.s - a.s).map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', background: '#0f172a', padding: '10px', borderRadius: '10px' }}><span>#{i + 1} {r.u}</span><span style={{ color: '#facc15', fontWeight: 'bold' }}>⭐ {r.s}</span></div>
            ))}
            <button onClick={() => setModal('none')} style={{ marginTop: '8px', padding: '8px', borderRadius: '8px', border: 'none', background: '#1e293b', color: '#fff' }}>Close</button>
          </div>
        )}
        {(status === 'win' || status === 'dead') && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(9, 13, 22, 0.85)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: status === 'win' ? '#22c55e' : '#f87171', marginBottom: '8px' }}>{status === 'win' ? '🎯 ORBIT CLEARED!' : '💥 MISSED ORBIT!'}</div>
            <div style={{ fontSize: '14px', color: '#cbd5e1', marginBottom: '16px' }}>⭐ {stars} Stars • 💎 {gems} Gems • 🔥 {streak} Streak</div>
            {shareMsg && <div style={{ fontSize: '12px', color: '#38bdf8', marginBottom: '10px' }}>{shareMsg}</div>}
            <div style={{ display: 'flex', gap: '10px' }}>
              {status === 'win' && <button onClick={() => { playSpaceTone('click'); try { navigator.clipboard?.writeText(`🎯 Orbit Cleared! ⭐ ${stars} | 💎 ${gems} | 🔥 ${streak} Streak!`); } catch {} setShareMsg('✅ Score Copied for Reddit!'); }} style={{ padding: '10px 16px', borderRadius: '10px', border: '1px solid #38bdf8', background: '#0f172a', color: '#38bdf8', fontWeight: 'bold' }}>📋 Share</button>}
              <button onClick={() => resetLevel(status === 'win' ? lvlIdx + 1 : lvlIdx, modal === 'builder'|'levels' ? customBodies : undefined)} style={{ padding: '10px 22px', borderRadius: '10px', border: 'none', background: status === 'win' ? '#22c55e' : '#38bdf8', color: '#090d16', fontWeight: 'bold' }}>{status === 'win' ? 'Next Mission ➡️' : 'Try Again ↻'}</button>
            </div>
          </div>
        )}
      </div>
      <div style={{ width: '360px', display: 'flex', justifyContent: 'space-around', fontSize: '11px', color: '#94a3b8', marginTop: '6px' }}>
        <button onClick={() => { playSpaceTone('click'); if (!shieldOn && gems >= 5) { setGems(gems - 5); setShieldOn(true); playTone(sound, 600, "sine", 0.15); } }} style={{ background: shieldOn ? "#0284c7" : "#0f172a", color: "#38bdf8", border: "1px solid #1e293b", borderRadius: "6px", padding: "2px 7px", fontSize: "11px", fontWeight: "bold" }}>{shieldOn ? "🛡️ Active" : "🛡️ 5💎"}</button>
        <button onClick={() => { playSpaceTone('click'); if (!magnetOn && gems >= 5) { setGems(gems - 5); setMagnetOn(true); playTone(sound, 720, "sine", 0.15); } }} style={{ background: magnetOn ? "#7c3aed" : "#0f172a", color: "#e879f9", border: "1px solid #1e293b", borderRadius: "6px", padding: "2px 7px", fontSize: "11px", fontWeight: "bold" }}>{magnetOn ? "🧲 Active" : "🧲 5💎"}</button><span onClick={() => setModal('rank')} style={{ color: '#38bdf8', cursor: 'pointer' }}>🏆 Redis Rank</span><span onClick={() => { playSpaceTone('click'); try { navigator.clipboard?.writeText(`🚀 Playing Tug-of-War Orbit! ⭐ ${stars}`); } catch {} }} style={{ color: '#facc15', cursor: 'pointer' }}>💬 Flex</span>
      </div>
    

      {gpMsg && <div style={{padding:"3px 10px",fontSize:10,whiteSpace:"nowrap",position:'fixed',top:150,padding:"3px 10px",fontSize:10,left:'50%',transform:'translateX(-50%)',background:'#0f172a',color:'#fde047',padding:"3px 10px",borderRadius:12,fontSize:10,fontWeight:900,border:'1px solid #facc15',zIndex:999}}>{gpMsg}</div>}
      <div style={{marginTop:14,paddingTop:4,marginTop:10,position:'fixed',top:68,left:'50%',transform:'translateX(-50%)',display:'flex',gap:5,zIndex:9999}}>
        <button onClick={() => notifyGP('DAILY ORBIT ACTIVE! Win for +15 Gems!')} style={{padding:'4px 7px',borderRadius:8,background:'#1e293b',color:'#fde047',fontWeight:800,fontSize:10,border:'1px solid #facc15'}}>DAILY</button>
        <button onClick={() => { playSpaceTone('click'); const n = ['CYAN','GOLD','RUBY']; const nx = (gpSkin+1)%3; setGpSkin(nx); notifyGP('Skin: ' + n[nx]); }} style={{padding:'4px 7px',borderRadius:8,background:'#1e293b',color:'#38bdf8',fontWeight:800,fontSize:10,border:'1px solid #38bdf8'}}>SKIN</button>
        <button onClick={() => { playSpaceTone('click'); const code = 'ORBIT-' + Math.floor(100+Math.random()*899); notifyGP('Custom [' + code + '] Built!'); pullRope(5); }} style={{padding:'4px 7px',borderRadius:8,background:'#1e293b',color:'#c084fc',fontWeight:800,fontSize:10,border:'1px solid #a855f7'}}>BUILD</button>
        <button onClick={() => { playSpaceTone('click'); setGpGhost(!gpGhost); notifyGP(!gpGhost ? 'Ghost ON' : 'Ghost OFF'); }} style={{padding:'4px 7px',borderRadius:8,background:gpGhost?'#0284c7':'#1e293b',color:'#fff',fontWeight:800,fontSize:10,border:'1px solid #38bdf8'}}>GHOST</button>
        <button onClick={() => { playSpaceTone('click'); notifyGP('Generating Battle Card...'); shareBattleCard(gpTeam, stars, gems, streak, gpScore.solar, gpScore.void); }} style={{padding:'4px 7px',borderRadius:8,background:'#16a34a',color:'#fff',fontWeight:800,fontSize:10,border:'1px solid #4ade80'}}>FLEX</button>
      </div>
      
      <div style={{position:"fixed",top:114,left:"50%",transform:"translateX(-50%)",display:"flex",gap:8,zIndex:9998}}>
        <button onClick={() => { playSpaceTone('click'); const nxt = (lvlIdx + 1) % 21; setLvlIdx(nxt); resetLevel(nxt); pullRope(10); }} style={{padding:"5px 12px",borderRadius:10,background:"linear-gradient(90deg,#f59e0b,#eab308)",color:"#000",fontWeight:900,fontSize:11,border:"none",boxShadow:"0 0 12px rgba(245,158,11,0.5)"}}>NEXT LEVEL ▶</button>
        <button onClick={() => { playSpaceTone('click'); const tmp = (lvlIdx + 1) % 21; resetLevel(tmp); setTimeout(() => resetLevel(lvlIdx), 10); if (typeof sRef !== "undefined" && sRef.current) { sRef.current.status = "aiming"; } if (typeof activeLvl !== "undefined" && activeLvl._origGoal) { activeLvl.goal.x = activeLvl._origGoal.x; activeLvl.goal.y = activeLvl._origGoal.y; activeLvl.goal.r = activeLvl._origGoal.r; } notifyGP('New Ball Ready! Drag to Shoot'); }} style={{padding:"5px 10px",borderRadius:10,background:"#0284c7",color:"#fff",fontWeight:900,fontSize:11,border:"1px solid #38bdf8"}}>NEW BALL</button>
      </div>

      {gpGhost && <div style={{position:"fixed",bottom:176,right:14,background:"rgba(15,23,42,0.92)",color:"#38bdf8",border:"1px solid rgba(56,189,248,0.4)",borderRadius:12,padding:"4px 10px",fontSize:11,fontWeight:700,zIndex:9999}}>#1 GHOST ACTIVE</div>}
      <div style={{width:342,margin:"6px auto 0 auto",background:"#0f172a",border:"1px solid #f59e0b",borderRadius:12,padding:"6px 10px",zIndex:9999}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
          <button onClick={() => { playSpaceTone('click'); setGpTeam('solar'); pullRope(6); }} style={{background:gpTeam==='solar'?'#f59e0b':'#1e293b',color:gpTeam==='solar'?'#000':'#fbbf24',border:'1px solid #f59e0b',borderRadius:7,padding:'2px 7px',fontWeight:900,fontSize:10}}>SOLAR {gpSolarPct}%</button>
          <span style={{color:'#e2e8f0',fontSize:9,fontWeight:900}}>SUBREDDIT TUG-OF-WAR</span>
          <button onClick={() => { playSpaceTone('click'); setGpTeam('void'); pullRope(6); }} style={{background:gpTeam==='void'?'#a855f7':'#1e293b',color:gpTeam==='void'?'#fff':'#c084fc',border:'1px solid #a855f7',borderRadius:7,padding:'2px 7px',fontWeight:900,fontSize:10}}>VOID {100-gpSolarPct}%</button>
        </div>
        <div style={{width:'100%',height:8,background:'#7e22ce',borderRadius:6,overflow:'hidden'}}>
          <div style={{width:gpSolarPct+'%',height:'100%',background:'#f59e0b'}} />
        </div>
      </div>

      
      <div style={{position:'fixed',top:62,right:14,zIndex:99999,background:'linear-gradient(135deg,rgba(6,78,59,0.92),rgba(15,23,42,0.92))',color:'#34d399',border:'1px solid rgba(52,211,153,0.6)',borderRadius:999,padding:'4px 10px',fontSize:10,fontWeight:900,boxShadow:'0 4px 14px rgba(16,185,129,0.25)'}}>🪙 {Math.round(cosmicBounty * 100)}</div>
      
      {burstParticles.length > 0 && (
        <div style={{position:'fixed',inset:0,pointerEvents:'none',zIndex:999998,overflow:'hidden'}}>
          {burstParticles.map(p => (
            <div key={p.id} style={{
              position:'absolute', left: p.x + '%', top: p.y + '%',
              width: 8, height: 8, borderRadius: '50%', background: p.col,
              boxShadow: '0 0 12px ' + p.col,
              transform: `translate(${p.dx}px, ${p.dy}px)`,
              transition: 'transform 0.85s cubic-bezier(0.16,1,0.3,1), opacity 0.85s ease-out',
              opacity: 0.95
            }} />
          ))}
        </div>
      )}
  
      {bountyPopup && (
        <div onClick={() => setBountyPopup(null)} style={{position:'fixed',inset:0,zIndex:999999,background:'rgba(2,6,23,0.82)',display:'flex',alignItems:'center',justifyContent:'center',padding:16,backdropFilter:'blur(6px)'}}>
          <div onClick={(e) => e.stopPropagation()} style={{width:'100%',maxWidth:300,background:'linear-gradient(180deg,#064e3b 0%,#0f172a 100%)',border:'2px solid #34d399',borderRadius:20,padding:20,textAlign:'center',color:'#f8fafc',boxShadow:'0 20px 50px rgba(16,185,129,0.35)'}}>
            <div style={{fontSize:11,fontWeight:800,letterSpacing:1.5,color:'#6ee7b7',textTransform:'uppercase'}}>Level {bountyPopup.lvl} Cleared!</div>
            <div style={{fontSize:38,fontWeight:900,color:'#34d399',margin:'8px 0',textShadow:'0 0 20px rgba(52,211,153,0.5)'}}>🪙 +{Math.round(bountyPopup.earned * 100)} COINS</div>
            <div style={{fontSize:12,color:'#cbd5e1',marginBottom:14}}>Cosmic Coins added to your Vault!{winStreak >= 2 && <span style={{display:'block',marginTop:4,color:'#fbbf24',fontWeight:900}}>🔥 {winStreak}x WIN STREAK BONUS ACTIVE!</span>}<br/><span style={{fontSize:10,color:'#94a3b8'}}>(In-Game Credits · Unlock Skins & Ranks)</span></div>
            <button onClick={() => { playSpaceTone('click'); setBountyPopup(null); const nxt = (lvlIdx + 1) % LEVELS.length; setLvlIdx(nxt); resetLevel(nxt, customBodies); }} style={{width:'100%',padding:'10px 14px',borderRadius:12,border:'none',background:'#10b981',color:'#022c22',fontWeight:900,fontSize:13,cursor:'pointer'}}>CLAIM & NEXT LEVEL →</button>
          </div>
        </div>
      )}
  
      <button onClick={() => { playSpaceTone('click'); setShowLB(true); }} style={{position:'fixed',top:62,right:86,zIndex:99999,background:'rgba(15,23,42,0.88)',color:'#fbbf24',border:'1px solid rgba(251,191,36,0.5)',borderRadius:999,padding:'4px 10px',fontSize:10,fontWeight:800,cursor:'pointer'}}>🏆 TOP</button>
      {showLB && (
        <div onClick={() => setShowLB(false)} style={{position:'fixed',inset:0,zIndex:999999,background:'rgba(2,6,23,0.84)',display:'flex',alignItems:'center',justifyContent:'center',padding:16}}>
          <div onClick={(e) => e.stopPropagation()} style={{width:'100%',maxWidth:320,background:'#0f172a',border:'1px solid #38bdf8',borderRadius:16,padding:16,color:'#f8fafc'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
              <span style={{fontWeight:900,fontSize:14,color:'#fbbf24'}}>🏆 LIVE TOP COMMANDERS</span>
              <button onClick={() => setShowLB(false)} style={{background:'transparent',border:'none',color:'#94a3b8',fontSize:16,cursor:'pointer'}}>✕</button>
            </div>
            {[
              { name: 'StatementOk801 (You)', team: gpTeam, pts: (gpTeam === 'SOLAR' ? gpScore.solar : gpScore.void) * 12 + stars * 10, you: true },
              { name: 'u/NebulaPilot', team: 'VOID', pts: 640, you: false },
              { name: 'u/SolarFlare_X', team: 'SOLAR', pts: 590, you: false },
              { name: 'u/OrbitHunter', team: 'VOID', pts: 510, you: false }
            ].sort((a,b) => b.pts - a.pts).map((p, idx) => (
              <div key={p.name} style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'8px 10px',marginBottom:6,borderRadius:10,background:p.you ? 'rgba(56,189,248,0.16)' : 'rgba(30,41,59,0.6)',border:p.you ? '1px solid #38bdf8' : '1px solid transparent'}}>
                <div style={{fontSize:12,fontWeight:700}}>
                  <span style={{color:'#fbbf24',marginRight:6}}>#{idx+1}</span>
                  <span>{p.name}</span>
                  <span style={{marginLeft:6,fontSize:9,padding:'2px 5px',borderRadius:4,background:p.team==='VOID'?'#6b21a8':'#b45309'}}>{p.team}</span>
                </div>
                <div style={{fontSize:12,fontWeight:900,color:'#38bdf8'}}>{p.pts} PTS</div>
              </div>
            ))}
            <div style={{marginTop:10,fontSize:10,color:'#94a3b8',textAlign:'center'}}>Synced via Upstash Redis · Live Subreddit Battle</div>
          </div>
        </div>
      )}
    </div>
  );
};
createRoot(document.getElementById('root')!).render(<Game />);
