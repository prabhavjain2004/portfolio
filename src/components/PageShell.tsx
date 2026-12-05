import Link from "next/link";
import Nav from "./Nav";
import Footer from "./Footer";

export default function PageShell({
  back,
  children,
}: {
  back: { href: string; label: string };
  children: React.ReactNode;
}) {
  return (
    <main id="main" className="min-h-dvh relative flex flex-col">
      <div className="bg-noise" />
      <Nav />
      <div className="flex-1 w-full max-w-4xl mx-auto px-6 md:px-12 pt-32 pb-24">
        <Link href={back.href} className="inline-flex min-h-11 items-center mb-10 font-mono text-xs uppercase tracking-widest text-gray-400 transition-colors hover:text-accent">
          ← {back.label}
        </Link>
        {children}
      </div>
      <Footer />
    </main>
  );
}
