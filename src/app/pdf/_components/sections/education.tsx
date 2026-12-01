import { resume } from "@/data";
import { shownOn } from "@/lib/surface";
import { displayInterval } from "@/lib/utils";
import type { TEducation } from "@/schemas/education";

import { Section } from "../section";
import { Address, Description, Institution, InstitutionIcon } from "../utils";

export function Education() {
  return (
    <Section title="Formation">
      <ul className="flex flex-col gap-1">
        {shownOn(resume.education, "pdf").map((e) => (
          <li key={e.address.institution}>
            <EducationHeader education={e} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function EducationHeader({ education }: { education: TEducation }) {
  return (
    <div className="flex flex-col">
      <div className="flex justify-between gap-2">
        <div className="flex items-center gap-2">
          <InstitutionIcon
            src={education.icon}
            alt={education.address.institution}
          />
          <h3 className="text-cv-sm font-bold tracking-tight">
            {education.degree}
            {education.options && `, option ${education.options.join(", ")}`}
          </h3>
        </div>
        <div className="font-mono">
          {displayInterval(education.dates, "yyyy")}
        </div>
      </div>
      <Description>
        <Institution
          url={education.website}
          name={education.address.institution}
        />
        , <Address address={education.address} />
      </Description>
    </div>
  );
}
