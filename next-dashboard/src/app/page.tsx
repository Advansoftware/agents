'use client';

import { useEffect, useState, useCallback, useMemo } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Agent, SystemStats } from '@/types/agent';

/* ─── Components ─── */
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { AgentSidebar } from '@/components/dashboard/AgentSidebar';
import { HabboRoom } from '@/components/dashboard/HabboRoom';

/* ─── Toast ─── */
function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 4000);
    return () => clearTimeout(t);
  }, [onClose]);
  return (
    <div className="fixed top-4 right-4 z-[9999]">
      <div
        style={{
          background: 'rgba(0,0,0,0.95)',
          color: '#66ff66',
          padding: '12px 24px',
          borderRadius: 12,
          fontSize: 16,
          fontFamily: 'var(--font-vt323)',
          border: '2px solid #44cc44',
          boxShadow: '0 0 25px rgba(68,204,68,0.2)',
          backdropFilter: 'blur(10px)'
        }}
      >
        {message}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  /* ─── Simulated Admin Stats (Gamification/Admin mix) ─── */
  const stats: SystemStats = useMemo(() => ({
    cpu: 32, // Static for purity in demo
    ram: 1.2,
    latency: 12,
    uptime: '14d 2h 24m',
    tasksCompleted: 1284
  }), []);

  const loadAgents = useCallback(async () => {
    const { data } = await supabase
      .from('agent_states')
      .select('*')
      .order('updated_at', { ascending: false });
    if (data) setAgents(data as Agent[]);
  }, []);

  useEffect(() => {
    // Initial fetch
    const init = async () => {
      await loadAgents();
    };
    init();

    const sub = supabase
      .channel('habbo-room')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'agent_states' },
        (payload) => {
          const evt = payload.eventType;
          const rec = payload.new as Agent | null;

          if (evt === 'INSERT' && rec) {
            setAgents(prev => [rec, ...prev]);
            setToast(`🟢 ${rec.agent_name} entrou no escritório!`);
          } else if (evt === 'UPDATE' && rec) {
            setAgents(prev => prev.map(a => (a.id === rec.id ? rec : a)));
          } else if (evt === 'DELETE' && payload.old) {
            const oldId = (payload.old as { id: string }).id;
            setAgents(prev => prev.filter(a => a.id !== oldId));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(sub);
    };
  }, [loadAgents]);

  return (
    <div className="h-screen w-full p-2 sm:p-4 lg:p-8 flex flex-col overflow-hidden text-gray-100 bg-[#05050a] selection:bg-indigo-500/30">
      <style>{`
        @keyframes scanline {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        .monitor-glow {
          box-shadow: inset 0 0 80px rgba(99, 102, 241, 0.05), 0 20px 40px rgba(0, 0, 0, 0.4);
        }
        .dashboard-shell {
          border: 1px solid rgba(255,255,255,0.08);
          background: linear-gradient(135deg, #0b0b18 0%, #080814 100%);
          box-shadow: 0 40px 100px -20px rgba(0, 0, 0, 0.8), inset 0 1px 1px rgba(255,255,255,0.05);
        }
      `}</style>

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      <div className="flex-1 flex flex-col overflow-hidden rounded-2xl sm:rounded-[32px] lg:rounded-[40px] dashboard-shell border border-white/5 relative">
        
        <DashboardHeader stats={stats} totalAgents={agents.length} />

        <div className="flex-1 flex overflow-hidden flex-col lg:flex-row">
          {/* Sidebar */}
          <AgentSidebar agents={agents} />

          {/* Main Workspace */}
          <main className="flex-1 p-2 sm:p-6 lg:p-10 flex flex-col min-w-0 overflow-hidden bg-black/40">
            <div className="flex-1 relative rounded-xl sm:rounded-[24px] lg:rounded-[32px] overflow-hidden border border-white/5 monitor-glow group bg-[#0d0d21]">
              
              {/* Overlays (Admin HUD) */}
              <div className="absolute top-8 left-8 z-20 pointer-events-none opacity-40">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <p className="text-[12px] font-mono text-emerald-400 tracking-[0.3em] font-black underline decoration-emerald-500/30 underline-offset-4">REC [●] LIVE FEED_</p>
                </div>
                <p className="text-[9px] font-mono text-white/30 mt-2 uppercase tracking-widest">SECURE_CHANNEL: RSA-4096 / TLS 1.3</p>
              </div>

              {/* Scanning Lines (Gamer aesthetic) */}
              <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden opacity-[0.03]">
                <div className="w-full h-1.5 bg-indigo-500 shadow-[0_0_20px_#6366f1] animate-[scanline_12s_linear_infinite]" />
              </div>

              {/* Room Engine */}
              <div className="absolute inset-0 flex items-center justify-center p-6">
                <div className="w-full h-full relative" style={{ 
                  backgroundSize: '40px 40px',
                  backgroundImage: 'radial-gradient(rgba(255,255,255,0.02) 1px, transparent 0)',
                }}>
                  {agents.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-full gap-8">
                      <div className="w-24 h-24 bg-red-500/5 rounded-full flex items-center justify-center border border-red-500/10 animate-pulse">
                        <span className="text-5xl drop-shadow-[0_0_15px_rgba(239,68,68,0.4)]">📡</span>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-black tracking-[0.5em] text-red-500/50 uppercase">Searching for active signals...</p>
                        <p className="text-[10px] text-gray-600 mt-2 font-mono uppercase tracking-widest">Wait for agent deployment</p>
                      </div>
                    </div>
                  ) : (
                    <HabboRoom agents={agents} />
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>

        {/* ── Admin Footer Status ── */}
        <footer className="px-10 py-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500 tracking-[0.3em] uppercase bg-white/[0.01]">
          <div className="flex gap-10">
            <span className="flex items-center gap-3 text-indigo-400">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-ping" />
              INTEGRATED SYSTEM ACTIVE
            </span>
            <span className="opacity-40">ENCRYPTION CAPABLE</span>
          </div>
          <div className="flex gap-8 items-center">
            <div className="flex items-center gap-3 bg-emerald-500/5 px-3 py-1.5 rounded-xl border border-emerald-500/10 text-emerald-500/80 font-black">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
              STATUS: STABLE
            </div>
            <span className="opacity-40 tracking-normal">© {new Date().getFullYear()} BEEL CORP</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
