import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, Space_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";
import Providers from "@/components/Providers";
import { buildStructuredData } from "@/lib/structuredData";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const instrument = Instrument_Serif({ weight: "400", subsets: ["latin"], variable: "--font-instrument" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-mono" });

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Prabhav Jain – Agentic AI Engineer | LangGraph & Multi-Agent Systems",
    template: "%s | Prabhav Jain",
  },
  description:
    "Prabhav Jain is an Agentic AI Engineer in Bengaluru building production-grade multi-agent systems, RAG pipelines and stateful LLM workflows with LangGraph, FastAPI and NestJS. View projects, experience and resume.",
  keywords: [
    "Prabhav Jain",
    "Prabhav Jain AI Engineer",
    "Prabhav Jain Bengaluru",
    "Agentic AI Engineer",
    "Agentic AI Engineer Bengaluru",
    "AI Engineer Portfolio",
    "RAG Pipelines",
    "LangChain",
    "AI Agent Observability",
    "AI Systems Architect",
    "LangGraph",
    "Multi-Agent Systems",
    "Autonomous Agents",
    "LLM Engineering",
    "CDAS.ai",
    "NestJS",
    "FastAPI",
    "TypeScript",
    "Python",
  ],
  authors: [{ name: "Prabhav Jain", url: "https://github.com/prabhavjain2004" }],
  applicationName: "Prabhav Jain Portfolio",
  category: "technology",
  creator: "Prabhav Jain",
  publisher: "Prabhav Jain",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Prabhav Jain – Agentic AI Engineer",
    description:
      "Building production-grade autonomous systems, multi-agent frameworks, and deterministic execution pipelines.",
    siteName: "Prabhav Jain Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prabhav Jain – Agentic AI Engineer",
    description:
      "Building production-grade autonomous systems, multi-agent frameworks, and deterministic execution pipelines.",
    creator: "@prabhavjain2004",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${instrument.variable} ${spaceMono.variable} font-sans bg-black text-white antialiased md:cursor-none`}
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-100 focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:text-black">Skip to content</a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
