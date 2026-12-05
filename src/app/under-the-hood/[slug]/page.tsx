import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { getPosts, formatDate } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getPosts().map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPosts().find((t) => t.slug === slug);
  if (!post) return {};
  return pageMetadata(post.title, post.summary, `/under-the-hood/${post.slug}`);
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPosts().find((t) => t.slug === slug);
  if (!post) notFound();

  return (
    <PageShell back={{ href: "/under-the-hood", label: "All posts" }}>
      <article>
        <p className="font-mono text-xs uppercase tracking-widest text-accent mb-6">
          {formatDate(post.date)} · {post.minutes} min
        </p>
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight mb-12">{post.title}</h1>
        {/* Markdown comes from files in this repo, so it is trusted. */}
        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </PageShell>
  );
}
