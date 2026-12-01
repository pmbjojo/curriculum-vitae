import { z } from "zod";

/** The places that show a selection of the career record. See ADR 0001. */
export const SURFACES = ["web", "pdf"] as const;
export type Surface = (typeof SURFACES)[number];

/**
 * An entry's `show`: the surfaces it appears on, among those that can render
 * its type. `[]` keeps it in the career record, hidden.
 */
export function showOn<const S extends readonly [Surface, ...Surface[]]>(
  ...surfaces: S
) {
  return z
    .array(z.enum(surfaces))
    .refine((show) => new Set(show).size === show.length, {
      message: "lists a surface twice",
    });
}

/** Whether every surface of `child` is one its parent appears on. */
export function within(child: readonly Surface[], parent: readonly Surface[]) {
  return child.every((surface) => parent.includes(surface));
}
