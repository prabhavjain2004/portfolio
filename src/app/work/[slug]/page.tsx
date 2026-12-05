import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import CaseStudy from "@/components/CaseStudy";
import { projectsData } from "@/lib/projectData";
import { pageMetadata } from "@/lib/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return projectsData.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.id === slug);
  if (!project) return {};
  return pageMetadata(`${project.title} – Case Study`, project.tagline, `/work/${project.id}`);
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = projectsData.findIndex((p) => p.id === slug);
  if (index === -1) notFound();
  const next = projectsData[(index + 1) % projectsData.length];

  return (
    <PageShell back={{ href: "/#projects", label: "All work" }}>
      <CaseStudy project={projectsData[index]} />
      <Link href={`/work/${next.id}`} className="group mt-24 block border-t border-gray-900 pt-10">
        <span className="block font-mono text-xs uppercase tracking-widest text-gray-400 mb-3">Next case study</span>
        <span className="font-serif italic text-3xl md:text-5xl transition-colors group-hover:text-accent">{next.title} →</span>
      </Link>
    </PageShell>
  );
}
