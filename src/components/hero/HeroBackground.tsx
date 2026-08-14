"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

export function HeroBackground() {
  const shouldReduceMotion = useReducedMotion();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (shouldReduceMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Subtle parallax movement calculation (max +-15px)
      const x = (e.clientX / window.innerWidth - 0.5) * 15;
      const y = (e.clientY / window.innerHeight - 0.5) * 15;
      setMousePosition({ x, y });
    };

    // Only add listener on non-touch screens
    const isTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (!isTouchDevice) {
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [shouldReduceMotion]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#080909]">
      {/* Giant Low-Opacity Background Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden mix-blend-overlay z-0 select-none">
        <motion.span
          style={
            !shouldReduceMotion
              ? {
                  transform: `translate3d(${mousePosition.x * 0.5}px, ${
                    mousePosition.y * 0.5
                  }px, 0)`,
                }
              : {}
          }
          transition={{ type: "spring", stiffness: 100, damping: 30 }}
          className="font-display text-[45vw] md:text-[38vw] text-foreground/[0.04] font-bold tracking-tighter leading-none select-none"
        >
          01
        </motion.span>
      </div>

      {/* Crystal Clear Combat Athlete Photography with Gradient Masking */}
      <motion.div
        initial={{ opacity: 0, scale: 1 }}
        animate={{ opacity: 1, scale: shouldReduceMotion ? 1 : 1.03 }}
        transition={{
          opacity: { duration: 1.2, ease: "easeOut" },
          scale: {
            duration: 20,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          },
        }}
        className="absolute right-0 top-0 w-full md:w-3/5 lg:w-2/3 h-full z-0"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 25%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 25%, black 100%)",
        }}
      >
        <div className="relative w-full h-full">
          <Image
            src="/images/hero-fighter.png"
            alt="Cinematic high-contrast monochrome photography of a combat athlete training"
            fill
            priority
            quality={100}
            unoptimized
            sizes="(max-width: 768px) 100vw, 66vw"
            className="object-cover object-center md:object-right"
          />
        </div>
      </motion.div>

      {/* Gradient Blending Overlays for crisp readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080909] via-[#080909]/80 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080909] via-transparent to-[#080909]/40 z-10 pointer-events-none" />
    </div>
  );
}
