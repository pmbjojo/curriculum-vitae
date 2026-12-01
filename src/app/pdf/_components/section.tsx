import type { ReactNode } from "react";

export function Section({
  title,
  children,
  className,
}: {
  title: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="mb-1 border-b border-cv-border text-xl font-bold">
        {title}
      </h2>
      {children}
    </section>
  );
}
