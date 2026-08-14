"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function HeroMetadata() {
  const { athlete } = siteConfig.metadata;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
      className="hidden lg:flex absolute right-safe-margin top-1/3 z-20 flex-col gap-4 items-end mix-blend-exclusion pointer-events-none select-none"
    >
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
          {athlete.sport}
        </span>
        <div className="h-[1px] w-8 bg-foreground/20" />
      </div>

      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
          {athlete.weight}
        </span>
        <div className="h-[1px] w-8 bg-foreground/20" />
      </div>

      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/60">
          {athlete.level}
        </span>
        <div className="h-[1px] w-8 bg-foreground/20" />
      </div>

      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent/80">
          {athlete.status}
        </span>
        <div className="h-[1px] w-8 bg-accent/30" />
      </div>
    </motion.div>
  );
}
