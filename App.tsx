import React from 'react';
import { Converter } from './components/Converter';
import { Terminal, Github } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-zinc-950 text-term-text font-mono selection:bg-term-accent/30 relative overflow-hidden">
      
      {/* Abstract Background Elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-900/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/10 blur-[120px] rounded-full pointer-events-none" />

      {/* Main Window Container */}
      <div className="w-full max-w-4xl mx-4 z-10 flex flex-col shadow-2xl shadow-black/50 rounded-xl overflow-hidden border border-term-border bg-term-bg/90 backdrop-blur-sm transition-all duration-300">
        
        {/* Title Bar */}
        <div className="bg-zinc-900/80 border-b border-term-border px-4 py-3 flex items-center justify-between select-none">
            <div className="flex items-center gap-2">
                <div className="flex gap-1.5 mr-4">
                    <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 transition-colors"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 transition-colors"></div>
                </div>
                <div className="flex items-center gap-2 text-sm text-term-muted">
                    <Terminal size={14} />
                    <span className="font-semibold">gh-raw-converter</span>
                </div>
            </div>
            <div className="text-xs text-term-muted/50 hidden sm:block">
                bash — 80x24
            </div>
        </div>

        {/* Content Area */}
        <div className="p-6 sm:p-10 min-h-[500px] flex flex-col">
            <Converter />
        </div>
        
        {/* Status Bar */}
        <div className="bg-term-accent text-white px-4 py-1 text-xs flex justify-between items-center font-bold">
             <div className="flex gap-4">
                 <span>NORMAL</span>
                 <span className="opacity-80">main</span>
             </div>
             <div className="flex items-center gap-1 opacity-90">
                <Github size={12} />
                <span>GITHUB API: READY</span>
             </div>
        </div>
      </div>
    </div>
  );
};

export default App;