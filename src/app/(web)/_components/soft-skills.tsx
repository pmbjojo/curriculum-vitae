import { resume } from "@/data";
import { shownOn } from "@/lib/surface";

const pad = (n: number, width: number) => String(n).padStart(width, "0");

/**
 * The soft skills as an engineering ruler: an axis with one tick per skill,
 * horizontal from `lg` and vertical below it. Hovering a skill turns its tick
 * and index orange.
 */
export function SoftSkills() {
  const softSkills = shownOn(resume.softSkills, "web");
  const step = 100 / softSkills.length;
  return (
    <div>
      <div className="hidden h-2 ruler-graduations lg:block" />
      <ol className="grid border-l-2 border-foreground lg:grid-cols-4 lg:border-t-2 lg:border-l-0">
        {softSkills.map((s, i) => (
          <li
            key={s.name}
            className="group relative py-6 pl-6 lg:pt-8 lg:pr-8 lg:pl-0"
          >
            <span
              aria-hidden
              className="absolute top-8 -left-0.5 h-0.5 w-4 bg-foreground transition-colors group-hover:bg-primary lg:-top-0.5 lg:left-0 lg:h-5 lg:w-0.5"
            />
            <div className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-brand-ink">
              {pad(i + 1, 2)} ⟶ {pad(i * step, 3)}
            </div>
            <h3 className="mt-2 text-xl font-semibold">{s.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {s.description}
            </p>
            <p className="mt-4 border-t pt-3 text-sm">
              <span className="mr-2 font-mono text-xs text-muted-foreground">
                EX.
              </span>
              {s.example}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
