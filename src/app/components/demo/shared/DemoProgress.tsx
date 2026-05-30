"use client";

import { motion } from "framer-motion";

interface DemoProgressProps {
  steps: string[];
  current: number;
}

export default function DemoProgress({ steps, current }: DemoProgressProps) {
  return (
    <div className="flex items-center gap-1 w-full">
      {steps.map((label, i) => {
        const isDone = i < current;
        const isActive = i === current;

        return (
          <div key={label} className="flex items-center flex-1">
            <div className="flex flex-col items-center gap-1.5 flex-1">
              <motion.div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-medium transition-colors duration-300 ${
                  isDone
                    ? "bg-accent text-surface"
                    : isActive
                    ? "bg-accent text-surface ring-2 ring-accent/20"
                    : "bg-surface-elevated text-muted border border-border"
                }`}
                animate={isActive ? { scale: [1, 1.08, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                {isDone ? (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6L5 9L10 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </motion.div>
              <span
                className={`text-[10px] leading-tight text-center ${
                  isActive ? "text-accent font-medium" : "text-muted"
                }`}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className="h-px flex-1 bg-border relative mb-4">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: isDone ? "100%" : "0%" }}
                  transition={{ duration: 0.4 }}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
