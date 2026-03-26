"use client";

import { cn } from "@/lib/utils";

interface HeadingProps {
  children: React.ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  accent?: string;
  accentItalic?: boolean;
}

export function Heading({
  children,
  as: Component = "h2",
  className,
  accent,
  accentItalic = true,
}: HeadingProps) {
  if (accent) {
    return (
      <Component
        className={cn(
          "font-display font-bold leading-tight tracking-tight",
          className
        )}
      >
        {children}{" "}
        <span className={cn("text-gold", accentItalic && "italic")}>
          {accent}
        </span>
      </Component>
    );
  }

  return (
    <Component
      className={cn(
        "font-display font-bold leading-tight tracking-tight",
        className
      )}
    >
      {children}
    </Component>
  );
}

interface TwoToneHeadingProps {
  line1: string;
  line2: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  line2Italic?: boolean;
}

export function TwoToneHeading({
  line1,
  line2,
  as: Component = "h1",
  className,
  line2Italic = true,
}: TwoToneHeadingProps) {
  return (
    <Component
      className={cn(
        "font-display font-bold leading-[1.1] tracking-tight",
        className
      )}
    >
      <span className="text-white">{line1}</span>
      <br />
      <span className={cn("text-gold", line2Italic && "italic")}>{line2}</span>
    </Component>
  );
}
