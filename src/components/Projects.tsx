"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, useVelocity } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projectsData, Project } from "@/lib/projectData";
import ProjectDiagram from "./ProjectDiagrams";

const PREVIEW_W = 460;
const PREVIEW_H = 340;

export default function Projects() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Preview card follows the cursor with a spring and tilts with horizontal velocity
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 220, damping: 28, mass: 0.6 };
  const previewX = useSpring(mouseX, springConfig);
  const previewY = useSpring(mouseY, springConfig);
  const tilt = useTransform(useSpring(useVelocity(mouseX), { stiffness: 120, damping: 30 }), [-2000, 0, 2000], [-7, 0, 7]);

  const placePreview = (clientX: number, clientY: number, snap = false) => {
    const drift = (1 - clientX / window.innerWidth) * 60;
    const left = Math.max(window.innerWidth - PREVIEW_W - 56 - drift, 24);
    const top = Math.min(Math.max(clientY - PREVIEW_H / 2, 16), window.innerHeight - PREVIEW_H - 16);
    mouseX.set(left);
    mouseY.set(top);
    if (snap) {
      previewX.jump(left);
      previewY.jump(top);
    }
  };

  const renderRow = (project: Project, idx: number, offset: number) => {
    const dimmed = hoveredId !== null && hoveredId !== project.id;

    return (
      <motion.li
        key={project.id}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
      >
        <Link
          href={`/work/${project.id}`}
          onMouseEnter={(e) => {
            if (hoveredId === null) placePreview(e.clientX, e.clientY, true);
            setHoveredId(project.id);
          }}
          onFocus={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            placePreview(window.innerWidth * 0.55, rect.top + rect.height / 2, hoveredId === null);
            setHoveredId(project.id);
          }}
          onBlur={() => setHoveredId(null)}
          style={{ opacity: dimmed ? 0.18 : 1 }}
          className="work-row group relative w-full flex items-baseline gap-5 md:gap-10 py-8 md:py-10 border-t border-gray-900 text-left transition-opacity duration-300 focus-visible:outline-none"
        >
          <span className="absolute top-0 left-0 h-px w-full bg-accent origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-700 ease-out" />

          <span className="font-mono text-xs md:text-sm text-accent tracking-widest w-8 shrink-0">
            {String(offset + idx + 1).padStart(2, "0")}
          </span>

          <span className="flex-1 min-w-0">
            <span className="relative block font-serif tracking-tight leading-[0.95] text-[clamp(2.25rem,6.5vw,6rem)] transition-transform duration-500 ease-out group-hover:translate-x-3 md:group-hover:translate-x-6 group-focus-visible:translate-x-3 md:group-focus-visible:translate-x-6">
              <span className="work-outline block">{project.title}</span>
              <span aria-hidden="true" className="work-fill absolute inset-0 block">{project.title}</span>
            </span>
            <span className="md:hidden block mt-4 text-sm font-light text-gray-400 leading-relaxed">{project.tagline}</span>
          </span>

          <span className="hidden sm:flex flex-col items-end gap-4 shrink-0 font-mono text-xs uppercase tracking-widest text-gray-400">
            <span>{project.year}</span>
            <ArrowUpRight
              size={28}
              strokeWidth={1.5}
              className="transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-accent group-focus-visible:text-accent"
            />
          </span>
        </Link>
      </motion.li>
    );
  };

  const clientProjects = projectsData.slice(0, 3);
  const personalProjects = projectsData.slice(3);
  const activeProject = projectsData.find((p) => p.id === hoveredId) ?? null;

  const groupLabel = (label: string, count: number) => (
    <div className="flex items-center gap-4 mb-6 font-mono text-xs uppercase tracking-widest text-gray-400">
      <span>{label}</span>
      <span className="h-px flex-1 bg-gray-900" />
      <span>{String(count).padStart(2, "0")}</span>
    </div>
  );

  return (
    <section id="projects" className="py-32 px-6 md:px-12 relative selection:bg-accent selection:text-black">
      <div className="max-w-6xl mx-auto">
        <header className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-4">Selected Work</h2>
            <h3 className="text-6xl md:text-8xl font-serif italic tracking-tight">Index.</h3>
          </div>
          <p className="font-mono text-xs uppercase tracking-widest text-gray-400 md:text-right">
            <span className="hidden md:inline">Hover to preview — click for the case study</span>
            <span className="md:hidden">Tap for the case study</span>
          </p>
        </header>

        <div
          onMouseMove={(e) => placePreview(e.clientX, e.clientY)}
          onMouseLeave={() => setHoveredId(null)}
        >
          {groupLabel("Client Work", clientProjects.length)}
          <ul className="mb-24 border-b border-gray-900">
            {clientProjects.map((project, idx) => renderRow(project, idx, 0))}
          </ul>

          {groupLabel("Personal Projects", personalProjects.length)}
          <ul className="border-b border-gray-900">
            {personalProjects.map((project, idx) => renderRow(project, idx, clientProjects.length))}
          </ul>
        </div>
      </div>

      {/* Cursor-following preview (desktop) */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            aria-hidden="true"
            style={{ x: previewX, y: previewY, rotate: tilt, width: PREVIEW_W, height: PREVIEW_H }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="hidden md:block fixed top-0 left-0 z-40 pointer-events-none overflow-hidden rounded-2xl border border-gray-800 bg-[#0a0a0a] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.9)]"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="absolute inset-0 flex flex-col"
              >
                <div className="relative h-[190px] border-b border-gray-900 overflow-hidden bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] bg-size-[18px_18px]">
                  <div className="absolute inset-x-0 top-0 z-5 h-12 bg-linear-to-b from-[#0a0a0a] to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 z-5 h-8 bg-linear-to-t from-[#0a0a0a] to-transparent" />
                  <span className="absolute top-4 left-5 z-10 font-mono text-xs uppercase tracking-widest text-accent">
                    {activeProject.year} — {activeProject.hasArchitecture ? "Architecture" : "Stack"}
                  </span>
                  {activeProject.hasArchitecture ? (
                    <div className="absolute inset-0 px-4 pt-8 pb-2 opacity-70 [&_svg]:h-full [&_svg]:w-full [&_svg]:scale-[1.9]">
                      <ProjectDiagram id={activeProject.id} />
                    </div>
                  ) : (
                    <div className="absolute inset-0 px-5 pt-10 flex flex-wrap content-start gap-2">
                      {activeProject.tech.map((tag) => (
                        <span key={tag} className="px-3 py-1 rounded-full border border-gray-800 font-mono text-xs uppercase tracking-widest text-gray-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex-1 p-5 flex flex-col justify-between">
                  <div className="flex items-baseline gap-3">
                    <span className="font-serif italic text-5xl text-white leading-none">{activeProject.stat.value}</span>
                    <span className="font-mono text-xs uppercase tracking-widest text-gray-400">{activeProject.stat.label}</span>
                  </div>
                  <p className="text-xs font-light text-gray-400 leading-relaxed line-clamp-2">{activeProject.tagline}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
