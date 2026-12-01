import { siteUrl } from "@/lib/site";
import { projectsData } from "@/lib/projectData";

const personId = `${siteUrl}/#person`;

// Built only from facts already shown on the page. No email/phone is exposed here on purpose.
export function buildStructuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: "Prabhav Jain Portfolio",
        alternateName: ["Prabhav Jain", "prabhavjain.tech"],
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: "Prabhav Jain – Agentic AI Engineer",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": personId,
        name: "Prabhav Jain",
        givenName: "Prabhav",
        familyName: "Jain",
        jobTitle: "Agentic AI Engineer",
        url: siteUrl,
        image: `${siteUrl}/portrait.jpg`,
        description:
          "Agentic AI Engineer building production-grade multi-agent systems with LangGraph, RAG pipelines and full-stack architectures (NestJS, FastAPI, PostgreSQL, Redis).",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Bengaluru",
          addressCountry: "IN",
        },
        worksFor: {
          "@type": "Organization",
          name: "Young Founders School",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Jain (Deemed-to-be University)",
        },
        hasOccupation: {
          "@type": "Occupation",
          name: "Agentic AI Engineer",
          occupationLocation: { "@type": "City", name: "Bengaluru" },
          skills:
            "LangGraph, Multi-Agent Systems, RAG, LLM Engineering, Python, TypeScript, FastAPI, NestJS",
        },
        sameAs: [
          "https://github.com/prabhavjain2004",
          "https://www.linkedin.com/in/prabhavjain2004",
        ],
        knowsAbout: [
          "Agentic AI",
          "Multi-Agent Systems",
          "LangGraph",
          "LangChain",
          "Retrieval-Augmented Generation",
          "LLM Engineering",
          "AI Agent Observability",
          "NestJS",
          "FastAPI",
          "PostgreSQL",
          "Redis",
          "TypeScript",
          "Python",
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Selected projects by Prabhav Jain",
        itemListElement: projectsData.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": p.github ? "SoftwareSourceCode" : "CreativeWork",
            name: p.title,
            description: p.tagline,
            keywords: p.tech.join(", "),
            dateCreated: p.year,
            author: { "@id": personId },
            ...(p.github ? { codeRepository: p.github, url: p.github } : {}),
          },
        })),
      },
    ],
  };
}
