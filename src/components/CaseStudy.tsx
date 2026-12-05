import type { Project } from "@/lib/projectData";
import ProjectDiagram from "./ProjectDiagrams";

const heading = "text-xs font-mono uppercase tracking-[0.3em] mb-6 border-b border-gray-900 pb-2 w-fit";
const button = "text-xs font-mono uppercase tracking-widest px-6 py-3 rounded-full border transition-all duration-300";

export default function CaseStudy({ project }: { project: Project }) {
  const sections = [
    { title: "Problem", content: project.problem },
    { title: "Approach & Architecture", content: project.approach },
    { title: "Agent Evaluation", content: project.evaluation },
    { title: "Observability & Reliability", content: project.observability },
    { title: "Outcome & Scale", content: project.outcome },
  ].filter((s) => s.content);

  return (
    <article>
      <p className="font-mono text-xs uppercase tracking-widest text-accent mb-6">{project.year} — Case Study</p>
      <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-white mb-6">{project.title}</h1>
      <p className="text-lg md:text-xl text-accent/80 font-mono italic mb-12 border-l-2 border-accent/20 pl-6 py-2">{project.tagline}</p>

      {(project.github || project.live) && (
        <div className="flex flex-wrap gap-4 mb-16">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${button} text-accent border-accent/20 hover:border-accent hover:bg-accent/10`}>
              GitHub Repo ↗
            </a>
          )}
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${button} text-white border-gray-800 hover:border-gray-600 hover:bg-white/5`}>
              Live Demo ↗
            </a>
          )}
        </div>
      )}

      {project.alertCallout && (
        <div className="mb-12 p-6 rounded-2xl border border-accent/30 bg-accent/5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <span className="text-accent font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-accent/40 shrink-0">Production SLA</span>
          <p className="text-white text-sm md:text-base leading-relaxed">{project.alertCallout}</p>
        </div>
      )}

      <div className="space-y-16">
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className={`${heading} text-accent/80`}>{s.title}</h2>
            <p className="text-gray-300 font-light leading-relaxed text-lg md:text-xl">{s.content}</p>
          </section>
        ))}

        {project.hasArchitecture && (
          <section className="bg-[#050505] md:border border-gray-900 md:rounded-3xl -mx-6 px-6 py-6 md:mx-0 md:p-12 overflow-hidden">
            <h2 className={`${heading} text-gray-400`}>System Architecture</h2>
            <div className="w-full overflow-x-auto pb-4">
              <div className="min-w-[720px] md:min-w-[600px]">
                <ProjectDiagram id={project.id} />
              </div>
            </div>
            <p className="md:hidden text-xs font-mono text-gray-400 mt-4 text-center">Swipe sideways to see the full diagram →</p>
          </section>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 border-t border-gray-900 pt-16">
          <section>
            <h2 className={`${heading} text-gray-400`}>Tech Stack</h2>
            <ul className="flex flex-wrap gap-3">
              {project.tech.map((tag) => (
                <li key={tag} className="text-xs font-mono text-gray-400 border border-gray-800 px-4 py-2 rounded-full bg-gray-900/30">{tag}</li>
              ))}
            </ul>
          </section>
          <section>
            <h2 className={`${heading} text-gray-400`}>Impact Metrics</h2>
            <ul className="space-y-4">
              {project.metrics.map((metric) => (
                <li key={metric} className="text-sm md:text-base font-light text-gray-400 flex items-start gap-4">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {metric}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
