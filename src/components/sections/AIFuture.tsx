import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { aiInterests } from "@/content/philosophy";

export function AIFuture() {
  return (
    <Section
      id="ai"
      index="06"
      eyebrow="AI & what’s next"
      title="Building with AI on the job."
      lead="Since joining Logixways I build AI-first: first with Cursor, now with Claude. The AI writes the code; I direct it, review it and ship it."
      className="overflow-hidden"
    >
      <div className="relative">
        <div className="glow -right-20 -top-10 -z-10 size-96 opacity-70" style={{ background: "var(--glow-a)" }} aria-hidden="true" />
        <ul className="grid gap-px overflow-hidden rounded-[var(--r-xl)] border border-border bg-border md:grid-cols-2">
          {aiInterests.map((a, i) => (
            <li key={a.id} className="bg-surface">
              <Reveal delay={(i % 2) * 80} className="h-full p-7 md:p-10">
                <p className="eyebrow">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="h3 mt-4">{a.title}</h3>
                <p className="prose-muted mt-3 max-w-md">{a.body}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
