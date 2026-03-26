"use client";

import { cn } from "@/lib/utils";

interface SectionLabelProps {
  children: React.ReactNode;
  variant?: "dark" | "light";
  className?: string;
}

export function SectionLabel({
  children,
  variant = "dark",
  className,
}: SectionLabelProps) {
  return (
    <span
      className={cn(
        "inline-block text-[11px] font-semibold uppercase tracking-[0.2em] mb-4",
        variant === "dark" ? "text-gold" : "text-navy",
        className
      )}
    >
      {children}
    </span>
  );
}
