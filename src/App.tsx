import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Laptop, Cpu, Terminal, Zap, Shield, Gamepad2, Mic2, Settings2 } from 'lucide-react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  const [activeTab, setActiveTab] = useState('system');

  return (
    <div className="min-h-screen bg-[#05050a] text-white font-sans overflow-hidden selection:bg-cyan-500/30">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-900/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-900/10 blur-[150px] rounded-full animate-pulse [animation-delay:2s]" />
        
        {/* Fine Scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.02),rgba(0,255,0,0.01),rgba(0,0,255,0.02))] z-50 pointer-events-none bg-[length:100%_2px,3px_100%]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 flex h-screen max-w-[1600px] mx-auto overflow-hidden">
        
        {/* Left Sidebar - Navigation */}
        <div className="w-20 lg:w-24 border-r border-white/5 flex flex-col items-center py-8 gap-10 bg-black/20 backdrop-blur-md">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 180 }}
            className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 to-fuchsia-500 p-[2px] cursor-pointer"
          >
            <div className="w-full h-full bg-[#05050a] rounded-[10px] flex items-center justify-center">
              <Zap className="text-white fill-white" size={24} />
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            {[
              { id: 'system', icon: Cpu },
              { id: 'game', icon: Gamepad2 },
              { id: 'audio', icon: Mic2 },
              { id: 'terminal', icon: Terminal },
              { id: 'security', icon: Shield },
              { id: 'settings', icon: Settings2 },
            ].map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`relative group p-3 rounded-2xl transition-all duration-300 ${
                  activeTab === id ? 'bg-white/10 text-white' : 'text-white/20 hover:text-white/50'
                }`}
              >
                {activeTab === id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/10 rounded-2xl border border-white/10 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                  />
                )}
                <Icon size={24} className="relative z-10" />
                <div className="absolute left-full ml-4 px-2 py-1 bg-white text-black text-[10px] uppercase font-bold tracking-widest rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-20">
                  {id}
                </div>
              </button>
            ))}
          </div>

          <div className="mt-auto p-4 border border-white/5 rounded-xl bg-white/5 text-[9px] font-mono text-white/30 uppercase tracking-[0.2em] [writing-mode:vertical-rl] rotate-180">
            Node-Alpha-09
          </div>
        </div>

        {/* Content Area */}
        <main className="flex-1 flex flex-col overflow-hidden">
          
          {/* Header */}
          <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 bg-black/10">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Laptop className="text-cyan-500" size={20} />
              </div>
              <div className="flex flex-col">
                <h1 className="text-lg font-bold tracking-tight text-white/90">NEON COREALIS</h1>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                  <span className="text-[10px] font-mono text-emerald-500/80 uppercase tracking-widest">Network Secure</span>
                </div>
              </div>
            </div>

            <div className="hidden md:flex items-center gap-8 bg-white/5 px-6 py-2 border border-white/10 rounded-full backdrop-blur-md">
              <div className="flex flex-col items-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest">CPU Temp</span>
                <span className="text-xs font-mono font-bold text-cyan-400">42°C</span>
              </div>
              <div className="w-px h-6 bg-white/10" />
              <div className="flex flex-col items-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest">Mem Load</span>
                <span className="text-xs font-mono font-bold text-fuchsia-400">3.4 GB</span>
              </div>
              <div className="w-px h-6 bg-white/10" />
              <div className="flex flex-col items-center">
                <span className="text-[9px] text-white/30 uppercase tracking-widest">Uptime</span>
                <span className="text-xs font-mono font-bold text-emerald-400">08:24:12</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#05050a] bg-gradient-to-br from-white/10 to-transparent flex items-center justify-center text-[10px] font-bold">
                    User
                  </div>
                ))}
              </div>
            </div>
          </header>

          {/* Main Layout Grid */}
          <div className="flex-1 p-8 grid grid-cols-1 xl:grid-cols-[1fr_auto] gap-8 overflow-y-auto custom-scrollbar">
            
            {/* Center: Snake Game */}
            <div className="flex flex-col items-center justify-center min-h-[600px] relative">
              <div className="absolute top-0 left-0 text-[10px] font-mono text-white/10 uppercase tracking-[0.5em] [writing-mode:vertical-rl]">
                NEURAL_INTERFACE_ACTIVE
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="w-full flex justify-center"
                >
                  {activeTab === 'system' || activeTab === 'game' ? (
                    <SnakeGame />
                  ) : (
                    <div className="w-full max-w-2xl aspect-video rounded-3xl bg-black/40 border border-white/5 flex flex-col items-center justify-center gap-4">
                      <Terminal size={48} className="text-white/20" />
                      <p className="text-white/40 font-mono text-sm tracking-widest uppercase">Module {activeTab} in standby</p>
                      <button 
                        onClick={() => setActiveTab('game')}
                        className="px-6 py-2 rounded-full border border-cyan-500/30 text-cyan-500 text-xs font-bold uppercase tracking-widest hover:bg-cyan-500/10 transition-all"
                      >
                        Launch Game Engine
                      </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right: Music Player & Stats */}
            <div className="flex flex-col gap-8">
              <MusicPlayer />
              
              <div className="p-6 bg-black/40 backdrop-blur-xl border border-white/5 rounded-3xl flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono text-white/30 uppercase tracking-widest">Active Processes</span>
                  <span className="text-[10px] font-mono text-cyan-400">8 Running</span>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'Synth Engine', val: 78, color: 'bg-cyan-500' },
                    { label: 'Neural Buffer', val: 45, color: 'bg-fuchsia-500' },
                    { label: 'I/O Stream', val: 92, color: 'bg-emerald-500' },
                  ].map((p) => (
                    <div key={p.label} className="space-y-1">
                      <div className="flex justify-between text-[10px] text-white/50 uppercase font-bold tracking-tight">
                        <span>{p.label}</span>
                        <span>{p.val}%</span>
                      </div>
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${p.val}%` }}
                          className={`h-full ${p.color} shadow-[0_0_8px_rgba(255,255,255,0.2)]`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

          {/* Footer Bar */}
          <footer className="h-10 border-t border-white/5 flex items-center justify-between px-10 text-[9px] font-mono tracking-widest text-white/20 uppercase bg-black/10">
            <div className="flex gap-8">
              <span className="hover:text-white/50 cursor-pointer transition-colors">Documentation</span>
              <span className="hover:text-white/50 cursor-pointer transition-colors">API Keys</span>
              <span className="hover:text-white/50 cursor-pointer transition-colors">Support</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-white/40" />
                <span>Tokyo_Edge_Node_01</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1 h-1 rounded-full bg-cyan-500 shadow-[0_0_5px_cyan]" />
                <span>Connected</span>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
