import React from "react";
import { ArrowRight } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "glass";
  showArrow?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "primary", showArrow = false, className = "", children, ...props },
    ref
  ) => {
    let baseStyles =
      "group font-mono text-xs uppercase tracking-[0.15em] transition-all duration-200 rounded-full flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-foreground";

    if (variant === "primary") {
      baseStyles += " bg-foreground text-[#080909] hover:bg-foreground/90 px-6 py-3.5";
    } else if (variant === "secondary") {
      baseStyles += " bg-transparent border border-foreground/20 text-foreground hover:bg-foreground/10 px-5 py-2.5";
    } else if (variant === "glass") {
      baseStyles += " glass-capsule text-foreground hover:border-foreground/40 px-5 py-2.5";
    }

    return (
      <button ref={ref} className={`${baseStyles} ${className}`} {...props}>
        <span>{children}</span>
        {showArrow && (
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
