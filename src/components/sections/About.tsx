import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { profile } from "@/content/profile";

const facts = [
  { label: "Experience", value: `${profile.experienceYears} years` },
  { label: "Focus", value: "Frontend · React" },
  { label: "Exploring", value: "Full-stack & AI" },
  { label: "Based in", value: "Ahmedabad, India" },
];

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="A software engineer who builds for the web and keeps learning."
    >
      <div className="grid gap-12 md:grid-cols-12">
        <div className="space-y-6 md:col-span-7">
          <Reveal>
            <p className="lead !text-fg">
              I’m a software engineer with real-world experience developing web applications, primarily focused on
              frontend development and increasingly exploring full-stack work.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <p className="prose-muted">
              I started as an intern in December 2021 and grew into a Senior React JS Developer role, working on web
              products across bidding, appointments, learning and certification, events, reporting and point-of-sale.
              In September 2025 I joined a new company and continue to build and learn there.
            </p>
          </Reveal>
          <Reveal delay={140}>
            <p className="prose-muted">
              Alongside React, TypeScript and the wider frontend toolkit, I work with Node.js, REST APIs and MongoDB,
              and I’m growing toward the MERN stack. I also use Claude and other AI-assisted workflows regularly to
              build, improve and solve problems — I’m as interested in how software gets made as in what gets made.
            </p>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Parallax speed={0.04}>
            <dl className="card grid grid-cols-2 gap-px overflow-hidden bg-border p-0">
              {facts.map((f) => (
                <Reveal key={f.label} className="bg-surface p-6">
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-2 text-lg font-semibold tracking-tight">{f.value}</dd>
                </Reveal>
              ))}
            </dl>
          </Parallax>
        </div>
      </div>
    </Section>
  );
}
