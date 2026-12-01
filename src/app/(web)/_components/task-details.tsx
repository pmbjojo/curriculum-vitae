import type { ReactNode } from "react";

import { BadgeList } from "@/components/web/badge-list";
import type { TExperience } from "@/schemas/experience";

type Task = TExperience["tasks"][number];

/** A task's details as a definition list: mono labels beside their content. */
export function TaskDetails({ task }: { task: Task }) {
  const rows: { label: string; content: ReactNode }[] = [
    { label: "Objectif", content: task.goal },
    {
      label: "Description",
      content: (
        <span className="whitespace-pre-line">{task.description.trim()}</span>
      ),
    },
    { label: "Responsabilités", content: task.roles.join(", ") },
    // A task still in preparation has no results yet: leave the row out.
    ...(task.results.length > 0
      ? [
          {
            label: "Résultats",
            content: (
              <ul className="list-inside list-disc">
                {task.results.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ),
          },
        ]
      : []),
    {
      label: "Technologies",
      content: (
        <BadgeList items={task.technologies} max={task.technologies.length} />
      ),
    },
  ];
  return (
    <dl className="flex flex-col gap-5 py-2 text-sm">
      {rows.map((r) => (
        <div
          key={r.label}
          className="grid gap-1 md:grid-cols-[9rem_1fr] md:gap-8"
        >
          <dt className="pt-0.5 font-mono text-xs tracking-widest text-muted-foreground uppercase">
            {r.label}
          </dt>
          <dd>{r.content}</dd>
        </div>
      ))}
    </dl>
  );
}
