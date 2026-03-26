import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-cyan-400 font-sans overflow-hidden relative selection:bg-fuchsia-500 selection:text-black">
      {/* NTR Background with Glitch/Duotone effect */}
      <div className="fixed inset-0 z-0">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/N._T._Rama_Rao_Jr._at_the_RRR_press_meet.jpg/800px-N._T._Rama_Rao_Jr._at_the_RRR_press_meet.jpg" 
          alt="Tollywood Actor NTR"
          className="w-full h-full object-cover opacity-40 mix-blend-luminosity filter contrast-150 grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-cyan-900/30 mix-blend-color"></div>
        <div className="absolute inset-0 bg-fuchsia-900/20 mix-blend-multiply"></div>
      </div>

      <div className="crt-overlay"></div>
      <div className="scanline"></div>

      <div className="relative z-10 flex flex-col min-h-screen p-4 md:p-8">
        <header className="w-full py-6 border-b-4 border-fuchsia-500 bg-black/80 mb-8 shadow-[0_4px_0_#00FFFF]">
          <h1 
            className="text-2xl md:text-4xl font-mono text-center text-cyan-400 glitch-text uppercase tracking-widest"
            data-text="SYSTEM.OVERRIDE // NTR_PROTOCOL"
          >
            SYSTEM.OVERRIDE // NTR_PROTOCOL
          </h1>
        </header>

        <main className="flex-grow flex flex-col xl:flex-row items-center justify-center gap-12 w-full max-w-7xl mx-auto">
          <div className="flex-1 w-full flex justify-center border-4 border-cyan-500 bg-black/80 p-6 shadow-[10px_10px_0px_#FF00FF] relative">
            <div className="absolute top-0 left-0 bg-cyan-500 text-black font-mono text-xs px-2 py-1">MODULE_01:SNAKE.EXE</div>
            <SnakeGame />
          </div>
          <div className="flex-1 w-full flex justify-center border-4 border-fuchsia-500 bg-black/80 p-6 shadow-[10px_10px_0px_#00FFFF] relative">
            <div className="absolute top-0 left-0 bg-fuchsia-500 text-black font-mono text-xs px-2 py-1">MODULE_02:AUDIO.SYS</div>
            <MusicPlayer />
          </div>
        </main>
      </div>
    </div>
  );
}
