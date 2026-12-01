import { cn } from "cn";
import Link from "next/link";
import type { ReactNode } from "react";

import { buttonVariants } from "../ui/button";

export function LinkButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({
          variant: "link",
          className:
            "h-auto p-0 text-inherit underline decoration-brand-ink underline-offset-4",
        }),
      )}
    >
      {children}
    </Link>
  );
}
