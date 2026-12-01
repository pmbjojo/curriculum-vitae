import { readFile } from "node:fs/promises";
import { join } from "node:path";

/**
 * Theme colors for `next/og` images, which cannot read CSS variables.
 * Hex conversions of the light-mode tokens in `src/styles/theme.css`:
 * keep them in sync when the palette changes.
 */
export const ogColors = {
  signal: "#f2470b",
  background: "#fafafa",
  foreground: "#0d0d0d",
  mutedForeground: "#585858",
  border: "#d7d7d7",
  primaryForeground: "#070707",
};

const fontsDir = join(process.cwd(), "src/assets/fonts");

/** IBM Plex for `next/og`, read from disk so builds need no network. */
export async function ogFonts() {
  const [sans400, sans700, mono500] = await Promise.all(
    [
      "ibm-plex-sans-latin-400-normal.woff",
      "ibm-plex-sans-latin-700-normal.woff",
      "ibm-plex-mono-latin-500-normal.woff",
    ].map((file) => readFile(join(fontsDir, file))),
  );
  return [
    { name: "IBM Plex Sans", data: sans400, weight: 400, style: "normal" },
    { name: "IBM Plex Sans", data: sans700, weight: 700, style: "normal" },
    { name: "IBM Plex Mono", data: mono500, weight: 500, style: "normal" },
  ] as const;
}

/** The cut-out profile photo as a data URL, read from disk. */
export async function ogProfilePhoto() {
  const photo = await readFile(
    join(process.cwd(), "public/profile-cutout.png"),
  );
  return `data:image/png;base64,${photo.toString("base64")}`;
}
