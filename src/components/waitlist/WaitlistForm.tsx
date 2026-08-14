"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, AlertCircle, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ShareModal } from "./ShareModal";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successHeadline, setSuccessHeadline] = useState(siteConfig.hero.successHeadline);
  const [successMsg, setSuccessMsg] = useState(siteConfig.hero.successMessage);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || status === "loading") return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus("error");
        setErrorMessage(data.error || siteConfig.hero.errorMessage);
        return;
      }

      if (data.isDuplicate) {
        setSuccessHeadline("ALREADY ON THE WAITLIST.");
        setSuccessMsg(data.message || "You've already joined! We'll notify you when SparLink opens.");
      } else {
        setSuccessHeadline(siteConfig.hero.successHeadline);
        setSuccessMsg(siteConfig.hero.successMessage);
      }

      setStatus("success");
    } catch (err) {
      console.error("Waitlist submission error:", err);
      setStatus("error");
      setErrorMessage(siteConfig.hero.errorMessage);
    }
  };

  return (
    <div className="w-full max-w-xl relative" id="waitlist-container">
      <AnimatePresence mode="wait">
        {status !== "success" ? (
          <motion.form
            key="form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            onSubmit={handleSubmit}
            className="glass-capsule rounded-3xl sm:rounded-full p-2.5 sm:p-2 flex flex-col sm:flex-row items-center gap-2.5 sm:gap-4 transition-all duration-300 w-full focus-within:border-foreground/40 focus-within:ring-1 focus-within:ring-foreground/30 shadow-2xl"
          >
            <label htmlFor="waitlist-form-input" className="sr-only">
              Email Address
            </label>
            <input
              id="waitlist-form-input"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder={siteConfig.hero.inputPlaceholder.toUpperCase()}
              disabled={status === "loading"}
              className="bg-transparent border-none outline-none focus:outline-none focus:ring-0 text-foreground font-mono text-xs tracking-[0.15em] placeholder:text-foreground/40 flex-1 px-4 sm:px-6 py-2.5 sm:py-0 uppercase w-full min-w-0 text-center sm:text-left"
              aria-required="true"
              aria-invalid={status === "error"}
              aria-describedby={status === "error" ? "waitlist-error-desc" : undefined}
            />

            <button
              type="submit"
              disabled={status === "loading"}
              className="group bg-foreground text-[#080909] font-mono text-xs font-semibold px-6 sm:px-8 py-3.5 sm:py-4 rounded-full uppercase tracking-[0.15em] hover:bg-foreground/90 transition-all duration-200 w-full sm:w-auto shrink-0 flex items-center justify-center gap-2 active:scale-95 disabled:opacity-75 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground cursor-pointer"
            >
              {status === "loading" ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{siteConfig.hero.buttonLoadingText}</span>
                </>
              ) : (
                <>
                  <span>{siteConfig.hero.buttonText.replace(" →", "")}</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as const }}
            className="glass-capsule rounded-3xl px-6 md:px-8 py-5 md:py-6 flex flex-col gap-4 w-full shadow-2xl border-accent/40 bg-accent/5"
            role="status"
            aria-live="polite"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-foreground text-[#080909] flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4 stroke-[3]" />
                </div>
                <div className="flex flex-col">
                  <span className="font-mono text-xs md:text-sm font-bold tracking-[0.2em] text-foreground uppercase">
                    {successHeadline}
                  </span>
                  <span className="font-sans text-xs text-foreground/70">
                    {successMsg}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setStatus("idle");
                  setEmail("");
                }}
                className="font-mono text-[10px] uppercase tracking-widest text-foreground/50 hover:text-foreground underline transition-colors shrink-0 cursor-pointer"
              >
                Try another
              </button>
            </div>

            {/* Share Referral Component */}
            <ShareModal />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error state message banner */}
      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          id="waitlist-error-desc"
          className="mt-3 px-4 flex items-center gap-2 text-rose-400 font-mono text-[11px] tracking-wider uppercase"
          role="alert"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{errorMessage}</span>
        </motion.div>
      )}

      {/* Microcopy below input */}
      {status !== "success" && (
        <p className="mt-3 px-2 sm:px-4 font-mono text-[10px] sm:text-[11px] text-foreground/40 tracking-[0.15em] uppercase text-center sm:text-left">
          {siteConfig.hero.microcopy}
        </p>
      )}
    </div>
  );
}
