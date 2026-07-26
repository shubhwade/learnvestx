import { cn } from "@/lib/utils";
import React from "react";

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export function Select({ className, children, ...props }: SelectProps) {
  return (
    <select
      className={cn(
        "h-11 w-full rounded-lg border border-border/40 bg-background px-3 text-sm text-foreground focus:border-border focus:outline-none focus:ring-2 focus:ring-ring/50",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}
