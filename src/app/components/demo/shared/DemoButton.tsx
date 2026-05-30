"use client";

import { ReactNode } from "react";

interface DemoButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  disabled?: boolean;
  className?: string;
  icon?: ReactNode;
}

export default function DemoButton({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled,
  className = "",
  icon,
}: DemoButtonProps) {
  const base = "inline-flex items-center gap-1.5 rounded-md transition-colors duration-200 font-medium";

  const variants = {
    primary: "text-surface bg-foreground hover:bg-foreground/90 disabled:bg-foreground/50",
    secondary: "text-foreground bg-surface-elevated hover:bg-surface-elevated/80 border border-border",
    ghost: "text-muted hover:text-foreground bg-transparent hover:bg-surface-elevated",
  };

  const sizes = {
    sm: "text-[11px] px-3 py-1.5",
    md: "text-[13px] px-5 py-2",
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${sizes[size]} ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"} ${className}`}
    >
      {icon}
      {children}
    </button>
  );
}
