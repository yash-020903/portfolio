import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { skillGroups } from "@/content/skills";
import { SkillsExplorer } from "./SkillsExplorer";

export function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="Technology"
      title="The tools I work with."
      lead="Frontend, the MERN backend I already ship, and the AI workflows I use on the job."
    >
      <Reveal>
        <SkillsExplorer groups={skillGroups} />
      </Reveal>
    </Section>
  );
}
