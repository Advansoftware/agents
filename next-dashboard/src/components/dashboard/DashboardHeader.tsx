'use client';

import { SystemMetrics } from './SystemMetrics';
import { SystemStats } from '@/types/agent';

interface HeaderProps {
  stats: SystemStats;
  totalAgents: number;
}

export function DashboardHeader({ stats, totalAgents }: HeaderProps) {
  return (
    <header className="px-4 sm:px-12 py-4 sm:py-8 flex flex-col md:flex-row items-center justify-between gap-4 border-b border-white/5 relative z-10 backdrop-blur-xl bg-white/[0.02]">
      <div className="flex items-center gap-4 sm:gap-8">
        <div className="hidden sm:flex w-12 h-12 lg:w-16 lg:h-16 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-xl lg:rounded-[22px] items-center justify-center shadow-2xl shadow-indigo-500/30 border border-white/10 ring-4 ring-indigo-500/10">
          <span className="text-2xl lg:text-4xl text-white">🏢</span>
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tighter text-white flex items-center justify-center md:justify-start gap-2 sm:gap-4">
            BEEL CORP <span className="text-[8px] sm:text-xs font-black bg-indigo-500 px-1.5 py-0.5 rounded-md lg:rounded-lg tracking-[0.2em] text-indigo-100 shadow-lg shadow-indigo-500/40">OS v2.4</span>
          </h1>
          <div className="flex items-center gap-4 mt-1.5 opacity-60">
            <p className="text-[10px] text-indigo-400 font-bold tracking-[0.4em] uppercase">
              Habbo Central Intelligence
            </p>
            <span className="w-1 h-1 bg-white/20 rounded-full" />
            <p className="text-[10px] text-white/40 font-mono">
              TOTAL_NODES: {totalAgents}
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 w-full lg:w-auto">
        <SystemMetrics stats={stats} />
        
        {/* Global Admin Actions */}
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl sm:rounded-2xl font-bold text-[10px] sm:text-xs tracking-widest transition-all shadow-lg shadow-indigo-500/20 active:scale-95 border border-indigo-400/20 whitespace-nowrap order-first lg:order-last">
          DEPLOY ⚡
        </button>
      </div>
    </header>
  );
}
