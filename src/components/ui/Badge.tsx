import React from "react";
import { clsx } from "clsx";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "cyan" | "emerald" | "indigo" | "outline" | "white";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  children,
  variant = "default",
  size = "sm",
  dot = false,
  className,
  ...props
}: BadgeProps) {
  // Borderless monochrome styles
  const variantStyles = {
    default: "bg-neutral-900 text-neutral-300",
    white: "bg-white text-black font-semibold",
    cyan: "bg-neutral-900 text-white",
    emerald: "bg-neutral-900 text-neutral-200",
    indigo: "bg-neutral-900 text-neutral-300",
    outline: "bg-neutral-900/50 text-neutral-400",
  };

  const sizeStyles = {
    sm: "text-xs px-2.5 py-0.5",
    md: "text-xs md:text-sm px-3 py-1",
  };

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 font-medium rounded-full transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      )}
      {children}
    </span>
  );
}
