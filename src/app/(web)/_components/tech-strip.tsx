import { cn } from "cn";
import Image from "next/image";
import type { ComponentProps } from "react";

import { type Skill, SkillMeta } from "@/schemas/skill";

/**
 * A continuously scrolling row of technologies. The list is rendered twice so
 * the loop is seamless; with reduced motion only the first copy shows, as a
 * static, wrapping row.
 */
export function TechStrip({ skills }: { skills: Skill[] }) {
  return (
    <div className="group/strip overflow-hidden border-y mask-x-from-90% mask-x-to-100% motion-reduce:mask-none">
      <div className="flex w-max animate-marquee group-hover/strip:paused motion-reduce:w-full motion-reduce:animate-none">
        <TechList
          skills={skills}
          className="motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center"
        />
        <TechList
          skills={skills}
          aria-hidden
          className="motion-reduce:hidden"
        />
      </div>
    </div>
  );
}

function TechList({
  skills,
  className,
  ...props
}: ComponentProps<"ul"> & { skills: Skill[] }) {
  return (
    <ul className={cn("flex", className)} {...props}>
      {skills.map((skill) => (
        <li
          key={skill}
          className="group/item flex items-center gap-3 border-r px-8 py-4"
        >
          <Image
            src={SkillMeta[skill].icon}
            alt=""
            className="size-8 opacity-70 grayscale transition group-hover/item:opacity-100 group-hover/item:grayscale-0"
          />
          <span className="font-mono text-sm">{skill}</span>
        </li>
      ))}
    </ul>
  );
}
