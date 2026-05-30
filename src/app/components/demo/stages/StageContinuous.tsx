"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, CheckCircle2, XCircle, BrainCircuit, Shield, Globe, Package } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoLineChart from "../shared/DemoLineChart";

const autoLearn = [
  { id: "risk", label: "Auto-adjust risk thresholds", enabled: true },
  { id: "supplier", label: "Learn from supplier performance", enabled: true },
  { id: "demand", label: "Adapt demand forecasting", enabled: false },
  { id: "market", label: "Discover new market signals", enabled: true },
];

const recommendations = [
  { id: 1, text: "Switch 15% volume from China to Vietnam", accepted: false },
  { id: 2, text: "Increase safety stock for SKU-3087 by 20%", accepted: true },
  { id: 3, text: "Evaluate Poland supplier for Q4 onboarding", accepted: false },
  { id: 4, text: "Reduce reorder frequency for Housing Unit D", accepted: false },
];

const performanceData = [
  { label: "Risk", data: [88, 85, 82, 80, 76, 72], color: "rgba(220, 38, 38, 0.5)" },
  { label: "Diversity", data: [18, 22, 26, 28, 31, 34], color: "rgba(15, 118, 110, 0.5)" },
  { label: "Inventory", data: [65, 70, 74, 77, 79, 81], color: "rgba(5, 150, 105, 0.5)" },
];

export default function StageContinuous() {
  const [toggles, setToggles] = useState(autoLearn);
  const [recs, setRecs] = useState(recommendations);

  const toggle = (id: string) => {
    setToggles((prev) => prev.map((t) => (t.id === id ? { ...t, enabled: !t.enabled } : t)));
  };

  const acceptRec = (id: number) => {
    setRecs((prev) => prev.map((r) => (r.id === id ? { ...r, accepted: true } : r)));
  };

  const dismissRec = (id: number) => {
    setRecs((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "AI Insights", value: 1247 },
          { label: "Actions Taken", value: 48 },
          { label: "Accuracy", value: "94%" },
          { label: "Time Saved", value: "320h" },
        ].map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-surface p-3.5">
            <div className="text-[10px] uppercase tracking-[0.1em] text-muted mb-1.5">{m.label}</div>
            <div className="text-[22px] font-light text-foreground">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Performance Trends */}
        <div className="lg:col-span-2 space-y-4">
          <DemoCard delay={0.1} title="Performance Trends (6 Months)">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {performanceData.map((series) => (
                <div key={series.label}>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: series.color }} />
                    <span className="text-[11px] text-muted">{series.label}</span>
                  </div>
                  <DemoLineChart
                    data={series.data}
                    labels={["M1", "M2", "M3", "M4", "M5", "M6"]}
                    color={series.color}
                    delay={0.2}
                    height={80}
                  />
                </div>
              ))}
            </div>
          </DemoCard>

          <DemoCard delay={0.2} title="Learning Engine — Feature Toggles">
            <div className="space-y-2">
              {toggles.map((t, i) => (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.25 + i * 0.05 }}
                  className="flex items-center justify-between p-3 rounded-md border border-border bg-surface hover:bg-surface-elevated/50 transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    {t.id === "risk" && <Shield className="w-4 h-4 text-muted" />}
                    {t.id === "supplier" && <Globe className="w-4 h-4 text-muted" />}
                    {t.id === "demand" && <Package className="w-4 h-4 text-muted" />}
                    {t.id === "market" && <TrendingUp className="w-4 h-4 text-muted" />}
                    <span className="text-[13px] text-foreground">{t.label}</span>
                  </div>
                  <button
                    onClick={() => toggle(t.id)}
                    className={`relative w-9 h-5 rounded-full transition-colors cursor-pointer ${
                      t.enabled ? "bg-accent" : "bg-surface-elevated border border-border"
                    }`}
                  >
                    <motion.div
                      className="absolute top-0.5 w-4 h-4 rounded-full bg-surface shadow-sm"
                      animate={{ left: t.enabled ? "calc(100% - 1.125rem)" : "2px" }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </motion.div>
              ))}
            </div>
          </DemoCard>
        </div>

        {/* Recommendations */}
        <div className="space-y-4">
          <DemoCard delay={0.15} title="AI Recommendations">
            <div className="space-y-2">
              <AnimatePresence>
                {recs.map((rec) => (
                  <motion.div
                    key={rec.id}
                    layout
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95, height: 0 }}
                    className={`p-3 rounded-md border transition-colors ${
                      rec.accepted
                        ? "border-emerald-200 bg-emerald-50/40"
                        : "border-border bg-surface"
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <BrainCircuit className={`w-4 h-4 flex-shrink-0 mt-0.5 ${rec.accepted ? "text-emerald-600" : "text-accent"}`} />
                      <div className="flex-1 min-w-0">
                        <div className="text-[12px] text-foreground leading-snug">{rec.text}</div>
                        {!rec.accepted && (
                          <div className="flex gap-2 mt-2">
                            <button
                              onClick={() => acceptRec(rec.id)}
                              className="flex items-center gap-1 text-[11px] text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer"
                            >
                              <CheckCircle2 className="w-3 h-3" /> Accept
                            </button>
                            <button
                              onClick={() => dismissRec(rec.id)}
                              className="flex items-center gap-1 text-[11px] text-muted hover:text-foreground transition-colors cursor-pointer"
                            >
                              <XCircle className="w-3 h-3" /> Dismiss
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              {recs.length === 0 && (
                <div className="text-center py-6 text-[12px] text-muted">
                  <CheckCircle2 className="w-5 h-5 mx-auto mb-2 text-muted" />
                  All recommendations resolved.
                </div>
              )}
            </div>
          </DemoCard>

          <DemoCard delay={0.25} title="System Status">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-[12px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-foreground">Risk model v3.2 active</span>
              </div>
              <div className="flex items-center gap-2 text-[12px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-foreground">Supplier data synced</span>
              </div>
              <div className="flex items-center gap-2 text-[12px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-foreground">Demand forecast updated</span>
              </div>
              <div className="flex items-center gap-2 text-[12px]">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span className="text-foreground">Market intel refreshed</span>
              </div>
            </div>
          </DemoCard>
        </div>
      </div>
    </div>
  );
}
