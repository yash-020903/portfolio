import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";

/** Consistent section frame: index + eyebrow, split-text h2, optional lead. */
export function Section({
  id,
  index,
  eyebrow,
  title,
  lead,
  children,
  className = "",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`section-y relative ${className}`}>
      <div className="container-x">
        <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="eyebrow">
              <span className="text-accent">{index}</span> — {eyebrow}
            </p>
          </Reveal>
          <div className="md:col-span-9">
            <Reveal as="h2" variant="split" className="h2">
              <span id={`${id}-title`}>
                <SplitText text={title} />
              </span>
            </Reveal>
            {lead ? (
              <Reveal delay={150} className="lead mt-6 max-w-2xl">
                <p>{lead}</p>
              </Reveal>
            ) : null}
          </div>
        </header>
        {children}
      </div>
    </section>
  );
}
