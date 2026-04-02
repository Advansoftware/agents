'use client';

import { SystemStats } from '@/types/agent';

interface MetricsProps {
  stats: SystemStats;
}

export function SystemMetrics({ stats }: MetricsProps) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 w-full lg:w-auto">
      {[
        { label: 'CPU', val: `${stats.cpu}%`, color: stats.cpu > 80 ? 'text-red-400' : 'text-emerald-400' },
        { label: 'RAM', val: `${stats.ram}GB`, color: 'text-indigo-400' },
        { label: 'MS', val: `${stats.latency}ms`, color: 'text-amber-400' },
        { label: 'UP', val: stats.uptime, color: 'text-blue-400' }
      ].map((m, i) => (
        <div key={i} className="bg-white/5 border border-white/10 px-3 sm:px-4 lg:px-6 py-2 sm:py-3 rounded-xl flex flex-col gap-0.5 backdrop-blur-sm shadow-inner group transition-all hover:bg-white/10 hover:border-white/20">
          <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold group-hover:text-indigo-400/60 transition-colors">{m.label}</span>
          <span className={`text-sm sm:text-base lg:text-lg font-bold font-mono tracking-tighter ${m.color} truncate`}>{m.val}</span>
        </div>
      ))}
    </div>
  );
}
