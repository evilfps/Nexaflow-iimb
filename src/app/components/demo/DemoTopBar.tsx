"use client";

import { X } from "lucide-react";
import { StageId } from "./DemoSidebar";

const stageTitles: Record<StageId, string> = {
  onboarding: "Business Onboarding",
  assessment: "Supply Chain Assessment",
  risk: "Risk Intelligence & Monitoring",
  suppliers: "Supplier Diversification",
  markets: "New Market Discovery",
  inventory: "Inventory Optimization",
  decision: "Decision Dashboard",
  continuous: "Continuous Improvement",
};

interface DemoTopBarProps {
  activeStage: StageId;
  onClose: () => void;
}

export default function DemoTopBar({ activeStage, onClose }: DemoTopBarProps) {
  return (
    <header className="h-14 flex items-center justify-between px-5 border-b border-border bg-surface flex-shrink-0 z-10">
      <div className="flex items-center gap-3">
        <span className="text-[14px] font-semibold tracking-tight">NexaFlow</span>
      </div>

      <div className="hidden md:block text-[13px] font-medium text-foreground">
        {stageTitles[activeStage]}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.1em] font-mono text-accent bg-accent-light px-2.5 py-1 rounded-full">
          Live Demo
        </span>
        <button
          onClick={onClose}
          className="p-1.5 rounded-md text-muted hover:text-foreground hover:bg-surface-elevated transition-colors cursor-pointer"
          aria-label="Close demo"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
