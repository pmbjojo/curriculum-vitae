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
          className: "text-inherit p-0 h-auto",
        }),
      )}
    >
      {children}
    </Link>
  );
}
