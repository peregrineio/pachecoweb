"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface GoldButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
}

export function GoldButton({
  children,
  href,
  onClick,
  size = "md",
  className,
  showArrow = false,
  type = "button",
  disabled = false,
}: GoldButtonProps) {
  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const buttonContent = (
    <>
      {children}
      {showArrow && (
        <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      )}
    </>
  );

  const buttonClasses = cn(
    "group inline-flex items-center justify-center font-semibold",
    "bg-gold text-navy rounded-md",
    "hover:bg-gold-light active:bg-gold-dark",
    "transition-all duration-200 cursor-pointer",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    sizeClasses[size],
    className
  );

  if (href) {
    return (
      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
        <Link href={href} className={buttonClasses}>
          {buttonContent}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={buttonClasses}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
    >
      {buttonContent}
    </motion.button>
  );
}
