import { describe, expect, test } from "bun:test";

import { resume } from "@/data";

import {
  defineJob,
  defineTask,
  SExperience,
  type TExperience,
} from "./experience";

const [someJob] = resume.experience;
const task = (
  show: TExperience["tasks"][number]["show"],
  bullet = [] as "pdf"[],
) => ({
  ...someJob.tasks[0],
  show,
  skills: [{ text: "bullet", show: bullet }],
});
const job = (show: TExperience["show"], tasks: TExperience["tasks"]) => ({
  ...someJob,
  show,
  tasks,
});

describe("a child appears only where its parent does", () => {
  test("accepts tasks and bullets within their parents' surfaces", () => {
    const valid = job(
      ["web", "pdf"],
      [task(["web", "pdf"], ["pdf"]), task(["web"])],
    );
    expect(SExperience.safeParse(valid).success).toBeTrue();
  });

  test("rejects a task shown where its job is not", () => {
    const result = SExperience.safeParse(job(["web"], [task(["web", "pdf"])]));
    expect(result.error?.issues.map((i) => i.path)).toEqual([
      ["tasks", 0, "show"],
    ]);
  });

  test("rejects a bullet shown where its task is not", () => {
    const result = SExperience.safeParse(
      job(["web", "pdf"], [task(["web"], ["pdf"])]),
    );
    expect(result.error?.issues.map((i) => i.path)).toEqual([
      ["tasks", 0, "skills", 0, "show"],
    ]);
  });
});

// The same rule in the types: `tsc` (bun run check) fails if any of these
// stops being an error.
const { show: _show, tasks: _tasks, ...jobFields } = someJob;
const { show: _taskShow, skills: _skills, ...taskFields } = someJob.tasks[0];

export const typeChecks = [
  defineTask({
    ...taskFields,
    show: ["web"],
    // @ts-expect-error A bullet cannot reach the PDF when its task does not.
    skills: [{ text: "bullet", show: ["pdf"] }],
  }),
  defineJob({
    ...jobFields,
    show: ["web"],
    // @ts-expect-error A task cannot reach the PDF when its job does not.
    tasks: [defineTask({ ...taskFields, show: ["web", "pdf"], skills: [] })],
  }),
  defineJob({
    ...jobFields,
    show: [],
    // @ts-expect-error A hidden job hides its tasks.
    tasks: [defineTask({ ...taskFields, show: ["web"], skills: [] })],
  }),
  defineTask({
    ...taskFields,
    show: ["web", "pdf"],
    // @ts-expect-error Only the PDF renders bullets.
    skills: [{ text: "bullet", show: ["web"] }],
  }),
];
