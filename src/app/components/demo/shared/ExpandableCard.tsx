"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import type { ReactNode, MouseEvent } from "react";

interface ExpandableCardProps {
  expanded: boolean;
  onToggle: () => void;
  header: ReactNode;
  children: ReactNode;
  className?: string;
  expandDuration?: number;
  rotateIcon?: boolean;
  icon?: React.ElementType;
}

export default function ExpandableCard({
  expanded,
  onToggle,
  header,
  children,
  className = "",
  expandDuration = 0.25,
  rotateIcon = true,
  icon: Icon = ChevronRight,
}: ExpandableCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-lg border transition-colors cursor-pointer ${className}`}
      onClick={onToggle}
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex-1 min-w-0">{header}</div>
        {rotateIcon && (
          <motion.div
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
            className="flex-shrink-0 ml-3"
          >
            <Icon className="w-4 h-4 text-muted" />
          </motion.div>
        )}
      </div>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: expandDuration, ease: "easeInOut" }}
            className="overflow-hidden"
            onClick={(e: MouseEvent) => e.stopPropagation()}
          >
            <div className="px-4 pb-4 pt-1 border-t border-border/60">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
