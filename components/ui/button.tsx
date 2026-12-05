"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  // Base: no gradient wash, no softly tinted shadow — a crisp cabinet button.
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold " +
    "transition-[transform,box-shadow,background,border] duration-150 " +
    "disabled:opacity-50 disabled:pointer-events-none " +
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[color:var(--neon-cyan)]",
  {
    variants: {
      variant: {
        // Magenta chunky button — slight 2px "press" shadow in cyan so it
        // reads like a physical arcade button, not a web CTA.
        primary:
          "bg-[color:var(--neon-magenta)] text-[#15031a] " +
          "shadow-[0_4px_0_0_rgba(0,229,255,0.55),0_8px_24px_-6px_rgba(255,46,136,0.7)] " +
          "hover:translate-y-[1px] hover:shadow-[0_3px_0_0_rgba(0,229,255,0.55),0_6px_18px_-6px_rgba(255,46,136,0.7)] " +
          "active:translate-y-[3px] active:shadow-[0_1px_0_0_rgba(0,229,255,0.55),0_3px_8px_-4px_rgba(255,46,136,0.7)]",
        outline:
          "border border-[color:var(--border)] text-[color:var(--text)] " +
          "hover:border-[color:var(--neon-cyan)] hover:text-[color:var(--neon-cyan)] bg-transparent",
        ghost:
          "text-[color:var(--text)] hover:bg-white/5",
        link:
          "text-[color:var(--neon-cyan)] underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-8 px-3 text-sm rounded-md",
        md: "h-10 px-4 text-sm rounded-lg",
        lg: "h-12 px-6 text-base rounded-xl",
        xl: "h-14 px-8 text-lg rounded-xl",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";
export { buttonVariants };
