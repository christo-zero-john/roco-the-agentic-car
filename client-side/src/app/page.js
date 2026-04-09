'use client';

import { useState, useEffect, useCallback } from 'react';

export default function Home() {
  const [connectionStatus, setConnectionStatus] = useState('CONNECTING'); // CONNECTING, CONNECTED, DISCONNECTED
  const [gear, setGear] = useState('D');

  // Simulate a connection phase for the UI
  useEffect(() => {
    console.log('SYSTEM: Attempting to connect to car...');
    const timer = setTimeout(() => {
      setConnectionStatus('CONNECTED');
      console.log('SYSTEM: Connection Established');
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const handlePointerDown = useCallback((control) => {
    console.log(`PRESSED: ${control}`);
  }, []);

  const handlePointerUp = useCallback((control) => {
    console.log(`RELEASED: ${control}`);
  }, []);

  const handleGearChange = useCallback((newGear) => {
    setGear(newGear);
    console.log(`GEAR SHIFT: ${newGear}`);
  }, []);

  const getStatusConfig = () => {
    switch (connectionStatus) {
      case 'CONNECTED':
        return { color: 'text-green-400', bg: 'bg-green-500', text: 'CONNECTED' };
      case 'CONNECTING':
        return { color: 'text-yellow-400', bg: 'bg-yellow-500 animate-pulse', text: 'CONNECTING...' };
      case 'DISCONNECTED':
      default:
        return { color: 'text-red-500', bg: 'bg-red-600', text: 'DISCONNECTED' };
    }
  };

  const statusConfig = getStatusConfig();

  return (
    <main className="relative flex w-full h-screen bg-[#0a0f16] overflow-hidden select-none touch-none font-sans">
      
      {/* Background Styling (Tech HUD Vibe) */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#131b26] via-[#0a0f16] to-[#05080c]"></div>
      
      {/* Grid Overlay for aesthetic */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxwYXRoIGQ9Ik02MCAwaC0ydjYwaDJWMHptLTYwIDYwaDYwdi0ySDB2MnoiIGZpbGw9IiMzMzMiIGZpbGwtb3BhY2l0eT0iMC4xIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiLz4KPC9zdmc+')] opacity-20"></div>

      {/* Connection Status Top Left */}
      <div className="absolute top-6 left-8 z-50 flex items-center gap-3 bg-black/40 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 shadow-lg">
        <div className={`w-3.5 h-3.5 rounded-full shadow-[0_0_10px_currentColor] ${statusConfig.bg}`}></div>
        <span className={`font-mono text-sm font-bold tracking-widest ${statusConfig.color}`}>
          {statusConfig.text}
        </span>
      </div>

      {/* Steering Controls (Bottom Left) */}
      <div className="absolute bottom-12 left-12 flex gap-4 z-50">
        <button
          onPointerDown={() => handlePointerDown('LEFT')}
          onPointerUp={() => handlePointerUp('LEFT')}
          onPointerLeave={() => handlePointerUp('LEFT')}
          className="group relative w-32 h-32 bg-gradient-to-br from-zinc-800 to-zinc-900 backdrop-blur-xl rounded-3xl border border-white/10 flex items-center justify-center active:scale-95 active:border-white/30 transition-all shadow-[0_15px_30px_rgba(0,0,0,0.6),inset_0_2px_10px_rgba(255,255,255,0.05)]"
        >
          <div className="absolute inset-0 bg-white/0 group-active:bg-white/5 rounded-3xl transition-colors"></div>
          <svg className="w-14 h-14 text-white/50 group-active:text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onPointerDown={() => handlePointerDown('RIGHT')}
          onPointerUp={() => handlePointerUp('RIGHT')}
          onPointerLeave={() => handlePointerUp('RIGHT')}
          className="group relative w-32 h-32 bg-gradient-to-br from-zinc-800 to-zinc-900 backdrop-blur-xl rounded-3xl border border-white/10 flex items-center justify-center active:scale-95 active:border-white/30 transition-all shadow-[0_15px_30px_rgba(0,0,0,0.6),inset_0_2px_10px_rgba(255,255,255,0.05)]"
        >
          <div className="absolute inset-0 bg-white/0 group-active:bg-white/5 rounded-3xl transition-colors"></div>
          <svg className="w-14 h-14 text-white/50 group-active:text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Gear Selector (Right Edge, Middle) */}
      <div className="absolute right-12 top-1/2 -translate-y-1/2 flex flex-col p-3 bg-black/50 backdrop-blur-xl rounded-[2rem] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.5)] z-50">
        {['D', 'N', 'R'].map((g) => (
          <button
            key={g}
            onClick={() => handleGearChange(g)}
            className={`w-16 h-20 rounded-2xl font-black text-2xl flex items-center justify-center transition-all duration-300 ${
              gear === g
                ? g === 'R' 
                  ? 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-[0_0_20px_rgba(239,68,68,0.5)] border border-red-400/50'
                  : 'bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-[0_0_20px_rgba(59,130,246,0.5)] border border-blue-400/50'
                : 'text-zinc-600 hover:bg-white/5 hover:text-zinc-400'
            }`}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Pedals (Bottom Right, positioned to the left of the gear selector) */}
      <div className="absolute bottom-12 right-40 flex items-end gap-8 z-50">
        
        {/* Brake Pedal (Wide & Red Accent) */}
        <button
          onPointerDown={() => handlePointerDown('BRAKE')}
          onPointerUp={() => handlePointerUp('BRAKE')}
          onPointerLeave={() => handlePointerUp('BRAKE')}
          className="group relative w-36 h-36 bg-gradient-to-b from-zinc-800 to-black rounded-t-xl rounded-b-md border-t-2 border-l border-r border-[#444] flex flex-col items-center justify-evenly py-4 origin-bottom active:scale-y-[0.9] active:brightness-150 transition-transform shadow-[0_20px_30px_rgba(0,0,0,0.8),inset_0_-2px_15px_rgba(239,68,68,0.15)]"
        >
          {/* Grip Lines */}
          <div className="flex flex-col gap-2 w-20">
            <div className="h-1.5 w-full bg-gradient-to-r from-red-900/50 via-red-500/50 to-red-900/50 rounded-full group-active:from-red-500 group-active:via-red-400 group-active:to-red-500 transition-colors shadow-[0_0_5px_rgba(239,68,68,0)] group-active:shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            <div className="h-1.5 w-full bg-gradient-to-r from-red-900/50 via-red-500/50 to-red-900/50 rounded-full group-active:from-red-500 group-active:via-red-400 group-active:to-red-500 transition-colors shadow-[0_0_5px_rgba(239,68,68,0)] group-active:shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            <div className="h-1.5 w-full bg-gradient-to-r from-red-900/50 via-red-500/50 to-red-900/50 rounded-full group-active:from-red-500 group-active:via-red-400 group-active:to-red-500 transition-colors shadow-[0_0_5px_rgba(239,68,68,0)] group-active:shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
            <div className="h-1.5 w-full bg-gradient-to-r from-red-900/50 via-red-500/50 to-red-900/50 rounded-full group-active:from-red-500 group-active:via-red-400 group-active:to-red-500 transition-colors shadow-[0_0_5px_rgba(239,68,68,0)] group-active:shadow-[0_0_10px_rgba(239,68,68,0.8)]"></div>
          </div>
        </button>

        {/* Gas Pedal (Tall & Green Accent) */}
        <button
          onPointerDown={() => handlePointerDown('GAS')}
          onPointerUp={() => handlePointerUp('GAS')}
          onPointerLeave={() => handlePointerUp('GAS')}
          className="group relative w-24 h-56 bg-gradient-to-b from-zinc-800 to-black rounded-t-xl rounded-b-md border-t-2 border-l border-r border-[#444] flex flex-col items-center justify-evenly py-6 origin-bottom active:scale-y-[0.85] active:brightness-150 transition-transform shadow-[0_20px_30px_rgba(0,0,0,0.8),inset_0_-2px_15px_rgba(34,197,94,0.15)]"
        >
          {/* Grip Lines */}
          <div className="flex flex-col gap-3 w-12">
            <div className="h-2 w-full bg-gradient-to-r from-emerald-900/50 via-emerald-500/50 to-emerald-900/50 rounded-full group-active:from-emerald-500 group-active:via-emerald-400 group-active:to-emerald-500 transition-colors shadow-[0_0_5px_rgba(34,197,94,0)] group-active:shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
            <div className="h-2 w-full bg-gradient-to-r from-emerald-900/50 via-emerald-500/50 to-emerald-900/50 rounded-full group-active:from-emerald-500 group-active:via-emerald-400 group-active:to-emerald-500 transition-colors shadow-[0_0_5px_rgba(34,197,94,0)] group-active:shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
            <div className="h-2 w-full bg-gradient-to-r from-emerald-900/50 via-emerald-500/50 to-emerald-900/50 rounded-full group-active:from-emerald-500 group-active:via-emerald-400 group-active:to-emerald-500 transition-colors shadow-[0_0_5px_rgba(34,197,94,0)] group-active:shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
            <div className="h-2 w-full bg-gradient-to-r from-emerald-900/50 via-emerald-500/50 to-emerald-900/50 rounded-full group-active:from-emerald-500 group-active:via-emerald-400 group-active:to-emerald-500 transition-colors shadow-[0_0_5px_rgba(34,197,94,0)] group-active:shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
            <div className="h-2 w-full bg-gradient-to-r from-emerald-900/50 via-emerald-500/50 to-emerald-900/50 rounded-full group-active:from-emerald-500 group-active:via-emerald-400 group-active:to-emerald-500 transition-colors shadow-[0_0_5px_rgba(34,197,94,0)] group-active:shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
          </div>
        </button>

      </div>
    </main>
  );
}
