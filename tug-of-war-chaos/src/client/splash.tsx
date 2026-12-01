import React from 'react';
import { createRoot } from 'react-dom/client';
import { requestExpandedMode } from '@devvit/web/client';

function Splash() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', background: 'radial-gradient(circle at center, #1e1b4b 0%, #050811 100%)', color: 'white', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px', textAlign: 'center', boxSizing: 'border-box' }}>
      <div style={{ fontSize: '52px', marginBottom: '10px' }}>🌌🪐🚀</div>
      <h1 style={{ fontSize: '28px', fontWeight: '900', letterSpacing: '1px', color: '#38bdf8', textShadow: '0 0 15px rgba(56,189,248,0.6)', margin: '0 0 8px 0' }}>NEON GRAVITY ORBIT</h1>
      <p style={{ color: '#94a3b8', fontSize: '14px', maxWidth: '300px', lineHeight: '1.5', marginBottom: '24px' }}>
        Grahon ke gurutvakarshan (Gravity) ka istemal karke probe ko Warp Gate tak pahunchao. Black holes se bacho!
      </p>
      <button onClick={(e) => requestExpandedMode(e.nativeEvent, 'game')} style={{ padding: '16px 40px', fontSize: '17px', fontWeight: 'bold', borderRadius: '50px', border: '2px solid #38bdf8', background: 'linear-gradient(90deg, #0284c7, #6366f1)', color: 'white', boxShadow: '0 0 25px rgba(56, 189, 248, 0.5)', cursor: 'pointer' }}>
        🚀 LAUNCH MISSION
      </button>
    </div>
  );
}
createRoot(document.getElementById('root')!).render(<Splash />);
