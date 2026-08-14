import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = "", error, ...props }, ref) => {
    return (
      <input
        ref={ref}
        className={`bg-transparent border-none outline-none focus:ring-0 text-foreground font-mono text-xs tracking-[0.15em] placeholder:text-foreground/40 flex-1 px-6 uppercase ${
          error ? "text-rose-400" : ""
        } ${className}`}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";
