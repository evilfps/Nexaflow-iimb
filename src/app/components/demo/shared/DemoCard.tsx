"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface DemoCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  title?: string;
  action?: ReactNode;
}

export default function DemoCard({ children, className = "", delay = 0, title, action }: DemoCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`rounded-lg border border-border bg-surface overflow-hidden ${className}`}
    >
      {(title || action) && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          {title && (
            <span className="text-[11px] uppercase tracking-[0.12em] text-muted font-mono">
              {title}
            </span>
          )}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-4">{children}</div>
    </motion.div>
  );
}
