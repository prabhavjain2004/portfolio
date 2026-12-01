const stats = [
  { value: "8+", label: "Specialized Agents" },
  { value: "8K+", label: "Users Designed For" },
  { value: "<5m", label: "Risk Alert SLA" },
  { value: "04", label: "Platforms Shipped (Sole Eng)" },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 md:px-12 border-t border-gray-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32">
        
        <div className="flex flex-col justify-between">
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-8">Foundation</h2>
          
          <p className="text-3xl md:text-5xl font-serif leading-tight tracking-tight text-white mb-8">
            I don't just build agents; I build <span className="italic">production agentic systems</span> with rigorous evaluation, observability, and failure recovery.
          </p>
          
          <p className="text-lg font-light text-gray-400 font-sans max-w-md mb-12">
            Leading the AI agent layer for a university platform built for <span className="text-white">8,000+ users</span>, engineered multi-agent workflows at <span className="text-white">AegisOps</span>, and shipped 4 platforms end-to-end as sole engineer at <span className="text-white">TapNex</span>.
          </p>

          <div className="border-t border-gray-900 pt-12">
            <h2 className="text-xs font-mono uppercase tracking-widest text-accent mb-6">Education</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-serif text-white">Jain (Deemed-to-be University)</h3>
                <p className="text-sm font-mono text-gray-400 uppercase tracking-wider">B.Tech, CSE — AIML | 2023 – Present</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-px bg-gray-900 h-fit self-start sticky top-24">
          {stats.map((stat, index) => (
            <div key={index} className="bg-black p-8 md:p-12 flex flex-col justify-center aspect-square hover:bg-[#0a0a0a] transition-colors">
              <span className="text-5xl md:text-7xl font-serif italic text-white mb-4">
                {stat.value}
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
