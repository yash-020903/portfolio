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
      title="The tools I work with, and what I’m exploring next."
      lead="Established skills are listed separately from areas I’m still learning, so it’s clear which is which."
    >
      <Reveal>
        <SkillsExplorer groups={skillGroups} />
      </Reveal>
    </Section>
  );
}
