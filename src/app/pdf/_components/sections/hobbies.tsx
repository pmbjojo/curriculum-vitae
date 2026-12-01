import { resume } from "@/data";

import { Section } from "../section";

export function Hobbies() {
  return (
    <Section title="Centres d'intérêt" className="grow whitespace-nowrap">
      <ul className="list-inside list-disc">
        {resume.hobbies.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>
    </Section>
  );
}
