import React from "react";
import { clsx } from "clsx";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
}

export function Card({
  children,
  hoverEffect = true,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={clsx(
        "bg-[#0d0d0d] rounded-xl p-6 relative overflow-hidden transition-all duration-200",
        hoverEffect && "hover:bg-[#141414] hover:-translate-y-0.5",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
