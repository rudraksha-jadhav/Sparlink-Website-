"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FaqModal } from "@/components/modals/FaqModal";

interface NavbarProps {
  onJoinClick?: () => void;
}

export function Navbar({ onJoinClick }: NavbarProps) {
  const handleScrollToWaitlist = () => {
    if (onJoinClick) {
      onJoinClick();
      return;
    }
    const waitlistElement = document.getElementById("waitlist-form-input");
    if (waitlistElement) {
      waitlistElement.focus();
      waitlistElement.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
      className="fixed top-0 left-0 w-full px-safe-margin py-6 md:py-8 flex items-center justify-between z-40 bg-transparent select-none"
      aria-label="Main Navigation"
    >
      {/* Brand Logo Left */}
      <span className="font-display text-2xl md:text-4xl tracking-widest text-foreground font-bold uppercase select-none">
        SPARLINK
      </span>

      {/* Right Navigation Actions */}
      <div className="flex items-center gap-6 md:gap-8">
        <FaqModal />

        <button
          onClick={handleScrollToWaitlist}
          className="group font-mono text-[11px] md:text-xs text-foreground/80 hover:text-foreground transition-colors uppercase tracking-[0.2em] flex items-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-foreground"
          aria-label="Scroll to waitlist form"
        >
          <span className="hidden sm:inline">JOIN WAITLIST</span>
          <span className="sm:hidden">JOIN</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </button>
      </div>
    </motion.nav>
  );
}
