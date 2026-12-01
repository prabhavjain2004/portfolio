"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

type N = { id: string; label: string; sub: string; x: number; y: number };
const nodes: N[] = [
  { id: "router", label: "Router", sub: "intent", x: 240, y: 36 },
  { id: "sup", label: "Supervisor", sub: "plan + delegate", x: 240, y: 126 },
  { id: "w1", label: "Retriever", sub: "pgvector RAG", x: 70, y: 232 },
  { id: "w2", label: "Tool Agent", sub: "ReAct loop", x: 240, y: 232 },
  { id: "w3", label: "Analyst", sub: "state machine", x: 410, y: 232 },
  { id: "eval", label: "Evaluator", sub: "LLM-as-Judge", x: 150, y: 334 },
  { id: "obs", label: "Observability", sub: "Langfuse traces", x: 330, y: 334 },
];
const edges: [string, string][] = [
  ["router", "sup"], ["sup", "w1"], ["sup", "w2"], ["sup", "w3"],
  ["w1", "eval"], ["w2", "eval"], ["w2", "obs"], ["w3", "obs"],
];
const steps = [
  { active: ["router"], log: "route(intent) → supervisor" },
  { active: ["sup"], log: "plan: 3 subtasks, delegate in parallel" },
  { active: ["w1", "w2", "w3"], log: "workers: retrieve · call tools · analyse" },
  { active: ["eval"], log: "judge: groundedness 0.94 ✓ pass" },
  { active: ["obs"], log: "trace logged · p95 3.1s · audit written" },
];
const pos = Object.fromEntries(nodes.map((n) => [n.id, n]));

export default function AgentGraph() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % steps.length), 1700);
    return () => clearInterval(t);
  }, [reduce]);

  const active = new Set(steps[i].active);
  const trail = Array.from({ length: 3 }, (_, k) => steps[(i - 2 + k + steps.length) % steps.length].log);

  return (
    <figure
      className="relative w-full rounded-3xl border border-white/10 bg-[#050505]/80 p-4 shadow-[0_0_120px_-30px_rgba(255,62,0,0.35)] backdrop-blur md:p-6"
      aria-label="Animated diagram of a multi-agent system: a router and supervisor delegate to retriever, tool and analyst agents, which are checked by an evaluator and traced by an observability layer."
    >
      <div className="mb-3 flex items-center justify-between font-mono text-xs text-gray-400">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent motion-safe:animate-pulse" /> Live agent run
        </span>
        <span>LangGraph</span>
      </div>
      <svg viewBox="0 0 480 390" className="h-auto w-full" role="img" aria-hidden="true">
        {edges.map(([a, b]) => {
          const on = active.has(a) || active.has(b);
          return (
            <line
              key={a + b}
              x1={pos[a].x} y1={pos[a].y + 22} x2={pos[b].x} y2={pos[b].y - 22}
              stroke={on ? "#FF3E00" : "#2a2a2a"} strokeWidth={on ? 1.6 : 1}
              strokeDasharray="5 5" className={on ? "agent-flow" : ""}
            />
          );
        })}
        {nodes.map((n) => {
          const on = active.has(n.id);
          return (
            <g key={n.id} style={{ transition: "all .4s" }}>
              <rect
                x={n.x - 62} y={n.y - 22} width={124} height={44} rx={12}
                fill={on ? "#1a0a05" : "#0a0a0a"} stroke={on ? "#FF3E00" : "#262626"} strokeWidth={on ? 1.6 : 1}
              />
              <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="14" fontWeight="600" fill={on ? "#fff" : "#d4d4d4"} fontFamily="var(--font-inter)">
                {n.label}
              </text>
              <text x={n.x} y={n.y + 13} textAnchor="middle" fontSize="11" fill={on ? "#FF8a5c" : "#8a8a8a"} fontFamily="var(--font-mono)">
                {n.sub}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 rounded-xl border border-white/10 bg-black p-3 font-mono text-xs leading-relaxed" aria-live="off">
        {trail.map((l, k) => (
          <div key={l} className={k === 2 ? "text-white" : "text-gray-400 opacity-70"}>
            <span className="text-accent">▸</span> {l}
          </div>
        ))}
      </div>
    </figure>
  );
}
