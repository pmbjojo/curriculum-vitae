import type { TExperience } from "@/schemas/experience";

// The CV must fit on one A4 page, so the PDF is curated: some jobs are left
// out and each shows only a few bullets. The website always shows everything.

const DEFAULT_BULLETS_PER_JOB = 3;

export function pdfJobs<Job extends Pick<TExperience, "showInPdf">>(
  jobs: Job[],
) {
  return jobs.filter((job) => job.showInPdf ?? true);
}

// Takes each task's skills in turn, so every task gets a line on the PDF:
// list each task's skills by importance.
export function pickPdfBullets({
  tasks,
  pdfBullets = DEFAULT_BULLETS_PER_JOB,
}: Pick<TExperience, "pdfBullets"> & {
  tasks: Pick<TExperience["tasks"][number], "skills">[];
}) {
  const longest = Math.max(0, ...tasks.map((t) => t.skills.length));
  const interleaved = Array.from({ length: longest }, (_, i) =>
    tasks.flatMap((t) => (i < t.skills.length ? [t.skills[i]] : [])),
  ).flat();
  return interleaved.slice(0, pdfBullets);
}
