import React, { useState, useEffect } from 'react';
import { BoxTier, UnboxedItem } from '../types';
import { Cpu, Terminal, Play, RotateCcw, AlertTriangle, ShieldCheck, HelpCircle } from 'lucide-react';

interface UnboxSimulatorProps {
  activeTier: BoxTier;
  onInstantCheckout: (tier: BoxTier) => void;
}

export default function UnboxSimulator({ activeTier, onInstantCheckout }: UnboxSimulatorProps) {
  const [scanState, setScanState] = useState<'idle' | 'scanning' | 'completed'>('idle');
  const [scanProgress, setScanProgress] = useState(0);
  const [scannedItems, setScannedItems] = useState<UnboxedItem[]>([]);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  // Selected tier changes reset simulator state
  useEffect(() => {
    setScanState('idle');
    setScanProgress(0);
    setScannedItems([]);
    setTerminalLogs([]);
  }, [activeTier]);

  const runSimulator = () => {
    setScanState('scanning');
    setScanProgress(0);
    setScannedItems([]);
    
    const logs = [
      'Establishing quantum satellite communication link...',
      'Bypassing firewall of liquidated warehouse sub-sectors...',
      'Mapping electronic weight profiles and RFID density matrices...',
      'Decoding package manifest signatures via neural analyzer...',
      'Reconstructing cargo composition in 3D holographic wireframes...',
      'Isolating high-frequency consumer components...',
      'Neural Scan complete. Rendering detected item specs...'
    ];

    setTerminalLogs([]);
    let logIndex = 0;
    
    // Animate terminal logs rolling by
    const logInterval = setInterval(() => {
      if (logIndex < logs.length) {
        setTerminalLogs(prev => [...prev, `[SYS_LOG] ${logs[logIndex]}`]);
        logIndex++;
      } else {
        clearInterval(logInterval);
      }
    }, 350);

    // Increment progress bar
    const progressInterval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          // Randomly select 2-3 items from the tier's lootTable
          const shuffled = [...activeTier.lootTable].sort(() => 0.5 - Math.random());
          const selected = shuffled.slice(0, Math.random() > 0.5 ? 3 : 2);
          setScannedItems(selected);
          setScanState('completed');
          return 100;
        }
        return prev + 4;
      });
    }, 100);
  };

  const resetSimulator = () => {
    setScanState('idle');
    setScanProgress(0);
    setScannedItems([]);
    setTerminalLogs([]);
  };

  const getRarityGlowClass = (rarity: string) => {
    switch (rarity) {
      case 'Legendary': return 'shadow-[0_0_15px_rgba(251,191,36,0.4)] border-amber-500 bg-amber-950/20';
      case 'Epic': return 'shadow-[0_0_15px_rgba(168,85,247,0.4)] border-purple-500 bg-purple-950/20';
      case 'Rare': return 'shadow-[0_0_15px_rgba(34,211,238,0.4)] border-cyan-500 bg-cyan-950/20';
      default: return 'border-slate-800 bg-slate-900/40';
    }
  };

  const totalScannedValue = scannedItems.reduce((acc, item) => acc + item.estimatedValue, 0);

  return (
    <div className="w-full glass-morphic-glow rounded-3xl p-6 relative overflow-hidden" id="simulator-widget">
      {/* Laser scanner aura glow in background */}
      <div className="absolute top-0 left-0 w-full h-[50%] bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none"></div>

      {/* Grid lines */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative z-10">
        
        {/* Left column: Scanning Display Terminal (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2.5 mb-2">
              <Cpu className="w-5 h-5 text-cyan-400 animate-pulse" />
              <span className="font-mono text-xs font-bold text-slate-300 uppercase tracking-widest">
                Neural Scan Simulator v3.4
              </span>
            </div>
            <h3 className="font-mono text-2xl font-black text-white uppercase tracking-wide">
              Live Pallet Audit Scanner
            </h3>
            <p className="text-xs text-slate-400 mt-1 max-w-xl font-sans">
              Curious what’s inside your package? Test our automated holographic cargo scanner to preview high-probability liquidated items matching this box size!
            </p>
          </div>

          {/* Core Scanner Window */}
          <div className="my-6 relative h-64 w-full bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden flex flex-col items-center justify-center">
            {/* Animated scanner overlay */}
            {scanState === 'scanning' && (
              <div className="absolute left-0 top-0 w-full h-1 bg-cyan-400/95 laser-scanner-line z-20 shadow-[0_0_15px_#22d3ee]"></div>
            )}

            {scanState === 'idle' && (
              <div className="text-center p-6 flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mb-4 shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                  <Terminal className="w-6 h-6 text-slate-500" />
                </div>
                <p className="font-mono text-xs text-slate-300 uppercase tracking-widest font-bold">
                  Ready to Probe Cargo Manifest
                </p>
                <p className="text-[11px] text-slate-500 mt-1.5 font-mono">
                  Press START below to initialize sensor scan beam.
                </p>
              </div>
            )}

            {scanState === 'scanning' && (
              <div className="w-full h-full p-4 flex flex-col justify-between font-mono text-[10px] text-cyan-400">
                {/* Scroll of system diagnostics logs */}
                <div className="flex-1 overflow-y-auto space-y-1.5 pr-2 select-none">
                  {terminalLogs.map((log, index) => (
                    <div key={index} className="leading-relaxed opacity-90 truncate animate-fade-in">
                      {log}
                    </div>
                  ))}
                </div>
                
                {/* Loader statistics */}
                <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="animate-ping w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                    <span className="uppercase tracking-widest text-[9px] font-bold">Scanning RF Waveforms...</span>
                  </div>
                  <span className="text-white font-extrabold">{scanProgress}%</span>
                </div>
              </div>
            )}

            {scanState === 'completed' && (
              <div className="w-full h-full p-4 flex flex-col justify-between">
                <div className="text-center py-2">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-[10px] text-emerald-400 font-mono font-bold uppercase tracking-widest mb-1.5 animate-bounce">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Audit Manifest Assembled</span>
                  </div>
                  <h4 className="font-mono text-xs text-slate-300 uppercase tracking-widest">
                    Scan matches cargo profiles with 99.8% precision
                  </h4>
                </div>

                <div className="flex justify-center space-x-3 my-3">
                  {scannedItems.map((item, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col items-center justify-center p-3 rounded-xl border w-28 glass-morphic text-center transition-all ${getRarityGlowClass(item.rarity)}`}
                      id={`scanned-item-card-${idx}`}
                    >
                      <span className="text-2xl mb-1.5">🔌</span>
                      <span className="font-sans text-[10px] text-white font-bold block truncate max-w-full leading-tight">
                        {item.name}
                      </span>
                      <span className="font-mono text-[9px] text-slate-400 mt-1 uppercase block">
                        Est: ${item.estimatedValue}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-900 pt-2 flex items-center justify-between font-mono text-[10px]">
                  <span className="text-slate-500 uppercase tracking-widest">Aggregate Retail Value</span>
                  <span className="text-emerald-400 font-extrabold text-xs glow-text-green">${totalScannedValue.toFixed(2)} USD</span>
                </div>
              </div>
            )}
          </div>

          {/* Action triggers */}
          <div className="flex items-center space-x-3">
            {scanState === 'idle' ? (
              <button
                onClick={runSimulator}
                className="flex-1 py-3 px-5 rounded-xl font-mono text-xs font-black text-black bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all flex items-center justify-center space-x-2 cursor-pointer uppercase tracking-wider"
                id="simulator-start-btn"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Trigger Neural Inventory Scan</span>
              </button>
            ) : (
              <button
                onClick={resetSimulator}
                disabled={scanState === 'scanning'}
                className="flex-1 py-3 px-5 rounded-xl font-mono text-xs font-black text-slate-300 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-45 disabled:pointer-events-none uppercase tracking-wider"
                id="simulator-reset-btn"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Purge & Restart Scan</span>
              </button>
            )}
          </div>
        </div>

        {/* Right column: Loot Table Probability Ratios (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-slate-950/60 border border-slate-900 rounded-2xl p-5 relative overflow-hidden">
          {/* Top border colored laser glow */}
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-purple-500 via-cyan-400 to-transparent"></div>

          <div>
            <h4 className="font-mono text-xs text-slate-400 font-bold uppercase tracking-widest mb-4 flex items-center justify-between">
              <span>Rarity Distribution Matrix</span>
              <span className="text-cyan-400">LOOT_TABLE.json</span>
            </h4>

            {/* Simulated probability bars with custom moving glows */}
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-[10px] font-mono text-slate-300 mb-1">
                  <span className="font-bold">Legendary Items (Laptops/Vacuum Bots)</span>
                  <span className="text-amber-400">12% Prob.</span>
                </div>
                <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-[1px]">
                  <div className="h-full rounded-full bg-amber-400 moving-border-yellow" style={{ width: '12%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-mono text-slate-300 mb-1">
                  <span className="font-bold">Epic Items (Mechanical Keyboards/Soundbars)</span>
                  <span className="text-purple-400">28% Prob.</span>
                </div>
                <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-[1px]">
                  <div className="h-full rounded-full bg-purple-400 moving-border-purple" style={{ width: '28%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-mono text-slate-300 mb-1">
                  <span className="font-bold">Rare Items (Fit bands/4K Cameras)</span>
                  <span className="text-cyan-400">45% Prob.</span>
                </div>
                <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-[1px]">
                  <div className="h-full rounded-full bg-cyan-400 moving-border-cyan" style={{ width: '45%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-[10px] font-mono text-slate-300 mb-1">
                  <span className="font-bold">Common Items (Powerbanks/Lightbars)</span>
                  <span className="text-slate-400">15% Prob.</span>
                </div>
                <div className="h-2 rounded-full bg-slate-900 overflow-hidden border border-slate-800 p-[1px]">
                  <div className="h-full rounded-full bg-slate-500" style={{ width: '15%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-900/80">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-amber-500/20 text-[10px] text-slate-400 leading-relaxed font-sans">
              <span className="font-mono text-amber-400 font-extrabold uppercase block mb-1 flex items-center space-x-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Liquidated Cargo Auditing Notice</span>
              </span>
              Sourced inventories consist of verified surplus overstock lots. Content scans reflect real warehouse loot probability distributions. Actual package results may vary slightly from simulated scanners.
            </div>

            {scanState === 'completed' && (
              <button
                onClick={() => onInstantCheckout(activeTier)}
                className="w-full mt-4 py-2.5 px-4 rounded-lg font-mono text-[11px] font-black uppercase text-black bg-emerald-400 hover:bg-emerald-300 transition-all text-center cursor-pointer shadow-[0_0_12px_rgba(52,211,153,0.3)] block"
                id="lock-cargo-unboxed-checkout-btn"
              >
                🔒 Lock In Scanned Pallet Now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
