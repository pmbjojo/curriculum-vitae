# The career record never deletes; surfaces select with `show`

The data in `src/data/` is the complete career record: every job, task, skill
bullet, project, degree, reference, language, hobby, skill group and soft
skill, kept even when no surface shows it any more. Nothing is deleted to
shorten the CV; an entry is hidden instead (`show: []`), so the record stays a
full history of what was done and an old entry can come back with one line.
Rewording or merging is not deleting: when a new entry says everything an old
one did, the old one is replaced, not hidden, since keeping it adds nothing to
the history.

Every entry carries a required `show` listing the surfaces it appears on
(`"web"`, `"pdf"`). This one mechanism replaces the per-type flags it grew out
of (`pdf` on projects and degrees, `showInPdf` on jobs, a `pdfBullets` count
that took bullets from each task in turn), so selecting what the one-page PDF
shows is the same act everywhere and is written next to the entry it
concerns. A set of surfaces was chosen over one boolean per surface or an
enum such as `"both" | "web" | "pdf" | "none"`: it is still a single field,
and a new surface adds a value instead of multiplying combinations. `show` is
required rather than defaulted so every choice is visible in the data.

Two rules keep `show` truthful:

- Each type accepts only the surfaces that render it. Skill bullets,
  references, languages, hobbies and skill groups exist only on the PDF, so
  `"web"` is a type error on them.
- A child appears only where its parent does: a task within its job, a
  bullet within its task. A task's `"pdf"` means its bullets may appear,
  since the PDF shows bullets rather than tasks. `defineJob` and
  `defineTask` enforce this in the types; the zod schema checks it again for
  data built without them.

Hidden is not private. The repository is public, so a hidden entry is still
readable on GitHub; the career record holds only what may be public.
