import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Projects } from "@/components/sections/Projects";
import { Philosophy } from "@/components/sections/Philosophy";
import { AIFuture } from "@/components/sections/AIFuture";
import { Contact } from "@/components/sections/Contact";
import { profile, site } from "@/content/profile";

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: profile.name,
    jobTitle: profile.role,
    url: site.url,
    email: `mailto:${profile.email}`,
    sameAs: [profile.linkedin, profile.github],
    address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
    knowsAbout: ["React", "JavaScript", "TypeScript", "Next.js", "Node.js", "Express.js", "NestJS", "MySQL", "MongoDB", "Redis", "Knex.js", "MERN stack", "AI-assisted development"],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: site.url,
    name: site.title,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": `${site.url}/#person` },
  },
];

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only-focusable fixed left-4 top-4 z-[60] rounded-full bg-accent px-5 py-3 font-medium text-accent-fg focus:not-sr-only">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Philosophy />
        <AIFuture />
        <Contact />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
