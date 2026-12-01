import type { Surface } from "@/schemas/surface";

/** The entries that appear on `surface`, in data order. */
export function shownOn<Entry extends { show: readonly Surface[] }>(
  entries: readonly Entry[],
  surface: Entry["show"][number],
): Entry[] {
  return entries.filter((entry) => entry.show.includes(surface));
}
