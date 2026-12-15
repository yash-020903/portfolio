import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { principles } from "@/content/philosophy";

export function Philosophy() {
  return (
    <Section
      id="philosophy"
      index="05"
      eyebrow="Philosophy"
      title="How I approach building software."
    >
      <ul className="grid gap-5 sm:grid-cols-2">
        {principles.map((p, i) => (
          <li key={p.id}>
            <Reveal delay={(i % 2) * 80} className="h-full">
              <Spotlight className="card card-lift h-full p-7 md:p-9">
                <p className="eyebrow text-accent">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="h3 mt-4">{p.title}</h3>
                <p className="prose-muted mt-3">{p.body}</p>
              </Spotlight>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
