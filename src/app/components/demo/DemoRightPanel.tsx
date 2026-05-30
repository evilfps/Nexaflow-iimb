"use client";

import { motion, AnimatePresence } from "framer-motion";
import { StageId } from "./DemoSidebar";
import DemoCard from "./shared/DemoCard";
import { Lightbulb, CheckCircle2 } from "lucide-react";

interface DemoRightPanelProps {
  activeStage: StageId;
}

const alerts = [
  { level: "critical" as const, title: "Flood risk near Supplier A", detail: "ETA impact +4 days", time: "2m ago" },
  { level: "watch" as const, title: "Geopolitical update", detail: "Taiwan Strait — monitor", time: "1h ago" },
  { level: "normal" as const, title: "Inventory threshold", detail: "SG-04 restock triggered", time: "3h ago" },
];

const tips: Record<StageId, string> = {
  onboarding: "Start by defining your core business objectives. NexaFlow tailors the dashboard to your priorities.",
  assessment: "The AI engine scans your supplier network to find hidden concentration risks and single points of failure.",
  risk: "Real-time monitoring covers geopolitics, climate, financial instability, and trade restrictions.",
  suppliers: "The marketplace includes pre-vetted suppliers across 60+ countries with full benchmark data.",
  markets: "Each market card includes regulatory guidance and local supplier networks to accelerate entry.",
  inventory: "Demand-sensing combines POS, market, and macro signals to set dynamic safety stock levels.",
  decision: "Leadership gets a unified view of risk, diversification, inventory health, and growth opportunities.",
  continuous: "The platform learns from every disruption and supplier performance shift to improve recommendations.",
};

function levelColor(level: string) {
  switch (level) {
    case "critical": return "bg-red-500";
    case "watch": return "bg-amber-500";
    default: return "bg-emerald-500";
  }
}

export default function DemoRightPanel({ activeStage }: DemoRightPanelProps) {
  return (
    <aside className="w-72 flex-shrink-0 border-l border-border bg-surface overflow-y-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="p-4 space-y-4"
        >
          {/* Tip Card */}
          <DemoCard delay={0}>
            <div className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
              <p className="text-[12px] text-muted leading-[1.6]">{tips[activeStage]}</p>
            </div>
          </DemoCard>

          {/* Alerts */}
          <DemoCard delay={0.1} title="Active Alerts">
            <div className="space-y-3">
              {alerts.map((a) => (
                <div key={a.title} className="flex items-start gap-2.5">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${levelColor(a.level)}`} />
                  <div className="min-w-0">
                    <div className="text-[12px] text-foreground leading-tight">{a.title}</div>
                    <div className="text-[11px] text-muted mt-0.5">{a.detail}</div>
                    <div className="text-[10px] text-muted/60 mt-0.5">{a.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>

          {/* Quick Actions */}
          <DemoCard delay={0.2} title="Quick Actions">
            <div className="space-y-2">
              {activeStage === "suppliers" && (
                <button className="w-full text-left text-[12px] text-accent hover:text-accent-hover transition-colors cursor-pointer py-1">
                  + Add new supplier
                </button>
              )}
              {activeStage === "markets" && (
                <button className="w-full text-left text-[12px] text-accent hover:text-accent-hover transition-colors cursor-pointer py-1">
                  + Explore new region
                </button>
              )}
              {activeStage === "inventory" && (
                <button className="w-full text-left text-[12px] text-accent hover:text-accent-hover transition-colors cursor-pointer py-1">
                  + Adjust safety stock
                </button>
              )}
              <button className="w-full text-left text-[12px] text-accent hover:text-accent-hover transition-colors cursor-pointer py-1">
                Export report
              </button>
              <button className="w-full text-left text-[12px] text-accent hover:text-accent-hover transition-colors cursor-pointer py-1">
                Share with team
              </button>
            </div>
          </DemoCard>

          {/* Status */}
          <div className="flex items-center gap-2 px-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
            <span className="text-[11px] text-muted">All systems operational</span>
          </div>
        </motion.div>
      </AnimatePresence>
    </aside>
  );
}
