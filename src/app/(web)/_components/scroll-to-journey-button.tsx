import { ChevronRight } from "lucide-react";
import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

export function ScrollToJourneyButton({ scrollTo }: { scrollTo: () => void }) {
  return (
    <motion.div
      className="m-10 flex justify-center"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
    >
      <Button
        variant="ghost"
        size="lg"
        className="group rounded-full"
        onClick={scrollTo}
      >
        <span className="mr-2">Mon Parcours</span>
        <ChevronRight className="h-4 w-4 transition-transform group-hover:rotate-90" />
      </Button>
    </motion.div>
  );
}
