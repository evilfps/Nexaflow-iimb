"use client";

import {
  Building2,
  Activity,
  Bell,
  Globe,
  MapPin,
  Package,
  LayoutDashboard,
  TrendingUp,
} from "lucide-react";

export type StageId =
  | "onboarding"
  | "assessment"
  | "risk"
  | "suppliers"
  | "markets"
  | "inventory"
  | "decision"
  | "continuous";

const stages: { id: StageId; label: string; icon: React.ElementType }[] = [
  { id: "onboarding", label: "Onboarding", icon: Building2 },
  { id: "assessment", label: "Assessment", icon: Activity },
  { id: "risk", label: "Risk Intel", icon: Bell },
  { id: "suppliers", label: "Suppliers", icon: Globe },
  { id: "markets", label: "Markets", icon: MapPin },
  { id: "inventory", label: "Inventory", icon: Package },
  { id: "decision", label: "Decision", icon: LayoutDashboard },
  { id: "continuous", label: "Continuous", icon: TrendingUp },
];

interface DemoSidebarProps {
  active: StageId;
  onChange: (id: StageId) => void;
}

export default function DemoSidebar({ active, onChange }: DemoSidebarProps) {
  return (
    <aside className="w-56 flex-shrink-0 border-r border-border bg-surface flex flex-col h-full">
      <div className="px-4 py-4 border-b border-border">
        <span className="text-[10px] uppercase tracking-[0.15em] text-muted font-mono">Workflow</span>
      </div>
      <nav className="flex-1 overflow-y-auto py-2">
        {stages.map((stage) => {
          const isActive = active === stage.id;
          const Icon = stage.icon;
          return (
            <button
              key={stage.id}
              onClick={() => onChange(stage.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all duration-150 cursor-pointer relative ${
                isActive
                  ? "bg-accent-light text-accent font-medium"
                  : "text-muted hover:text-foreground hover:bg-surface-elevated"
              }`}
            >
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[2px] h-5 bg-accent rounded-r" />
              )}
              <Icon className="w-[18px] h-[18px] flex-shrink-0" />
              <span className="text-[13px]">{stage.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
