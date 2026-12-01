import { cn } from "cn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

export function TabButton({
  children,
  className,
  href,
  ...props
}: ComponentProps<typeof Link> & {
  href: string;
}) {
  const path = usePathname();
  const isActive = path === href;
  return (
    <Link
      role="tab"
      href={href}
      className={cn(
        "inline-flex flex-1 items-center justify-center gap-1.5 border-b-2 px-2 py-3 text-sm font-medium whitespace-nowrap transition-colors focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50",
        isActive
          ? "border-primary text-foreground"
          : "border-transparent text-muted-foreground hover:text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
