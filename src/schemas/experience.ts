import { z } from "zod";

import { showOn, type Surface, within } from "./surface";
import { SAddress, SDates } from "./utils";

/** A skill line under a task. Only the PDF renders these. */
export const SBullet = z.object({
  text: z.string(),
  show: showOn("pdf"),
});
export type TBullet = z.infer<typeof SBullet>;

export const STask = z.object({
  title: z.string(),
  goal: z.string(),
  technologies: z.array(z.string()),
  roles: z.array(z.string()),
  results: z.array(z.string()),
  skills: z.array(SBullet),
  description: z.string(),
  // On the PDF a task never shows itself, only its bullets: "pdf" lets them.
  show: showOn("web", "pdf"),
});
export type TTask = z.infer<typeof STask>;

export const SExperience = z
  .object({
    title: z.string(),
    department: z.string(),
    contract: z.literal([
      "Stage",
      "CDI",
      "Apprentissage",
      "Stage international",
      "Prestation",
    ]),
    address: SAddress,
    dates: SDates,
    description: z.string(),
    tasks: z.array(STask),
    technologies: z.array(z.string()),
    methodologies: z.array(z.string()),
    website: z.url(),
    icon: z.string(),
    show: showOn("web", "pdf"),
  })
  // A child appears only where its parent does. defineJob and defineTask
  // enforce this in the types; this catches data built without them.
  .superRefine((job, ctx) => {
    job.tasks.forEach((task, t) => {
      if (!within(task.show, job.show))
        ctx.addIssue({
          code: "custom",
          path: ["tasks", t, "show"],
          message: "shows the task where its job is not shown",
        });
      task.skills.forEach((bullet, b) => {
        if (!within(bullet.show, task.show))
          ctx.addIssue({
            code: "custom",
            path: ["tasks", t, "skills", b, "show"],
            message: "shows the bullet where its task is not shown",
          });
      });
    });
  });
export type TExperience = z.infer<typeof SExperience>;

type Bullet<On extends Surface> = Omit<TBullet, "show"> & {
  show: Extract<On, TBullet["show"][number]>[];
};

/** A task whose bullets only use surfaces in `On`. */
export type TaskOn<On extends Surface> = Omit<TTask, "show" | "skills"> & {
  show: On[];
  skills: Bullet<On>[];
};

/** Types a task so its bullets can only appear where the task does. */
export function defineTask<const S extends TTask["show"]>(
  task: Omit<TTask, "show" | "skills"> & {
    show: S;
    skills: Bullet<S[number]>[];
  },
): TaskOn<S[number]> {
  return task;
}

/** Types a job so its tasks (from defineTask) only appear where it does. */
export function defineJob<const S extends TExperience["show"]>(
  job: Omit<TExperience, "show" | "tasks"> & {
    show: S;
    tasks: TaskOn<S[number]>[];
  },
): TExperience {
  return job;
}
