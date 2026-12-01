import { A4 } from "./a4";
import { Education } from "./sections/education";
import { Experience } from "./sections/experience";
import { Header } from "./sections/header";
import { Hobbies } from "./sections/hobbies";
import { Languages } from "./sections/languages";
import { Projects } from "./sections/projects";
import { References } from "./sections/references";
import { Skills } from "./sections/skills";
import { Summary } from "./sections/summary";

export function CurriculumVitae() {
  const accentColor = "black";
  return (
    <A4>
      <Header color={accentColor} />
      <div className="flex flex-col gap-1.5 px-6 py-3 text-xs">
        <Summary />
        <Experience />
        <Education />
        {/* 3:2 so the two-column skills and the projects end level. */}
        <div className="grid grid-cols-5 gap-3">
          <Skills className="col-span-3" />
          <Projects className="col-span-2" />
        </div>
        <div className="flex gap-3">
          <Languages />
          <References />
          <Hobbies />
        </div>
      </div>
    </A4>
  );
}
