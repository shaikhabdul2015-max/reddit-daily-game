import { createRoot } from "react-dom/client";
import React, { useEffect, useRef, useState } from 'react';

interface Body { x: number; y: number; r: number; m: number; type: string; col: string; ring?: boolean; }
interface Gem { x: number; y: number; got?: boolean; }
interface Level { name: string; start: { x: number; y: number }; goal: { x: number; y: number; r: number }; bodies: Body[]; gems: Gem[]; }

const LEVELS: Level[] = [
  { name: '1. First Orbit', start: { x: 80, y: 360 }, goal: { x: 280, y: 120, r: 24 }, bodies: [{ x: 180, y: 240, r: 28, m: 420, type: 'planet', col: '#0284c7', ring: true }], gems: [{ x: 120, y: 165 }, { x: 240, y: 300 }] },
  { name: '2. Twin Pull', start: { x: 75, y: 375 }, goal: { x: 285, y: 105, r: 22 }, bodies: [{ x: 140, y: 210, r: 22, m: 340, type: 'planet', col: '#8b5cf6' }, { x: 230, y: 280, r: 24, m: 380, type: 'planet', col: '#ec4899', ring: true }], gems: [{ x: 180, y: 130 }, { x: 185, y: 350 }] },
  { name: '3. Black Hole', start: { x: 75, y: 370 }, goal: { x: 285, y: 110, r: 21 }, bodies: [{ x: 180, y: 235, r: 26, m: 540, type: 'blackhole', col: '#7c3aed' }, { x: 110, y: 140, r: 16, m: 180, type: 'planet', col: '#06b6d4' }], gems: [{ x: 255, y: 235 }, { x: 120, y: 285 }] }
];

export const Game: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [lvlIdx, setLvlIdx] = useState(0);
  const [status, setStatus] = useState<'aim' | 'flying' | 'win' | 'dead'>('aim');
  const [stars, setStars] = useState(0);
  const [gems, setGems] = useState(0);
  const [streak, setStreak] = useState(0);
  const [shareMsg, setShareMsg] = useState('');

  const state = useRef({
    status: 'aim' as 'aim' | 'flying' | 'win' | 'dead',
    px: LEVELS[0].start.x, py: LEVELS[0].start.y, vx: 0, vy: 0,
    dragStart: null as { x: number; y: number } | null,
    dragCurr: null as { x: number; y: number } | null,
    trail: [] as { x: number; y: number }[],
    particles: [] as { x: number; y: number; vx: number; vy: number; life: number; col: string }[],
    lvlGems: LEVELS[0].gems.map((g) => ({ ...g, got: false }))
  });

  const resetLevel = (idx: number) => {
    const safeIdx = idx % LEVELS.length;
    const l = LEVELS[safeIdx];
    setLvlIdx(safeIdx); setStatus('aim'); setShareMsg('');
    state.current = { status: 'aim', px: l.start.x, py: l.start.y, vx: 0, vy: 0, dragStart: null, dragCurr: null, trail: [], particles: [], lvlGems: l.gems.map((g) => ({ ...g, got: false })) };
  };
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let animId = 0;

    const spawnBurst = (x: number, y: number, col: string) => {
      for (let i = 0; i < 18; i++) {
        const a = Math.random() * Math.PI * 2, sp = 1 + Math.random() * 3.5;
        state.current.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 26, col });
      }
    };

    const loop = () => {
      const s = state.current, l = LEVELS[lvlIdx % LEVELS.length];
      ctx.fillStyle = '#090d16'; ctx.fillRect(0, 0, 360, 480);
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      for (let i = 0; i < 36; i++) ctx.fillRect((i * 97) % 360, (i * 151) % 480, 1.5, 1.5);

      ctx.beginPath(); ctx.arc(l.goal.x, l.goal.y, l.goal.r + Math.sin(Date.now() * 0.006) * 2.5, 0, Math.PI * 2);
      ctx.strokeStyle = '#22c55e'; ctx.lineWidth = 3.5; ctx.stroke();

      for (const b of l.bodies) {
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r * 2.3, 0, Math.PI * 2); ctx.fillStyle = 'rgba(56, 189, 248, 0.08)'; ctx.fill();
        ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fillStyle = b.col; ctx.fill();
        if (b.ring) { ctx.beginPath(); ctx.ellipse(b.x, b.y, b.r * 1.55, b.r * 0.45, -0.35, 0, Math.PI * 2); ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2.5; ctx.stroke(); }
      }

      for (const g of s.lvlGems) {
        if (g.got) continue;
        ctx.save(); ctx.translate(g.x, g.y); ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#38bdf8'; ctx.fillRect(-5, -5, 10, 10); ctx.restore();
      }

      if (s.status === 'flying') {
        for (const b of l.bodies) {
          const dx = b.x - s.px, dy = b.y - s.py, dist = Math.hypot(dx, dy);
          if (dist < b.r + 8) { s.status = 'dead'; spawnBurst(s.px, s.py, '#f87171'); setStreak(0); setStatus('dead'); break; }
          const f = b.m / Math.max(900, dist * dist);
          s.vx += (dx / dist) * f; s.vy += (dy / dist) * f;
        }
        if (s.status === 'flying') {
          s.px += s.vx; s.py += s.vy; s.trail.push({ x: s.px, y: s.py });
          if (s.trail.length > 28) s.trail.shift();
          for (const g of s.lvlGems) { if (!g.got && Math.hypot(g.x - s.px, g.y - s.py) < 18) { g.got = true; setGems((c) => c + 1); spawnBurst(g.x, g.y, '#38bdf8'); } }
          if (Math.hypot(l.goal.x - s.px, l.goal.y - s.py) < l.goal.r + 4) { s.status = 'win'; spawnBurst(l.goal.x, l.goal.y, '#22c55e'); setStars((c) => c + 3); setStreak((c) => c + 1); setStatus('win'); }
          else if (s.px < -15 || s.px > 375 || s.py < -15 || s.py > 495) { s.status = 'dead'; spawnBurst(Math.max(10, Math.min(350, s.px)), Math.max(10, Math.min(470, s.py)), '#f87171'); setStreak(0); setStatus('dead'); }
        }
      }
      if (s.trail.length > 1) {
        ctx.beginPath(); ctx.moveTo(s.trail[0].x, s.trail[0].y);
        for (const pt of s.trail) ctx.lineTo(pt.x, pt.y);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)'; ctx.lineWidth = 3; ctx.stroke();
      }
      if (s.status === 'aim' && s.dragStart && s.dragCurr) {
        const dx = s.dragStart.x - s.dragCurr.x, dy = s.dragStart.y - s.dragCurr.y, dist = Math.hypot(dx, dy);
        if (dist > 6) {
          const pct = Math.min(100, Math.round((dist / 65) * 100));
          ctx.beginPath(); ctx.arc(s.px, s.py, 22, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)'; ctx.lineWidth = 2.5; ctx.stroke();
          ctx.beginPath(); ctx.setLineDash([6, 6]); ctx.moveTo(s.px, s.py); ctx.lineTo(s.px + dx * 2.5, s.py + dy * 2.5);
          ctx.strokeStyle = '#facc15'; ctx.lineWidth = 3; ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#facc15'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(`${pct}%`, s.px + 18, s.py - 12);
        }
      }
      if (s.status === 'aim' || s.status === 'flying') {
        ctx.beginPath(); ctx.arc(s.px, s.py, 9, 0, Math.PI * 2); ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.stroke();
      }
      s.particles = s.particles.filter((p) => p.life > 0);
      for (const p of s.particles) { p.x += p.vx; p.y += p.vy; p.life -= 1; ctx.fillStyle = p.col; ctx.fillRect(p.x, p.y, 3, 3); }
      animId = requestAnimationFrame(loop);
    };
    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [lvlIdx]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => { const r = e.currentTarget.getBoundingClientRect(); return { x: ((e.clientX - r.left) / (r.width || 1)) * 360, y: ((e.clientY - r.top) / (r.height || 1)) * 480 }; };
  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => { if (state.current.status !== 'aim') return; try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} const p = getPos(e); state.current.dragStart = p; state.current.dragCurr = p; };
  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => { if (state.current.status === 'aim' && state.current.dragStart) state.current.dragCurr = getPos(e); };
  const onUp = () => { const s = state.current; if (s.status === 'aim' && s.dragStart && s.dragCurr) { const dx = s.dragStart.x - s.dragCurr.x, dy = s.dragStart.y - s.dragCurr.y; if (Math.hypot(dx, dy) > 10) { s.vx = Math.max(-9, Math.min(9, dx * 0.1)); s.vy = Math.max(-9, Math.min(9, dy * 0.1)); s.status = 'flying'; setStatus('flying'); } } s.dragStart = null; s.dragCurr = null; };
  const curLvl = LEVELS[lvlIdx % LEVELS.length];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: '#05080f', color: 'white', minHeight: '100vh', padding: '8px', fontFamily: 'sans-serif', userSelect: 'none' }}>
      <div style={{ width: '360px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#0f172a', padding: '8px 12px', borderRadius: '10px', marginBottom: '8px', border: '1px solid #1e293b' }}>
        <div><div style={{ fontSize: '13px', fontWeight: 'bold', color: '#38bdf8' }}>{curLvl.name}</div><div style={{ fontSize: '12px', color: '#cbd5e1' }}>⭐ {stars} • 💎 {gems} • 🔥 {streak}</div></div>
        <button onClick={() => resetLevel(lvlIdx)} style={{ padding: '6px 12px', borderRadius: '8px', border: 'none', background: '#1e293b', color: '#38bdf8', fontWeight: 'bold', cursor: 'pointer' }}>↻ Reset</button>
      </div>
      <div style={{ position: 'relative', width: '360px', height: '480px', borderRadius: '14px', overflow: 'hidden', border: '1px solid #1e293b' }}>
        <canvas ref={canvasRef} width={360} height={480} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { state.current.dragStart = null; state.current.dragCurr = null; }} style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none' }} />
        {(status === 'win' || status === 'dead') && (
          <div style={{ position: 'absolute', inset: 0, background: 'rgba(9, 13, 22, 0.85)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '20px', textAlign: 'center' }}>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: status === 'win' ? '#22c55e' : '#f87171', marginBottom: '8px' }}>{status === 'win' ? '🎯 ORBIT CLEARED!' : '💥 MISSED ORBIT!'}</div>
            <div style={{ fontSize: '14px', color: '#cbd5e1', marginBottom: '16px' }}>⭐ {stars} Stars • 💎 {gems} Gems • 🔥 {streak} Streak</div>
            {shareMsg && <div style={{ fontSize: '12px', color: '#38bdf8', marginBottom: '10px' }}>{shareMsg}</div>}
            <div style={{ display: 'flex', gap: '10px' }}>
              {status === 'win' && <button onClick={() => { try { navigator.clipboard?.writeText(`🎯 Orbit Cleared! ⭐ ${stars} | 💎 ${gems} | 🔥 ${streak} Streak!`); } catch {} setShareMsg('✅ Score Copied!'); }} style={{ padding: '10px 16px', borderRadius: '10px', border: '1px solid #38bdf8', background: '#0f172a', color: '#38bdf8', fontWeight: 'bold', cursor: 'pointer' }}>📋 Share</button>}
              <button onClick={() => resetLevel(status === 'win' ? lvlIdx + 1 : lvlIdx)} style={{ padding: '10px 22px', borderRadius: '10px', border: 'none', background: status === 'win' ? '#22c55e' : '#38bdf8', color: '#090d16', fontWeight: 'bold', cursor: 'pointer' }}>{status === 'win' ? 'Next Mission ➡️' : 'Try Again ↻'}</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Game;

createRoot(document.getElementById("root")!).render(<Game />);import bgm0 from './bgm0.wav';
import bgm1 from './bgm1.wav';
import bgm2 from './bgm2.wav';
import bgm3 from './bgm3.wav';
import bgm4 from './bgm4.wav';

const BGM_TRACKS = [bgm0, bgm1, bgm2, bgm3, bgm4];

