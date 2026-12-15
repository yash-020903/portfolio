import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { Spotlight } from "@/components/motion/Spotlight";
import { ProductMockup } from "@/components/mockups/ProductMockup";
import { projects } from "@/content/projects";

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Featured projects"
      title="Seven products, each with its own case study."
      lead="Real-world web applications I’ve worked on. Visuals are representative illustrations — not screenshots."
    >
      <ul className="grid gap-6 md:grid-cols-2 md:gap-8">
        {projects.map((p, i) => (
          <li key={p.slug} className={i === 0 ? "md:col-span-2" : ""}>
            <Reveal delay={(i % 2) * 90}>
              <Spotlight className="card card-lift group h-full overflow-hidden">
                <Link
                  href={`/projects/${p.slug}`}
                  className="grid h-full gap-6 rounded-[inherit] p-5 sm:p-7 md:gap-8 md:p-8 md:data-[wide=true]:grid-cols-2"
                  data-wide={i === 0}
                  aria-label={`${p.name} — ${p.descriptor}. Read case study`}
                >
                  <div className="order-2 flex flex-col justify-between gap-8 md:order-none">
                    <div>
                      <p className="eyebrow flex items-center justify-between gap-4">
                        <span>
                          <span className="text-accent">{p.index}</span> — {p.category}
                        </span>
                      </p>
                      <h3 className="h2 mt-4">{p.name}</h3>
                      <p className="lead mt-3">{p.descriptor}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 font-medium">
                      Read case study
                      <span className="grid size-9 place-items-center rounded-full bg-accent text-accent-fg transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </span>
                    </span>
                  </div>
                  <div className="order-1 md:order-none">
                    <ProductMockup variant={p.mockup} name={p.name} />
                  </div>
                </Link>
              </Spotlight>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
