import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider",
  {
    variants: {
      variant: {
        hot: "bg-[color:var(--arcade-amber)] text-[#2a1800] hot-pulse",
        new: "bg-[color:var(--neon-cyan)] text-[#001a1f]",
        live: "bg-[color:var(--neon-magenta)] text-white",
        soft: "bg-white/10 text-[color:var(--text)]",
      },
    },
    defaultVariants: { variant: "soft" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
