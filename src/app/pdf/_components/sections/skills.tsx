import { resume } from "@/data";
import type { TSkill } from "@/schemas/skill";

import { Section } from "../section";

const skills: TSkill[] = [
  ...resume.skills,
  { domain: "Comportementales", items: resume.softSkills.map((s) => s.name) },
];

export function Skills({ className }: { className?: string }) {
  return (
    <Section title="Compétences" className={className}>
      {/* Balanced columns keep this section level with Projets beside it. */}
      <ul className="columns-2 gap-x-3 pr-5">
        {skills.map((s) => (
          <li key={s.domain} className="break-inside-avoid">
            <h3 className="font-bold">{s.domain}</h3>
            <div>{s.items.join(", ")}</div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
