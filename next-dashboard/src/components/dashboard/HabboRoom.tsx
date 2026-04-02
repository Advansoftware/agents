'use client';

import { useState, useRef, useCallback } from 'react';
import { Agent } from '@/types/agent';

/* ─── Room grid ─── */
const COLS = 16;
const ROWS = 12;
const TW = 170;
const TH = 85;

function tileXY(col: number, row: number) {
  return {
    x: (col - row) * (TW / 2),
    y: (col + row) * (TH / 2),
  };
}

/* grid slots for agents (not on edges, skip more for spacing) */
function gridSlot(i: number): { c: number; r: number } {
  const slots: { c: number; r: number }[] = [];
  for (let r = 2; r < ROWS - 2; r += 2)
    for (let c = 2; c < COLS - 2; c += 2)
      slots.push({ c, r });
  return slots[i % slots.length];
}

/* ─── Habbo pixel character (SVG) ─── */
function HabboSprite({ status }: { status: string }) {
  const shirt = status === 'working' ? '#44cc44' : status === 'error' ? '#ff4444' : '#888';
  return (
    <svg viewBox="0 0 12 20" width={60} height={90} shapeRendering="crispEdges">
      <ellipse cx="6" cy="19" rx="4" ry="1" fill="rgba(0,0,0,0.2)" />
      <rect x="2" y="17" width="2" height="2" fill="#222" />
      <rect x="8" y="17" width="2" height="2" fill="#222" />
      <rect x="2" y="14" width="3" height="3" fill="#334" />
      <rect x="7" y="14" width="3" height="3" fill="#334" />
      <rect x="2" y="8" width="8" height="6" fill={shirt} />
      <rect x="0" y="9" width="2" height="4" fill={shirt} />
      <rect x="10" y="9" width="2" height="4" fill={shirt} />
      <rect x="0" y="13" width="2" height="1" fill="#e8c090" />
      <rect x="10" y="13" width="2" height="1" fill="#e8c090" />
      <rect x="5" y="7" width="2" height="1" fill="#e8c090" />
      <rect x="3" y="3" width="6" height="4" fill="#e8c090" />
      <rect x="3" y="2" width="6" height="1" fill="#333" />
      <rect x="3" y="2" width="1" height="4" fill="#333" />
      <rect x="8" y="2" width="1" height="4" fill="#333" />
      <rect x="4" y="4" width="1" height="1" fill="#111" />
      <rect x="7" y="4" width="1" height="1" fill="#111" />
      <rect x="5" y="5.5" width="2" height="0.5" fill="#c08060" />
    </svg>
  );
}

/* ─── Speech bubble for Habbo character ─── */
function HabboSpeechBubble({ text }: { text: string }) {
  const len = text.length;
  const bw = Math.max(50, Math.min(180, len * 6 + 15));
  return (
    <g>
      <rect x={-bw / 2} y={-60} width={bw} height={24} rx={6} fill="#fff" stroke="#666" strokeWidth="1" />
      <polygon points="-4,-36 4,-36 0,-28" fill="#fff" stroke="#666" strokeWidth="0" />
      <text x={0} y={-45} textAnchor="middle" fontSize={11} fill="#333" fontFamily="var(--font-vt323)">
        {text.length > 28 ? text.slice(0, 28) + '…' : text}
      </text>
    </g>
  );
}

export function HabboRoom({ agents }: { agents: Agent[] }) {
  const roomW = (COLS + ROWS) * (TW / 2);
  const roomH = (COLS + ROWS) * (TH / 2);
  const defVbX = -roomW / 2 - 20;
  const defVbY = -60;
  const defVbW = roomW + 40;
  const defVbH = roomH + 120;

  /* pan/zoom state */
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const dragRef = useRef<{ sx: number; sy: number; px: number; py: number } | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    dragRef.current = { sx: e.clientX, sy: e.clientY, px: pan.x, py: pan.y };
    (e.target as Element).setPointerCapture(e.pointerId);
  }, [pan]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.sx;
    const dy = e.clientY - dragRef.current.sy;
    setPan({ x: dragRef.current.px + dx, y: dragRef.current.py + dy });
  }, []);

  const onPointerUp = useCallback(() => { dragRef.current = null; }, []);

  const onWheel = useCallback((e: React.WheelEvent) => {
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setZoom(z => Math.max(0.3, Math.min(4, z * delta)));
  }, []);

  const transform = `translate(${pan.x}, ${pan.y}) scale(${zoom})`;

  const floors = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const { x, y } = tileXY(c, r);
      const isEdge = r === 0 || c === 0 || r === ROWS - 1 || c === COLS - 1;
      floors.push(
        <polygon
          key={`f-${c}-${r}`}
          points={`${x},${y} ${x + TW / 2},${y + TH / 2} ${x},${y + TH} ${x - TW / 2},${y + TH / 2}`}
          fill={isEdge ? '#c8aa4a' : '#dabf5e'}
          stroke={isEdge ? '#b89a3a' : '#ccaf4e'}
          strokeWidth="0.7"
        />
      );
    }
  }

  const back = tileXY(0, 0);
  const wallH = 200;

  return (
    <svg
      ref={svgRef}
      viewBox={`${defVbX} ${defVbY} ${defVbW} ${defVbH}`}
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      style={{ cursor: dragRef.current ? 'grabbing' : 'grab' }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onWheel={onWheel}
    >
      <g transform={transform}>
      <polygon points={`${back.x - 10},${back.y - wallH} ${back.x},${back.y} ${back.x - 10},${back.y + (ROWS * TH) / 2}`} fill="#6a8db8" stroke="#5a7da8" strokeWidth="1" />
      <polygon points={`${back.x},${back.y} ${back.x + 10},${back.y - wallH} ${back.x + 10},${back.y + (COLS * TH) / 2}`} fill="#6ab89a" stroke="#5aa88a" strokeWidth="1" />

      {Array.from({ length: COLS }).map((_, i) => (
        <line key={`wl${i}`} x1={tileXY(i, 0).x} y1={tileXY(i, 0).y} x2={tileXY(i, 0).x - 10} y2={tileXY(i, 0).y - wallH} stroke="#5a7da8" strokeWidth="0.5" />
      ))}
      {Array.from({ length: ROWS }).map((_, i) => (
        <line key={`wr${i}`} x1={tileXY(0, i).x} y1={tileXY(0, i).y} x2={tileXY(0, i).x + 10} y2={tileXY(0, i).y - wallH} stroke="#5aa88a" strokeWidth="0.5" />
      ))}

      {floors}

      <rect x={tileXY(6, 0).x - 24} y={tileXY(6, 0).y - wallH + 20} width="48" height="56" fill="#fffbe0" stroke="#8a7040" strokeWidth="1.5" rx="1" />
      <rect x={tileXY(6, 0).x - 21} y={tileXY(6, 0).y - wallH + 23} width="42" height="50" fill="#f0e8c0" />
      <text x={tileXY(6, 0).x} y={tileXY(6, 0).y - wallH + 50} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#c09030" fontFamily="monospace">BEEL</text>
      <text x={tileXY(6, 0).x} y={tileXY(6, 0).y - wallH + 66} textAnchor="middle" fontSize="13" fontWeight="bold" fill="#606060" fontFamily="monospace">CORP</text>

      {/* tree */}
      <g transform={`translate(${tileXY(COLS - 1, 1).x}, ${tileXY(COLS - 1, 1).y})`}>
        <rect x="-8" y="-32" width="16" height="32" fill="#d0a060" rx="2" />
        <ellipse cx="0" cy="-40" rx="20" ry="15" fill="#2a7530" />
        <ellipse cx="3" cy="-45" rx="14" ry="11" fill="#3a9540" />
      </g>

      {/* desk */}
      <g transform={`translate(${tileXY(5, 5).x}, ${tileXY(5, 5).y})`}>
        <polygon points="-26,-4 20,-16 30,-4 -16,8" fill="#b08030" stroke="#8a6020" strokeWidth="0.9" />
        <polygon points="-16,8 30,-4 30,10 -16,22" fill="#8a6020" />
        <rect x="-8" y="-27" width="16" height="17" fill="#222" rx="2" />
        <rect x="-6" y="-25" width="12" height="13" fill="#3a7a5a" />
      </g>

      {/* bookshelf */}
      <g transform={`translate(${tileXY(1, 4).x}, ${tileXY(1, 4).y})`}>
        <rect x="-5" y="-36" width="20" height="36" fill="#8a5020" rx="2" />
        <line x1="-2" y1="-22" x2="13" y2="-22" stroke="#6a3a10" strokeWidth="2" />
        <line x1="-2" y1="-12" x2="13" y2="-12" stroke="#6a3a10" strokeWidth="2" />
      </g>

      {agents.map((agent, i) => {
        const { c, r } = gridSlot(i);
        const { x, y } = tileXY(c, r);
        return (
          <g key={agent.id} style={{ transition: 'all 0.6s ease' }}>
            <ellipse cx={x} cy={y + TH / 2} rx={10} ry={5} fill="rgba(0,0,0,0.15)" />
            <g transform={`translate(${x}, ${y - 20}) scale(1.1)`}>
              <HabboSprite status={agent.status} />
            </g>
            <rect x={x - 35} y={y - 8} width={70} height={16} rx={8} fill="rgba(0,0,0,0.7)" />
            <text x={x} y={y + 5} textAnchor="middle" fill="#fff" fontSize={12} fontFamily="var(--font-vt323)" fontWeight="bold">
              {agent.agent_name}
            </text>
            {agent.current_skill && (
              <text x={x} y={y + 16} textAnchor="middle" fill={agent.status === 'error' ? '#ff6666' : agent.status === 'working' ? '#66ff66' : '#bbb'} fontSize={10} fontFamily="var(--font-vt323)">{agent.current_skill}</text>
            )}
            {agent.status !== 'idle' && agent.message && (
              <HabboSpeechBubble text={agent.message} />
            )}
          </g>
        );
      })}
      </g>
    </svg>
  );
}
