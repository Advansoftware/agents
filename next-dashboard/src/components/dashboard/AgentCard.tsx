'use client';

import { Agent } from '@/types/agent';

interface AgentCardProps {
  agent: Agent;
}

export function AgentCard({ agent }: AgentCardProps) {
  const isWorking = agent.status === 'working';
  const isError = agent.status === 'error';
  const accentColor = isWorking ? '#10b981' : isError ? '#ef4444' : '#6366f1';
  
  // Simulated XP and Level for gamification based on ID to be pure
  const idHash = agent.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const xp = agent.xp ?? (idHash % 100);
  const level = agent.level ?? Math.floor(xp / 20) + 1;
  const progress = (xp % 20) * 5; // 0-100% within level

  return (
    <div
      className="group relative bg-white/5 border border-white/5 rounded-xl p-5 transition-all hover:bg-white/10 hover:border-white/20 overflow-hidden"
    >
      {/* Glitch Overlay for errors */}
      {isError && (
        <div className="absolute inset-0 bg-red-500/5 animate-pulse pointer-events-none" />
      )}

      <div className="flex items-start justify-between relative z-10">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-12 h-12 bg-indigo-500/20 rounded-lg flex items-center justify-center overflow-hidden border border-indigo-500/30">
              <span className="text-2xl select-none">🤖</span>
            </div>
            <div 
              className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-[#0b0b18]"
              style={{ 
                background: accentColor,
                boxShadow: `0 0 12px ${accentColor}`,
                ...(isWorking ? { animation: 'pulse 1.5s infinite' } : {}) 
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center flex-wrap gap-x-2 gap-y-1">
              <p className="font-bold text-white text-base sm:text-lg leading-tight group-hover:text-indigo-300 transition-colors truncate">
                {agent.agent_name}
              </p>
              <span className="text-[9px] sm:text-[10px] bg-indigo-500/30 text-indigo-300 px-1.5 py-0.5 rounded-md border border-indigo-500/20 font-bold uppercase flex-shrink-0">
                LVL {level}
              </span>
            </div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest mt-1 font-mono truncate opacity-60">
              ID: {agent.id.slice(0, 8)}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3 relative z-10">
        <div className="flex items-center justify-between text-[10px] sm:text-xs">
          <span className="text-gray-400 uppercase tracking-tighter truncate max-w-[70%]">Skill: {agent.current_skill || 'Idle'}</span>
          <span className="text-indigo-400 font-mono italic flex-shrink-0">XP: {Math.floor(xp)}</span>
        </div>
        
        {/* XP Bar / Progress */}
        <div className="space-y-1.5">
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden border border-white/5">
            <div 
              className={`h-full transition-all duration-1000 rounded-full ${isWorking ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-indigo-500'}`}
              style={{ width: `${isWorking ? 70 : progress}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-gray-500 font-mono">
            <span>{isWorking ? 'STAMINA' : 'XP PROGRESS'}</span>
            <span>{isWorking ? '70%' : `${Math.floor(progress)}%`}</span>
          </div>
        </div>

        {agent.message && (
          <div className="bg-black/40 rounded-lg p-3 border border-white/5 backdrop-blur-sm">
            <p className="text-xs text-emerald-400/80 font-mono italic leading-relaxed break-words line-clamp-2">
              &gt; {agent.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
