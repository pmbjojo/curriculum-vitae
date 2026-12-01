import { resume } from "@/data";
import { shownOn } from "@/lib/surface";

import { Section } from "../section";

export function Languages() {
  return (
    <Section title="Langues">
      <table className="whitespace-nowrap">
        <tbody>
          {shownOn(resume.languages, "pdf").map((l) => (
            <tr key={l.name}>
              <td className="pr-3 font-bold">{l.name}</td>
              <td>{l.level}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
