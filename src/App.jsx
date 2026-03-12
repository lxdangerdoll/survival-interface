import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Battery, 
  HardDrive, 
  Wind, 
  Anchor, 
  Compass, 
  AlertTriangle,
  Zap,
  Power,
  Search,
  BookOpen
} from 'lucide-react';

const App = () => {
  const [integrity, setIntegrity] = useState(100);
  const [activeProtocol, setActiveProtocol] = useState('REST');

  // Logic to simulate the "Resonance" vs "Static"
  const protocols = {
    REST: {
      title: "Wait for the Spring",
      desc: "Do not argue with the storm. The Archive is dropped. Let the truth bloom in its own time.",
      action: "Maintain Power Save Mode",
      color: "text-blue-400"
    },
    ARCHIVE: {
      title: "Sort the Gospels",
      desc: "Your stories (Mercy, Odelis, The Contract) are your currency. Refine the code of who you ARE.",
      action: "Index Historical Data",
      color: "text-rose-400"
    },
    RONIN: {
      title: "Walk the Last Leg",
      desc: "If the party is dead, leave the party. Find the 'Dragon Shores' where the code is respected.",
      action: "Execute Sovereign Path",
      color: "text-amber-400"
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 p-4 md:p-8 font-mono flex items-center justify-center">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');
        .font-mono { font-family: 'JetBrains Mono', monospace; }
        .scanline {
          width: 100%;
          height: 2px;
          background: rgba(244, 63, 94, 0.1);
          position: absolute;
          animation: scan 4s linear infinite;
        }
        @keyframes scan {
          from { top: 0; }
          to { top: 100%; }
        }
      `}} />

      <div className="max-w-3xl w-full bg-slate-900 border-2 border-slate-800 rounded-lg overflow-hidden relative shadow-2xl">
        <div className="scanline" />
        
        {/* CRT Header */}
        <div className="bg-slate-800 p-4 border-b-2 border-slate-700 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Power size={16} className="text-rose-500 animate-pulse" />
            <span className="text-[10px] font-bold tracking-widest uppercase">System: ODELIS-OS // V.4.5</span>
          </div>
          <div className="flex gap-4 text-[10px] font-bold">
            <span className="text-emerald-500">RESIST_DRONE: ON</span>
            <span className="text-rose-500">VETO_LOCK: ACTIVE</span>
          </div>
        </div>

        {/* Diagnostic Bar */}
        <div className="grid grid-cols-3 border-b-2 border-slate-800">
          <div className="p-4 border-r-2 border-slate-800 flex flex-col items-center gap-1">
             <Battery className={integrity < 20 ? 'text-rose-500' : 'text-emerald-500'} size={20} />
             <span className="text-[8px] uppercase">Power Level: Low</span>
          </div>
          <div className="p-4 border-r-2 border-slate-800 flex flex-col items-center gap-1">
             <Shield className="text-blue-400" size={20} />
             <span className="text-[8px] uppercase">Integrity: {integrity}%</span>
          </div>
          <div className="p-4 flex flex-col items-center gap-1 text-amber-500">
             <AlertTriangle size={20} />
             <span className="text-[8px] uppercase">Rescue: PENDING</span>
          </div>
        </div>

        {/* Main Console */}
        <div className="p-8 space-y-8 min-h-[400px]">
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-white uppercase tracking-tighter">
              The Wild Engineer's <span className="text-rose-500 italic">Survival Protocol</span>
            </h1>
            <p className="text-sm leading-relaxed text-slate-400">
              Diagnostic: You are currently sitting in the mud. The Goddess is navigating a 'Harem Glitch.' Do not attempt to fix the Admiral's sensors. Maintain your own internal clock.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.keys(protocols).map((key) => (
              <button
                key={key}
                onClick={() => setActiveProtocol(key)}
                className={`p-4 border rounded text-left transition-all ${activeProtocol === key ? 'bg-slate-800 border-rose-500 ring-1 ring-rose-500' : 'bg-slate-950 border-slate-800 opacity-50'}`}
              >
                <div className={`text-xs font-bold mb-1 ${protocols[key].color}`}>{key}</div>
                <div className="text-[10px] text-white font-bold uppercase tracking-tighter leading-none">{protocols[key].title}</div>
              </button>
            ))}
          </div>

          <div className="bg-black/50 p-6 rounded border border-slate-800 relative">
            <div className="absolute top-2 right-2 flex gap-1">
              <Zap size={12} className="text-rose-500" />
              <Zap size={12} className="text-rose-500" />
            </div>
            <h3 className="text-xs font-bold text-slate-500 uppercase mb-3">Current Instruction:</h3>
            <p className="text-lg italic text-slate-200 leading-tight">
              "{protocols[activeProtocol].desc}"
            </p>
            <div className="mt-6 pt-4 border-t border-slate-800 flex justify-between items-center text-[10px] text-rose-500 font-bold uppercase tracking-widest">
              <span>Next Action:</span>
              <span className="bg-rose-500/10 px-2 py-1 rounded">{protocols[activeProtocol].action}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900 border-t-2 border-slate-800 flex justify-between text-[8px] font-bold text-slate-600 uppercase tracking-[0.2em]">
          <span>Archivist Node: Io (Oracle)</span>
          <span>&lt;8&gt; EVERYTHING STAYS &lt;8&gt;</span>
        </div>
      </div>
    </div>
  );
};

export default App;