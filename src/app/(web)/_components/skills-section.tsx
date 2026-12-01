import { Eyebrow } from "@/components/web/eyebrow";
import type { Skill } from "@/schemas/skill";

import { SoftSkills } from "./soft-skills";
import { TechStrip } from "./tech-strip";

export const skills: Skill[] = [
  "React",
  "Next.js",
  "TypeScript",
  ".NET",
  "Tailwind CSS",
  "Linux",
  "HTML",
  "C#",
  "Blazor",
  "Git",
  "CSS",
];

export default function SkillsSection() {
  return (
    <section className="flex flex-col gap-12">
      <div className="flex flex-col gap-4">
        <Eyebrow className="container mx-auto px-4">Stack</Eyebrow>
        <TechStrip skills={skills} />
      </div>
      <div className="container mx-auto flex flex-col gap-4 px-4">
        <Eyebrow>Soft skills</Eyebrow>
        <SoftSkills />
      </div>
    </section>
  );
}
