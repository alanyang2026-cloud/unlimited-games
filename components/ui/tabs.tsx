"use client";

import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cn } from "@/lib/utils";

export const Tabs = TabsPrimitive.Root;

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.List
    ref={ref}
    className={cn(
      "inline-flex items-center gap-1 overflow-x-auto scrollbar-hide",
      className
    )}
    {...props}
  />
));
TabsList.displayName = TabsPrimitive.List.displayName;

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => (
  <TabsPrimitive.Trigger
    ref={ref}
    // Deliberately no filled background pill on active — just a magenta
    // underline with a tiny leading glyph slot. Keeps the chrome quiet.
    className={cn(
      "relative shrink-0 px-3 h-10 text-sm font-semibold whitespace-nowrap",
      "text-[color:var(--text-muted)] hover:text-[color:var(--text)]",
      "data-[state=active]:text-[color:var(--text)]",
      "data-[state=active]:after:content-[''] data-[state=active]:after:absolute",
      "data-[state=active]:after:left-3 data-[state=active]:after:right-3",
      "data-[state=active]:after:-bottom-[1px] data-[state=active]:after:h-[2px]",
      "data-[state=active]:after:bg-[color:var(--neon-magenta)]",
      "data-[state=active]:after:shadow-[0_0_10px_rgba(255,46,136,0.8)]",
      "focus-visible:outline-none",
      className
    )}
    {...props}
  />
));
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

export const TabsContent = TabsPrimitive.Content;
