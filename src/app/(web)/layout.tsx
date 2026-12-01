"use client";

import { cn } from "cn";
import { Briefcase, FolderGit2, GraduationCap } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import { type ReactNode, Suspense, useRef } from "react";

import SkillsSection from "@/app/(web)/_components/skills-section";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { ModeToggle } from "@/components/web/mode-toggle";
import ScrollToTopButton from "@/components/web/scroll-to-top";
import { TabButton } from "@/components/web/tab-button";

import { Hero } from "./_components/hero/hero";
import { ScrollToJourneyButton } from "./_components/scroll-to-journey-button";

export default function Home({ children }: { children: ReactNode }) {
  const scrollToRef = useRef<HTMLDivElement>(null);
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative flex min-h-dvh flex-col">
        <Suspense>
          <AnimatedGridPattern
            numSquares={30}
            maxOpacity={0.1}
            duration={3}
            className={cn(
              "-z-10 skew-y-12 opacity-50",
              "[mask-image:radial-gradient(ellipse_closest-side_at_center,white,transparent)]",
            )}
          />
        </Suspense>
        <header className="flex justify-end p-4">
          <ModeToggle />
        </header>
        <div className="flex grow items-center justify-center">
          <Hero />
        </div>
        <ScrollToJourneyButton
          scrollTo={() => scrollToRef.current?.scrollIntoView()}
        />
      </div>
      <ScrollToTopButton />
      <main
        ref={scrollToRef}
        className="flex w-full grow flex-col gap-10 bg-muted py-6 md:py-12"
      >
        <SkillsSection />
        <section className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="grid grid-cols-3 pb-6"
          >
            <TabButton href="/">
              <Briefcase className="size-4" />
              Expérience
            </TabButton>
            <TabButton href="/education">
              <GraduationCap className="size-4" />
              Formation
            </TabButton>
            <TabButton href="/projects">
              <FolderGit2 className="size-4" />
              Projets
            </TabButton>
          </motion.div>
          {children}
        </section>
      </main>
    </MotionConfig>
  );
}
