import { resume } from "@/data";

import { Section } from "../section";

export function Languages() {
  return (
    <Section title="Langues">
      <table className="whitespace-nowrap">
        <tbody>
          {resume.languages.map((l) => (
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
