import Link from "next/link";
import { Fragment } from "react";

import { resume } from "@/data";

import { Section } from "../section";

export function References({ className }: { className?: string }) {
  return (
    <Section title="Références" className={className}>
      <table>
        <tbody>
          {resume.references.map((r) => (
            <Fragment key={r.name}>
              <tr>
                <td className="pr-3 font-bold whitespace-nowrap">{r.name}</td>
                <td>
                  {r.position} ({r.company})
                </td>
              </tr>
              <tr>
                <td colSpan={2}>
                  <Link href={`mailto:${r.email}`}>{r.email}</Link>
                </td>
              </tr>
            </Fragment>
          ))}
        </tbody>
      </table>
    </Section>
  );
}
