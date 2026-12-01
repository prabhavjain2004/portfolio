const roles = ["Agentic AI Engineer", "AI / LLM Engineer", "Backend (Python · NestJS)", "Applied AI Intern → Full-time"];

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-gray-900 px-6 py-28 text-center selection:bg-accent selection:text-black md:px-12 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative mx-auto max-w-4xl">
        <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-gray-300">
          <span className="h-2 w-2 rounded-full bg-green-400" /> Available now, replies within 24 hours
        </p>
        <h2 className="font-serif text-5xl leading-none tracking-tighter text-white md:text-8xl">
          Hiring for AI?
          <br />
          <span className="italic">Let&apos;s talk.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg font-light text-gray-400">
          I&apos;m looking for teams building real agentic products, where reliability, evals and observability matter.
        </p>

        <ul className="mt-8 flex flex-wrap justify-center gap-2">
          {roles.map((r) => (
            <li key={r} className="rounded-full border border-white/15 px-4 py-2 font-mono text-xs uppercase tracking-widest text-gray-300">{r}</li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
          <a href="mailto:aadimate2004@gmail.com?subject=Opportunity%20for%20Prabhav" className="w-full rounded-full bg-accent px-12 py-4 font-mono text-xs uppercase tracking-widest text-black transition-colors hover:bg-white sm:w-auto">Email me</a>
          <a href="tel:+917898575626" className="w-full rounded-full border border-white/25 px-12 py-4 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:border-white hover:bg-white/10 sm:w-auto">Call +91 78985 75626</a>
          <a href="https://wa.me/917898575626?text=Hi%20Prabhav" target="_blank" rel="noopener noreferrer" className="w-full rounded-full bg-[#25D366] px-12 py-4 font-mono text-xs uppercase tracking-widest text-black transition-colors hover:bg-white sm:w-auto">WhatsApp</a>
          <a href="https://www.linkedin.com/in/prabhavjain2004" target="_blank" rel="noopener noreferrer" className="w-full rounded-full border border-gray-700 px-12 py-4 font-mono text-xs uppercase tracking-widest text-white transition-colors hover:border-white sm:w-auto">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
