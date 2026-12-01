"use client";

import { motion } from "framer-motion";
import AgentGraph from "./AgentGraph";

const tech = ["LangGraph", "LangChain", "RAG", "FastAPI", "NestJS", "PostgreSQL", "pgvector", "Redis", "Langfuse", "TypeScript", "Python", "Docker", "GCP"];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-16 pt-32 md:px-12 md:pt-40 selection:bg-accent selection:text-black">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div aria-hidden="true" className="hero-grid pointer-events-none absolute inset-0" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs tracking-wide text-gray-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
            </span>
            Currently shipping AI systems at Young Founders School
          </motion.p>

          <motion.h1
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-[clamp(3.5rem,11vw,8.5rem)] leading-[0.88] tracking-tighter"
          >
            Prabhav Jain
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }}
            className="mt-6 font-serif text-2xl italic text-white md:text-3xl"
          >
            Agentic AI engineer, based in Bengaluru
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 max-w-xl text-lg font-light leading-relaxed text-gray-400 md:text-xl"
          >
            I build <span className="text-white">multi-agent systems that survive production</span>: orchestrated with LangGraph, graded by evals, traced end-to-end and able to recover from failure. Currently shipping AI automation at Young Founders School.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8 }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <a href="mailto:aadimate2004@gmail.com?subject=Hello%20Prabhav" className="inline-flex min-h-12 items-center rounded-full bg-accent px-8 font-mono text-xs uppercase tracking-widest text-black transition-colors hover:bg-white">
              Get in touch
            </a>
            <a href="/PrabhavResume.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center rounded-full border border-white/25 px-8 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:border-white hover:bg-white/10">
              Resume ↓
            </a>
            <a href="#projects" className="inline-flex min-h-12 items-center px-4 font-mono text-xs uppercase tracking-widest text-gray-300 underline-offset-8 transition-colors hover:text-accent hover:underline">
              See the work ↗
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3, duration: 1 }}
          className="lg:col-span-5"
        >
          <AgentGraph />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-20 max-w-6xl overflow-hidden border-y border-white/10 py-4 [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]" aria-label="Core technologies">
        <div className="marquee flex w-max gap-10 font-mono text-xs uppercase tracking-widest text-gray-400">
          {[...tech, ...tech].map((t, i) => (
            <span key={i} aria-hidden={i >= tech.length} className="whitespace-nowrap">{t} <span className="ml-10 text-accent">/</span></span>
          ))}
        </div>
      </div>
    </section>
  );
}
