"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useSpring } from "framer-motion";

const links = [
  { href: "/#about", label: "About" },
  { href: "/#process", label: "Process" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Work" },
  { href: "/#skills", label: "Stack" },
  { href: "/under-the-hood", label: "Under the Hood" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-60 transition-colors duration-300 ${
        scrolled ? "bg-black/70 backdrop-blur-xl border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-6 md:px-12">
        <a href="/#top" className="font-serif text-xl tracking-tight text-white">
          PJ<span className="text-accent">.</span>
        </a>
        <ul className="flex items-center gap-5 lg:gap-8">
          {links.map((l) => (
            <li key={l.href} className={l.href === "/under-the-hood" ? "" : "hidden md:block"}>
              <Link href={l.href} className="whitespace-nowrap font-mono text-xs uppercase tracking-widest text-gray-400 transition-colors hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href="/#contact"
          className="inline-flex min-h-11 items-center rounded-full bg-accent px-5 font-mono text-xs uppercase tracking-widest text-black transition-colors hover:bg-white"
        >
          Let&apos;s talk
        </a>
      </nav>
      <motion.div style={{ scaleX: progress }} className="h-px origin-left bg-accent" aria-hidden="true" />
    </header>
  );
}
