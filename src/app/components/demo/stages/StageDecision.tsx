"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertTriangle, TrendingUp, Globe, Package, X } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoDonut from "../shared/DemoDonut";
import DemoBarChart from "../shared/DemoBarChart";
import DemoLineChart from "../shared/DemoLineChart";

const kpis = [
  { id: "risk", label: "Risk Exposure", value: 72, max: 100, trend: "down", change: "-8%", color: "#dc2626" },
  { id: "div", label: "Diversification Index", value: 34, max: 100, trend: "up", change: "+12%", color: "#0f766e" },
  { id: "inv", label: "Inventory Health", value: 81, max: 100, trend: "up", change: "+5%", color: "#059669" },
  { id: "mkt", label: "Market Opportunities", value: 4, max: 10, trend: "up", change: "+2", color: "#0f766e" },
];

const drillDetails: Record<string, { title: string; content: React.ReactNode }> = {
  risk: {
    title: "Risk Exposure Breakdown",
    content: (
      <div className="space-y-3">
        <div>
          <div className="flex justify-between text-[12px] mb-1"><span>Geographic</span><span className="text-accent">42%</span></div>
          <div className="h-1.5 rounded-full bg-surface-elevated"><div className="h-full rounded-full bg-accent" style={{ width: "42%" }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-[12px] mb-1"><span>Supplier Financial</span><span className="text-amber-600">18%</span></div>
          <div className="h-1.5 rounded-full bg-surface-elevated"><div className="h-full rounded-full bg-amber-500" style={{ width: "18%" }} /></div>
        </div>
        <div>
          <div className="flex justify-between text-[12px] mb-1"><span>Logistics</span><span className="text-red-600">12%</span></div>
          <div className="h-1.5 rounded-full bg-surface-elevated"><div className="h-full rounded-full bg-red-500" style={{ width: "12%" }} /></div>
        </div>
      </div>
    ),
  },
  div: {
    title: "Diversification Details",
    content: (
      <div className="space-y-3">
        <DemoBarChart
          data={[
            { label: "CN", value: 72 },
            { label: "TW", value: 45 },
            { label: "DE", value: 28 },
            { label: "IN", value: 22 },
            { label: "MX", value: 18 },
          ]}
          delay={0}
          height={100}
        />
        <p className="text-[11px] text-muted">72% volume from China. Target: reduce to &lt;50% by adding Vietnam & Poland.</p>
      </div>
    ),
  },
  inv: {
    title: "Inventory Health Details",
    content: (
      <div className="space-y-3">
        <DemoLineChart
          data={[65, 68, 72, 70, 75, 78, 76, 80, 79, 81, 83, 81]}
          labels={["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"]}
          delay={0}
          height={100}
        />
        <p className="text-[11px] text-muted">Health score improved from 65 to 81 over 12 months via AI recommendations.</p>
      </div>
    ),
  },
  mkt: {
    title: "Market Opportunity Details",
    content: (
      <div className="space-y-2">
        {["Vietnam — Electronics", "Indonesia — Textiles", "Poland — Automotive", "Mexico — Nearshoring"].map((m) => (
          <div key={m} className="flex items-center justify-between p-2 rounded-md bg-surface-elevated border border-border">
            <span className="text-[12px] text-foreground">{m}</span>
            <Globe className="w-3.5 h-3.5 text-muted" />
          </div>
        ))}
      </div>
    ),
  },
};

export default function StageDecision() {
  const [drill, setDrill] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map((kpi, i) => (
          <motion.div
            key={kpi.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-lg border border-border bg-surface p-4 cursor-pointer hover:bg-surface-elevated/50 transition-colors"
            onClick={() => setDrill(kpi.id)}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] uppercase tracking-[0.1em] text-muted font-mono">{kpi.label}</span>
              <span className={`text-[10px] font-mono flex items-center gap-0.5 ${kpi.trend === "up" ? "text-emerald-600" : "text-red-600"}`}>
                {kpi.trend === "up" ? <TrendingUp className="w-3 h-3" /> : <AlertTriangle className="w-3 h-3" />}
                {kpi.change}
              </span>
            </div>
            <div className="flex items-center gap-4">
              <DemoDonut value={kpi.value} max={kpi.max} color={kpi.color} size={60} stroke={6} delay={0.2 + i * 0.1} />
              <div>
                <div className="text-[22px] font-light text-foreground">{kpi.value}{kpi.max === 100 ? "/100" : ""}</div>
                <div className="text-[11px] text-muted">Click to drill down</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Drill-down overlay */}
      <AnimatePresence>
        {drill && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="rounded-lg border border-border bg-surface p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[14px] font-medium text-foreground">{drillDetails[drill].title}</h3>
              <button
                onClick={() => setDrill(null)}
                className="p-1 rounded hover:bg-surface-elevated text-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {drillDetails[drill].content}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DemoCard delay={0.2} title="Risk Trend (6 Months)">
          <DemoLineChart
            data={[88, 85, 82, 80, 76, 72]}
            labels={["Jan", "Feb", "Mar", "Apr", "May", "Jun"]}
            color="rgba(220, 38, 38, 0.5)"
            delay={0.3}
            height={120}
          />
        </DemoCard>

        <DemoCard delay={0.3} title="Diversification Progress">
          <DemoBarChart
            data={[
              { label: "Q1", value: 22 },
              { label: "Q2", value: 26 },
              { label: "Q3", value: 30 },
              { label: "Q4", value: 34 },
            ]}
            delay={0.4}
            height={120}
          />
          <div className="mt-2 text-[11px] text-muted">Target: 50+ by end of year</div>
        </DemoCard>
      </div>

      {/* Executive Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="rounded-lg border border-accent/20 bg-accent-light p-4 flex items-start gap-3"
      >
        <Package className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
        <div>
          <div className="text-[13px] font-medium text-accent">Executive Summary</div>
          <div className="text-[12px] text-muted mt-1 leading-relaxed">
            Risk exposure decreased 8% this quarter through supplier diversification. Inventory health is strong at 81/100.
            4 new market opportunities identified. Priority: reduce China dependency from 72% to &lt;50%.
          </div>
        </div>
      </motion.div>
    </div>
  );
}
