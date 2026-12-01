import { cn } from "cn";

export function Anchor({
  id,
  children,
  level,
  className,
}: {
  id: string;
  children: string;
  level: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
}) {
  const Tag = level;
  return (
    <Tag className={cn("group relative", className)} id={id}>
      <a href={`#${id}`} aria-label={`Lien vers : ${children}`}>
        <span>{children}</span>
        <span className="ml-1 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
          #
        </span>
      </a>
    </Tag>
  );
}
