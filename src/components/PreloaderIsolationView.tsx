import { useState } from 'react';
import { Preloader } from './Preloader';
import { RotateCcw, Play, Pause, FastForward, Sliders, CheckCircle2, ArrowLeft, Eye } from 'lucide-react';

interface PreloaderIsolationViewProps {
  onExitIsolation: () => void;
}

export function PreloaderIsolationView({ onExitIsolation }: PreloaderIsolationViewProps) {
  const [replayKey, setReplayKey] = useState(1);
  const [duration, setDuration] = useState(2.2);
  const [freezeOnComplete, setFreezeOnComplete] = useState(false);
  const [currentProgress, setCurrentProgress] = useState(0);

  const handleReplay = () => {
    setReplayKey((prev) => prev + 1);
  };

  const handleSetSpeed = (newDuration: number) => {
    setDuration(newDuration);
    setReplayKey((prev) => prev + 1);
  };

  return (
    <div className="fixed inset-0 z-[10000] bg-[#0D0D0D] text-[#FAF8F5] overflow-hidden select-none font-sans">
      {/* The Isolated Preloader Instance */}
      <Preloader
        key={`isolation-preloader-${replayKey}`}
        duration={duration}
        forcePlay={true}
        freezeOnComplete={freezeOnComplete}
        onProgressUpdate={(val) => setCurrentProgress(Math.round(val))}
      />

      {/* Luxury Review & Inspection HUD (docked unobtrusively at top and bottom) */}
      
      {/* Top Header Bar */}
      <header className="absolute top-0 left-0 right-0 z-[10010] p-4 sm:p-6 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-3 pointer-events-auto">
          <button
            onClick={onExitIsolation}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs text-white tracking-wider uppercase transition-all backdrop-blur-md cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Live Site</span>
          </button>
          
          <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[#AE793B]/15 border border-[#AE793B]/30 text-[11px] text-[#F2DC92] tracking-widest uppercase">
            <span className="w-2 h-2 rounded-full bg-[#AE793B] animate-pulse" />
            <span>Preloader Isolation Studio</span>
          </div>
        </div>

        {/* Live Metrics HUD */}
        <div className="pointer-events-auto flex items-center gap-2 text-[11px] font-mono bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-stone-300">
          <span>PROGRESS:</span>
          <span className="text-[#F2DC92] font-semibold tabular-nums">
            {currentProgress.toString().padStart(3, '0')}%
          </span>
          <span className="text-stone-600">|</span>
          <span>DURATION:</span>
          <span className="text-white tabular-nums">{duration}s</span>
        </div>
      </header>

      {/* Bottom Floating Control Bar */}
      <footer className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-[10010] w-[92%] max-w-2xl">
        <div className="bg-[#111111]/90 backdrop-blur-xl border border-[#AE793B]/30 rounded-2xl p-3 sm:p-4 shadow-2xl shadow-black/80 flex flex-wrap items-center justify-between gap-3 text-xs">
          
          {/* Action: Replay Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleReplay}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#AE793B] hover:bg-[#AE793B]/90 text-[#0D0D0D] font-semibold text-xs tracking-wider uppercase transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Replay Animation</span>
            </button>
          </div>

          {/* Speed Preset Buttons */}
          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10">
            <span className="text-[10px] uppercase tracking-wider text-stone-400 px-2">Speed:</span>
            
            <button
              onClick={() => handleSetSpeed(4.4)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                duration === 4.4 
                  ? 'bg-[#AE793B] text-black font-semibold' 
                  : 'text-stone-300 hover:text-white'
              }`}
              title="0.5x Slow-Motion for Ring Inspection"
            >
              0.5x (Slow)
            </button>

            <button
              onClick={() => handleSetSpeed(2.2)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                duration === 2.2 
                  ? 'bg-[#AE793B] text-black font-semibold' 
                  : 'text-stone-300 hover:text-white'
              }`}
              title="Standard Production Timing (2.2s)"
            >
              1.0x (Standard)
            </button>

            <button
              onClick={() => handleSetSpeed(1.4)}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                duration === 1.4 
                  ? 'bg-[#AE793B] text-black font-semibold' 
                  : 'text-stone-300 hover:text-white'
              }`}
              title="1.5x Brisk Pace"
            >
              1.5x (Fast)
            </button>
          </div>

          {/* Freeze Mode Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setFreezeOnComplete(!freezeOnComplete)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all text-xs cursor-pointer ${
                freezeOnComplete
                  ? 'bg-[#AE793B]/20 border-[#AE793B] text-[#F2DC92]'
                  : 'bg-white/5 border-white/10 text-stone-400 hover:text-stone-200'
              }`}
              title="Keep preloader visible at 100% without fading out"
            >
              <Pause className="w-3 h-3" />
              <span>{freezeOnComplete ? 'Hold at 100%' : 'Auto Fade-out'}</span>
            </button>
          </div>

        </div>
      </footer>
    </div>
  );
}
