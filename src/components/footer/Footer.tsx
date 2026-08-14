"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, delay: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed bottom-0 left-0 w-full flex justify-between items-center px-safe-margin py-4 md:py-6 z-40 border-t border-foreground/10 bg-background/40 backdrop-blur-md select-none"
    >
      <span className="font-mono text-[10px] md:text-[11px] tracking-[0.2em] text-foreground/70 uppercase">
        © {currentYear} SPARLINK. ALL RIGHTS RESERVED.
      </span>

      <div className="hidden md:flex items-center gap-6 lg:gap-8">
        <span className="font-mono text-[11px] tracking-[0.2em] text-foreground/40 uppercase">
          {siteConfig.metadata.category}
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-foreground/40 uppercase">
          {siteConfig.metadata.counter}
        </span>
        <span className="font-mono text-[11px] tracking-[0.2em] text-foreground/40 uppercase">
          {siteConfig.metadata.principles}
        </span>
      </div>
    </motion.footer>
  );
}
