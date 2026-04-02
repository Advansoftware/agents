'use client';

export default function AgentCount({ active, total }: { active: number; total: number }) {
  return (
    <div className="flex items-center gap-6 text-sm font-mono">
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
        <span className="text-green-300">{active} ativos</span>
      </div>
      <div className="text-zinc-500">{total} total</div>
    </div>
  );
}
