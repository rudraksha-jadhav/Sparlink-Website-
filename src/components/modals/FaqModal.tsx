"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, HelpCircle, ShieldCheck, Users, Zap } from "lucide-react";

export function FaqModal() {
  const [isOpen, setIsOpen] = useState(false);

  const faqs = [
    {
      icon: Users,
      num: "01",
      question: "HOW DOES SPARLINK FIND COMPATIBLE PARTNERS?",
      answer:
        "SparLink matches combat athletes based on weight class, discipline (Boxing, MMA, BJJ, Muay Thai), experience level, and preferred sparring intensity.",
    },
    {
      icon: ShieldCheck,
      num: "02",
      question: "IS ATHLETE VERIFICATION REQUIRED?",
      answer:
        "Yes. Every fighter profile goes through identity & gym affiliation verification to ensure safe, trustworthy, and respectful rounds.",
    },
    {
      icon: Zap,
      num: "03",
      question: "IS SPARLINK FREE FOR ATHLETES ON WAITLIST?",
      answer:
        "Early waitlist members receive free founding member access when SparLink launches in their city.",
    },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="group font-mono text-[10px] md:text-[11px] text-foreground/60 hover:text-foreground transition-colors uppercase tracking-[0.2em] flex items-center gap-1.5 cursor-pointer"
        aria-label="Open FAQ modal"
      >
        <HelpCircle className="w-3.5 h-3.5 text-foreground/50 group-hover:text-foreground transition-colors" />
        <span className="hidden sm:inline">HOW IT WORKS</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 select-none">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-[#080909]/80 backdrop-blur-xl"
            />

            {/* Modal Capsule */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-2xl glass-capsule rounded-3xl p-6 md:p-8 border border-foreground/20 shadow-2xl z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-foreground/10 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <span className="font-display text-2xl text-foreground font-bold tracking-widest uppercase">
                    SPARLINK NETWORK
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-foreground/10 text-foreground/70 uppercase tracking-widest">
                    SYSTEM FAQ
                  </span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-foreground/10 hover:bg-foreground/20 text-foreground flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* FAQ List */}
              <div className="flex flex-col gap-6">
                {faqs.map((faq) => {
                  const IconComponent = faq.icon;
                  return (
                    <div
                      key={faq.num}
                      className="flex flex-col gap-2 p-4 rounded-2xl bg-white/[0.02] border border-foreground/10"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <IconComponent className="w-4 h-4 text-accent" />
                          <h2 className="font-mono text-xs font-bold tracking-[0.15em] text-foreground uppercase">
                            {faq.question}
                          </h2>
                        </div>
                        <span className="font-mono text-[10px] text-foreground/40 font-bold">
                          {faq.num}
                        </span>
                      </div>
                      <p className="font-sans text-xs text-foreground/70 leading-relaxed pl-6">
                        {faq.answer}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Footer CTA */}
              <div className="mt-8 pt-4 border-t border-foreground/10 flex items-center justify-between">
                <span className="font-mono text-[10px] text-foreground/40 tracking-widest uppercase">
                  FIND · TRAIN · TRUST
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="font-mono text-xs text-[#080909] bg-foreground font-semibold px-6 py-2.5 rounded-full uppercase tracking-widest hover:bg-foreground/90 transition-colors cursor-pointer"
                >
                  GOT IT →
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
