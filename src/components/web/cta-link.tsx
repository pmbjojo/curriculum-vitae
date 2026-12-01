import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import type { ComponentProps } from "react";

/**
 * Large call-to-action links (the hero, the PDF page toolbar): an ink button
 * with an orange edge that widens on hover, and an outline style for
 * secondary actions.
 */
const ctaLinkVariants = cva(
  "group inline-flex h-12 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  {
    variants: {
      variant: {
        primary:
          "gap-3 border-l-4 border-primary bg-foreground px-6 text-base font-semibold text-background transition-all duration-200 hover:border-l-12",
        outline:
          "gap-2 border border-foreground px-5 text-sm font-medium transition-colors hover:bg-muted",
      },
      size: {
        default: "",
        icon: "w-12 px-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export function CtaLink({
  className,
  variant,
  size,
  children,
  ...props
}: ComponentProps<"a"> & VariantProps<typeof ctaLinkVariants>) {
  return (
    <a className={cn(ctaLinkVariants({ variant, size }), className)} {...props}>
      {children}
    </a>
  );
}

/** The same call to action for an in-page action rather than a link. */
export function CtaButton({
  className,
  variant,
  size,
  children,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof ctaLinkVariants>) {
  return (
    <button
      type="button"
      className={cn(
        ctaLinkVariants({ variant, size }),
        "cursor-pointer",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
