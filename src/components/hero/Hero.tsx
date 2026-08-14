"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { WaitlistForm } from "@/components/waitlist/WaitlistForm";
import { HeroBackground } from "@/components/hero/HeroBackground";
import { HeroMetadata } from "@/components/hero/HeroMetadata";

export function Hero() {
  const easeCurve = [0.16, 1, 0.3, 1] as const;

  const line1Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 0.8,
      transition: {
        duration: 1.2,
        ease: easeCurve,
      },
    },
  };

  const line2Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 1.2,
        delay: 0.15,
        ease: easeCurve,
      },
    },
  };

  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.1,
        delay: 0.4,
        ease: easeCurve,
      },
    },
  };

  return (
    <section className="relative min-h-svh w-full overflow-hidden flex flex-col justify-center">
      {/* Background with giant text and fighter photo */}
      <HeroBackground />

      {/* Editorial Athlete Metadata on right side */}
      <HeroMetadata />

      {/* Main Content Canvas */}
      <main className="relative z-20 w-full max-w-[1440px] mx-auto px-safe-margin pt-24 pb-20 md:py-0 flex flex-col justify-center min-h-svh">
        <div className="w-full max-w-3xl flex flex-col gap-6 md:gap-8">
          {/* Headline with Staggered Mask Line Reveal */}
          <h1 className="font-display text-[52px] sm:text-[76px] md:text-[100px] lg:text-[120px] leading-[0.9] tracking-tight uppercase text-foreground select-none flex flex-col">
            <div className="overflow-hidden py-1">
              <motion.span
                variants={line1Variants}
                initial="hidden"
                animate="visible"
                className="block text-foreground/80"
              >
                {siteConfig.hero.headlineLine1}
              </motion.span>
            </div>
            <div className="overflow-hidden py-1">
              <motion.span
                variants={line2Variants}
                initial="hidden"
                animate="visible"
                className="block text-foreground drop-shadow-sm"
              >
                {siteConfig.hero.headlineLine2}
              </motion.span>
            </div>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            className="font-sans text-base sm:text-lg md:text-xl text-foreground/60 max-w-xl leading-relaxed"
          >
            {siteConfig.hero.supportingText}
          </motion.p>

          {/* Waitlist Form Capsule */}
          <motion.div
            variants={fadeInVariants}
            initial="hidden"
            animate="visible"
            className="mt-2 md:mt-4"
          >
            <WaitlistForm />
          </motion.div>
        </div>
      </main>
    </section>
  );
}
