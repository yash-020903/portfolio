import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <Section
      id="experience"
      index="02"
      eyebrow="Career journey"
      title="From intern to senior developer, and onward."
      lead="A timeline of where I’ve worked and what I’ve been doing."
    >
      <ScrollProgress className="relative">
        {/* rail */}
        <div className="absolute bottom-2 left-[0.6rem] top-2 w-px bg-border md:left-[calc(25%-0.4rem)]" aria-hidden="true">
          <div className="timeline-line h-full w-px bg-accent" />
        </div>

        <ol className="space-y-10 md:space-y-14">
          {experience.map((item) => (
            <li key={item.id} className="relative grid gap-3 pl-9 md:grid-cols-12 md:gap-8 md:pl-0">
              <span
                aria-hidden="true"
                className={`absolute left-0 top-1.5 size-[1.3rem] rounded-full border-2 md:left-[calc(25%-1.05rem)] ${
                  item.current ? "border-accent bg-accent shadow-float" : "border-border-strong bg-bg"
                }`}
              />
              <Reveal className="md:col-span-3">
                <p className="eyebrow">
                  <time dateTime={item.start.slice(0, 7)}>{item.period.split(" — ")[0]}</time> —{" "}
                  {item.end ? <time dateTime={item.end.slice(0, 7)}>{item.period.split(" — ")[1]}</time> : "Present"}
                </p>
                <p className="mt-2 text-sm text-muted">{item.kind}</p>
              </Reveal>
              <Reveal delay={90} className="md:col-span-8 md:col-start-5">
                <div className="card p-6 md:p-8">
                  <h3 className="h3">{item.role}</h3>
                  <p className={`mt-1 font-medium ${item.placeholder ? "text-muted" : "text-accent"}`}>
                    {item.company}
                  </p>
                  {item.note ? <p className="mt-4 text-sm text-muted">{item.note}</p> : null}
                  {item.current ? (
                    <p className="chip mt-4 !border-accent !text-fg">
                      <span className="size-2 rounded-full bg-accent" aria-hidden="true" /> Currently employed
                    </p>
                  ) : null}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </ScrollProgress>
    </Section>
  );
}
