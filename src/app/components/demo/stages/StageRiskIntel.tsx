"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CloudRain, Globe, TrendingDown, Shield, X, ChevronRight } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoButton from "../shared/DemoButton";
import DemoLineChart from "../shared/DemoLineChart";

const filters = ["All", "Geopolitical", "Climate", "Financial"];

const allAlerts = [
  { id: 1, category: "Climate", level: "critical", icon: CloudRain, title: "Flood risk near Supplier A", detail: "Shenzhen Component Co. manufacturing zone — ETA impact +4 days", time: "2m ago", action: "Reroute via HK port" },
  { id: 2, category: "Geopolitical", level: "watch", icon: Globe, title: "Taiwan Strait tensions", detail: "Monitor shipping lanes — contingency advised", time: "1h ago", action: "Activate backup route" },
  { id: 3, category: "Financial", level: "watch", icon: TrendingDown, title: "Currency volatility — INR", detail: "Rupee dropped 3.2% vs USD — cost impact on Bengaluru orders", time: "3h ago", action: "Hedge exposure" },
  { id: 4, category: "Climate", level: "normal", icon: CloudRain, title: "Port closure — Shanghai", detail: "Typhoon warning lifted — operations resuming", time: "5h ago", action: "Resume standard routing" },
  { id: 5, category: "Geopolitical", level: "watch", icon: Shield, title: "New tariff announcement", detail: "EU-ASEAN trade agreement update affects 12% of shipments", time: "8h ago", action: "Review customs codes" },
  { id: 6, category: "Financial", level: "normal", icon: TrendingDown, title: "Credit rating change", detail: "Supplier BBB+ maintained — no action required", time: "1d ago", action: "Monitor quarterly" },
];

const timeline = [
  { time: "08:00", event: "System scan complete", status: "normal" },
  { time: "09:15", event: "Flood alert generated", status: "critical" },
  { time: "09:45", event: "Alternative route suggested", status: "watch" },
  { time: "10:30", event: "Supplier notification sent", status: "normal" },
  { time: "11:00", event: "Inventory buffer check", status: "watch" },
];

export default function StageRiskIntel() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [dismissed, setDismissed] = useState<number[]>([]);
  const [expanded, setExpanded] = useState<number | null>(1);

  const alerts = allAlerts.filter((a) => {
    if (dismissed.includes(a.id)) return false;
    if (activeFilter === "All") return true;
    return a.category === activeFilter;
  });

  return (
    <div className="space-y-4">
      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Active Alerts", value: alerts.length, warn: true },
          { label: "Monitored Events", value: 1247 },
          { label: "Threat Sources", value: 8 },
          { label: "Resolution Rate", value: "94%" },
        ].map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-surface p-3.5">
            <div className="text-[10px] uppercase tracking-[0.1em] text-muted mb-1.5">{m.label}</div>
            <div className={`text-[22px] font-light ${m.warn ? "text-accent" : "text-foreground"}`}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main: Alerts + Filters */}
        <div className="lg:col-span-2 space-y-4">
          <DemoCard delay={0.1} title="Real-Time Alert Feed">
            {/* Filters */}
            <div className="flex flex-wrap gap-2 mb-4">
              {filters.map((f) => (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                    activeFilter === f
                      ? "bg-accent text-surface"
                      : "bg-surface-elevated text-muted hover:text-foreground border border-border"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>

            {/* Alert List */}
            <div className="space-y-2">
              <AnimatePresence>
                {alerts.map((alert) => {
                  const Icon = alert.icon;
                  const isExpanded = expanded === alert.id;
                  return (
                    <motion.div
                      key={alert.id}
                      layout
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className={`rounded-lg border p-3 transition-colors cursor-pointer ${
                        alert.level === "critical"
                          ? "border-red-200 bg-red-50/40"
                          : alert.level === "watch"
                          ? "border-amber-200 bg-amber-50/40"
                          : "border-border bg-surface"
                      }`}
                      onClick={() => setExpanded(isExpanded ? null : alert.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 ${
                            alert.level === "critical"
                              ? "bg-red-100 text-red-600"
                              : alert.level === "watch"
                              ? "bg-amber-100 text-amber-600"
                              : "bg-surface-elevated text-muted"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[13px] font-medium text-foreground">{alert.title}</span>
                            <div className="flex items-center gap-1.5 flex-shrink-0">
                              <span className="text-[10px] text-muted">{alert.time}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDismissed((d) => [...d, alert.id]);
                                }}
                                className="p-0.5 rounded hover:bg-surface-elevated text-muted hover:text-foreground transition-colors cursor-pointer"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                          <div className="text-[12px] text-muted mt-0.5">{alert.detail}</div>
                          <AnimatePresence>
                            {isExpanded && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.25 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-3 pt-3 border-t border-border/60 flex items-center justify-between">
                                  <span className="text-[12px] text-accent font-medium">Recommended: {alert.action}</span>
                                  <DemoButton size="sm" onClick={(e) => e?.stopPropagation()}>Take Action</DemoButton>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                        <ChevronRight className={`w-4 h-4 text-muted flex-shrink-0 transition-transform ${isExpanded ? "rotate-90" : ""}`} />
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
              {alerts.length === 0 && (
                <div className="text-center py-8 text-[12px] text-muted">No alerts matching this filter.</div>
              )}
            </div>
          </DemoCard>

          <DemoCard delay={0.2} title="Disruption Trend (12 Months)">
            <DemoLineChart
              data={[28, 42, 35, 58, 48, 72, 55, 68, 45, 82, 60, 91]}
              labels={["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]}
              delay={0.3}
              height={120}
            />
          </DemoCard>
        </div>

        {/* Timeline + Stats */}
        <div className="space-y-4">
          <DemoCard delay={0.15} title="Event Timeline">
            <div className="relative pl-4 space-y-4">
              <div className="absolute left-1.5 top-2 bottom-2 w-px bg-border" />
              {timeline.map((t, i) => (
                <div key={i} className="relative flex items-start gap-3">
                  <div
                    className={`absolute left-[-10px] mt-1.5 w-2.5 h-2.5 rounded-full border-2 ${
                      t.status === "critical"
                        ? "bg-red-500 border-red-200"
                        : t.status === "watch"
                        ? "bg-amber-500 border-amber-200"
                        : "bg-emerald-500 border-emerald-200"
                    }`}
                  />
                  <div>
                    <div className="text-[11px] font-mono text-muted">{t.time}</div>
                    <div className="text-[12px] text-foreground">{t.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>

          <DemoCard delay={0.25} title="Monitoring Coverage">
            <div className="space-y-3">
              {[
                { label: "Geopolitical", pct: 100 },
                { label: "Climate", pct: 94 },
                { label: "Financial", pct: 88 },
                { label: "Trade Restrictions", pct: 76 },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex justify-between text-[12px] mb-1">
                    <span className="text-foreground">{item.label}</span>
                    <span className="text-muted font-mono">{item.pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-surface-elevated overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${item.pct}%` }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>
        </div>
      </div>
    </div>
  );
}
