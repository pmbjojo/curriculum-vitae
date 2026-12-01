import { cn } from "cn";
import type { ComponentProps } from "react";

/** A small mono section label, rendered as `// LABEL`. */
export function Eyebrow({
  children,
  className,
  ...props
}: ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "font-mono text-xs tracking-widest text-muted-foreground uppercase",
        className,
      )}
      {...props}
    >
      {"// "}
      {children}
    </h2>
  );
}
