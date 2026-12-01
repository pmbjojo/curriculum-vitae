import type { LucideProps } from "lucide-react";
import { motion } from "motion/react";
import type {
  ForwardRefExoticComponent,
  ReactNode,
  RefAttributes,
} from "react";

export function HighlightCard({
  title,
  children,
  Icon,
}: {
  title: string;
  children: ReactNode;
  Icon: ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
  >;
}) {
  return (
    <motion.div
      className="flex items-center gap-3 border bg-card p-4 transition-colors hover:border-foreground/40"
      transition={{ delay: 0.2 }}
    >
      <Icon className="size-6" />
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="text-sm text-muted-foreground">{children}</div>
      </div>
    </motion.div>
  );
}
