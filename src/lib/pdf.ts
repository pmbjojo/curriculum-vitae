import type { TTask } from "@/schemas/experience";

import { shownOn } from "./surface";

// The CV must fit on one A4 page, so each entry says whether it is on the PDF
// (`show`). The PDF lists a job's selected bullets grouped by task, in the
// order the data gives them.
export function pdfBullets({
  tasks,
}: {
  tasks: Pick<TTask, "show" | "skills">[];
}) {
  return shownOn(tasks, "pdf").flatMap((task) =>
    shownOn(task.skills, "pdf").map((bullet) => bullet.text),
  );
}
