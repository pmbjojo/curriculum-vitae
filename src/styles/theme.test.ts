import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Guards WCAG AA contrast for the theme tokens in both modes, so a later hue
// tweak cannot silently break readability.

const css = readFileSync(join(import.meta.dir, "theme.css"), "utf8").replaceAll(
  /\/\*[\s\S]*?\*\//g,
  "",
);

function declarations(selector: string): Record<string, string> {
  const tokens: Record<string, string> = {};
  const blocks = css.matchAll(/^(\S[^{]*)\{([^}]*)\}/gm);
  for (const [, head, body] of blocks) {
    if (head.trim() !== selector) continue;
    for (const [, name, value] of body.matchAll(/--([\w-]+):\s*([^;]+);/g)) {
      tokens[name] = value.trim();
    }
  }
  return tokens;
}

const root = declarations(":root");
const modes = {
  light: root,
  dark: { ...root, ...declarations(".dark") },
};

function resolve(tokens: Record<string, string>, name: string): string {
  const value = tokens[name];
  if (value === undefined) throw new Error(`Unknown token --${name}`);
  const reference = /^var\(--([\w-]+)\)$/.exec(value);
  return reference ? resolve(tokens, reference[1]) : value;
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** WCAG relative luminance of an opaque `oklch(L C H)` color. */
function luminance(color: string): number {
  const match = /^oklch\(([\d.]+) ([\d.]+) ([\d.]+)\)$/.exec(color);
  if (!match) throw new Error(`Expected an opaque oklch() color, got ${color}`);
  const [lightness, chroma, hue] = match.slice(1).map(Number);
  const a = chroma * Math.cos((hue * Math.PI) / 180);
  const b = chroma * Math.sin((hue * Math.PI) / 180);
  const l = (lightness + 0.396_337_777_4 * a + 0.215_803_757_3 * b) ** 3;
  const m = (lightness - 0.105_561_345_8 * a - 0.063_854_172_8 * b) ** 3;
  const s = (lightness - 0.089_484_177_5 * a - 1.291_485_548 * b) ** 3;
  const red = clamp(
    4.076_741_662_1 * l - 3.307_711_591_3 * m + 0.230_969_929_2 * s,
  );
  const green = clamp(
    -1.268_438_004_6 * l + 2.609_757_401_1 * m - 0.341_319_396_5 * s,
  );
  const blue = clamp(
    -0.004_196_086_3 * l - 0.703_418_614_7 * m + 1.707_614_701 * s,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrast(x: string, y: string): number {
  const [high, low] = [luminance(x), luminance(y)].toSorted((p, q) => q - p);
  return (high + 0.05) / (low + 0.05);
}

const TEXT = 4.5;
const NON_TEXT = 3;

const pairs: [foreground: string, background: string, minimum: number][] = [
  ["foreground", "background", TEXT],
  ["card-foreground", "card", TEXT],
  ["popover-foreground", "popover", TEXT],
  ["primary-foreground", "primary", TEXT],
  ["secondary-foreground", "secondary", TEXT],
  ["accent-foreground", "accent", TEXT],
  ["muted-foreground", "background", TEXT],
  ["muted-foreground", "muted", TEXT],
  ["muted-foreground", "card", TEXT],
  ["brand-ink", "background", TEXT],
  ["primary", "background", NON_TEXT],
  ["ring", "background", NON_TEXT],
  ["ring", "card", NON_TEXT],
];

describe("theme contrast", () => {
  for (const [mode, tokens] of Object.entries(modes)) {
    test.each(pairs)(`${mode}: --%s on --%s meets %d:1`, (fg, bg, minimum) => {
      const ratio = contrast(resolve(tokens, fg), resolve(tokens, bg));
      expect(ratio).toBeGreaterThanOrEqual(minimum);
    });
  }
});
