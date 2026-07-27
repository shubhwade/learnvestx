import { cn } from "@/lib/utils";
import React from "react";

type SkeletonProps = React.HTMLAttributes<HTMLDivElement>;

export function Skeleton({ className, ...props }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-card border border-border/40",
        className
      )}
      {...props}
    />
  );
}
