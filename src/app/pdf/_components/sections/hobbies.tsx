import { resume } from "@/data";
import { shownOn } from "@/lib/surface";

import { Section } from "../section";

export function Hobbies() {
  return (
    <Section title="Centres d'intérêt" className="grow whitespace-nowrap">
      <ul className="list-inside list-disc">
        {shownOn(resume.hobbies, "pdf").map((h) => (
          <li key={h.name}>{h.name}</li>
        ))}
      </ul>
    </Section>
  );
}
