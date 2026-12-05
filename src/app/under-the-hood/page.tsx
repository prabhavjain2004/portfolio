import Link from "next/link";
import PageShell from "@/components/PageShell";
import { getPosts, formatDate } from "@/lib/posts";
import { pageMetadata } from "@/lib/metadata";

const description = "Notes by Prabhav Jain on agent architecture, data streaming, evaluation, and the decisions behind the systems.";

export const metadata = pageMetadata("Under the Hood", description, "/under-the-hood");

export default function UnderTheHoodPage() {
  const posts = getPosts();

  return (
    <PageShell back={{ href: "/", label: "Home" }}>
      <h1 className="text-6xl md:text-8xl font-serif italic tracking-tight mb-6">Under the Hood.</h1>
      <p className="max-w-xl text-lg font-light text-gray-400 mb-16">
        Following my decisions step by step: agent architecture, data streaming, evaluation, and what broke along the way.
      </p>

      {posts.length === 0 ? (
        <p className="border-y border-gray-900 py-10 font-mono text-xs uppercase tracking-widest text-gray-400">
          First post coming soon.
        </p>
      ) : (
        <ul className="border-b border-gray-900">
          {posts.map((t) => (
            <li key={t.slug} className="border-t border-gray-900">
              <Link href={`/under-the-hood/${t.slug}`} className="group block py-8">
                <span className="block font-mono text-xs uppercase tracking-widest text-gray-400 mb-3">
                  {formatDate(t.date)} · {t.minutes} min
                </span>
                <span className="block font-serif text-3xl md:text-4xl mb-3 transition-colors group-hover:text-accent">{t.title}</span>
                <span className="block font-light text-gray-400">{t.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  );
}
