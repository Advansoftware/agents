'use client';

import { Agent } from '@/types/agent';
import { AgentCard } from './AgentCard';

interface SidebarProps {
  agents: Agent[];
}

export function AgentSidebar({ agents }: SidebarProps) {
  return (
    <div
      className="flex flex-col h-[300px] lg:h-full w-full lg:w-[400px] lg:min-w-[320px] flex-shrink-0 backdrop-blur-md border-b lg:border-b-0 lg:border-r border-white/10"
      style={{
        background: 'rgba(11, 11, 24, 0.4)',
      }}
    >
      <div className="px-6 sm:px-8 py-4 sm:py-8 border-b border-white/10">
        <h2 className="text-[10px] font-bold tracking-wider lg:tracking-[0.4em] text-indigo-400 uppercase opacity-60">
          Agent Monitor v2.4
        </h2>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-lg sm:text-2xl font-black text-white tracking-tighter truncate">AGENTS ONLINE</p>
          <span className="bg-emerald-500/10 text-emerald-400 text-[9px] sm:text-[10px] px-2 py-1 rounded border border-emerald-500/20 font-bold tracking-widest animate-pulse flex-shrink-0">
            LIVE
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
        {agents.length === 0 ? (
          <div className="py-20 text-center opacity-40 italic">
            Nenhum sinal detectado...
          </div>
        ) : (
          agents.map(a => <AgentCard key={a.id} agent={a} />)
        )}
      </div>

      {/* Admin Event Log Section */}
      <div className="p-6 bg-black/40 border-t border-white/10">
        <div className="flex items-center justify-between mb-3 text-[10px] font-mono tracking-widest opacity-40">
          <span>TERMINAL LOGS</span>
          <span className="animate-pulse">● CONNECTED</span>
        </div>
        <div className="h-[120px] overflow-y-auto space-y-2 font-mono text-[9px] scrollbar-hide">
          {[
            { t: 'INFO', m: 'Iniciando varredura de agentes...' },
            { t: 'SUCCESS', m: 'Sincronização com Supabase ativa.' },
            { t: 'WARN', m: 'Latência de 12ms detectada no setor B-14.' }
          ].map((log, i) => (
            <div key={i} className="flex gap-2">
              <span className={`font-bold ${log.t === 'INFO' ? 'text-blue-400' : log.t === 'SUCCESS' ? 'text-emerald-400' : 'text-amber-400'}`}>
                [{log.t}]
              </span>
              <span className="text-gray-400 opacity-80">{log.m}</span>
            </div>
          ))}
          <div className="text-indigo-400 flex items-center gap-2">
            <span className="animate-pulse">&gt;</span>
            <span className="animate-typewriter overflow-hidden whitespace-nowrap">Aguardando novos comandos...</span>
          </div>
        </div>
      </div>
    </div>
  );
}
