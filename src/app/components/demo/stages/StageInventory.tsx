"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Package, AlertTriangle, CheckCircle2, TrendingUp, TrendingDown } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoButton from "../shared/DemoButton";
import DemoLineChart from "../shared/DemoLineChart";
import DemoBarChart from "../shared/DemoBarChart";
import DemoDonut from "../shared/DemoDonut";

const skus = [
  { id: "SKU-1041", name: "PCB Assembly A", stock: 420, safety: 350, reorder: 300, status: "normal" },
  { id: "SKU-2042", name: "Connector Batch B", stock: 180, safety: 200, reorder: 150, status: "watch" },
  { id: "SKU-3087", name: "Sensor Module C", stock: 95, safety: 120, reorder: 100, status: "critical" },
  { id: "SKU-4102", name: "Housing Unit D", stock: 640, safety: 400, reorder: 350, status: "normal" },
  { id: "SKU-5123", name: "Cable Harness E", stock: 280, safety: 250, reorder: 200, status: "normal" },
];

const forecastData = [320, 340, 310, 380, 360, 420, 450, 430, 410, 480, 520, 560];
const forecastLabels = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export default function StageInventory() {
  const [applied, setApplied] = useState(false);

  return (
    <div className="space-y-4">
      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "SKUs Tracked", value: 247 },
          { label: "Stockout Risk", value: "3", warn: true },
          { label: "Excess Inventory", value: "$420K" },
          { label: "Turnover Rate", value: "8.4x" },
        ].map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-surface p-3.5">
            <div className="text-[10px] uppercase tracking-[0.1em] text-muted mb-1.5">{m.label}</div>
            <div className={`text-[22px] font-light ${m.warn ? "text-accent" : "text-foreground"}`}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          <DemoCard delay={0.1} title="Demand Forecast & Safety Stock">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div className="text-[11px] text-muted mb-2">12-Month Demand Forecast</div>
                <DemoLineChart data={forecastData} labels={forecastLabels} delay={0.2} height={120} />
              </div>
              <div>
                <div className="text-[11px] text-muted mb-2">Safety Stock by SKU</div>
                <DemoBarChart
                  data={skus.slice(0, 5).map((s) => ({ label: s.id.split("-")[1], value: s.safety }))}
                  delay={0.2}
                  height={120}
                  barWidth={20}
                />
              </div>
            </div>
          </DemoCard>

          <DemoCard delay={0.2} title="Inventory Health by SKU">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-[10px] uppercase tracking-[0.1em] text-muted font-mono border-b border-border">
                    <th className="py-2 pr-3">SKU</th>
                    <th className="py-2 pr-3">Name</th>
                    <th className="py-2 pr-3 text-right">Stock</th>
                    <th className="py-2 pr-3 text-right">Safety</th>
                    <th className="py-2 pr-3 text-right">Reorder</th>
                    <th className="py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {skus.map((sku, i) => {
                    return (
                      <motion.tr
                        key={sku.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 + i * 0.05 }}
                        className="border-b border-border/60 hover:bg-surface-elevated/50 transition-colors"
                      >
                        <td className="py-2.5 pr-3 text-[11px] font-mono text-muted">{sku.id}</td>
                        <td className="py-2.5 pr-3 text-[12px] text-foreground">{sku.name}</td>
                        <td className="py-2.5 pr-3 text-right text-[12px] text-foreground">{sku.stock.toLocaleString()}</td>
                        <td className="py-2.5 pr-3 text-right text-[12px] text-muted">{sku.safety.toLocaleString()}</td>
                        <td className="py-2.5 pr-3 text-right text-[12px] text-muted">{sku.reorder.toLocaleString()}</td>
                        <td className="py-2.5">
                          <span
                            className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full border ${
                              sku.status === "critical"
                                ? "bg-red-50 text-red-600 border-red-100"
                                : sku.status === "watch"
                                ? "bg-amber-50 text-amber-600 border-amber-100"
                                : "bg-emerald-50 text-emerald-600 border-emerald-100"
                            }`}
                          >
                            {sku.status === "critical" ? (
                              <AlertTriangle className="w-3 h-3" />
                            ) : sku.status === "watch" ? (
                              <TrendingDown className="w-3 h-3" />
                            ) : (
                              <CheckCircle2 className="w-3 h-3" />
                            )}
                            {sku.status}
                          </span>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </DemoCard>
        </div>

        {/* Side */}
        <div className="space-y-4">
          <DemoCard delay={0.15} title="Inventory Health">
            <div className="flex items-center justify-center py-2">
              <DemoDonut value={81} delay={0.3} size={100} stroke={10} color="#059669" />
            </div>
            <div className="text-center mt-2">
              <div className="text-[12px] text-emerald-600 font-medium">Healthy</div>
              <div className="text-[11px] text-muted">4 of 5 SKUs above safety threshold</div>
            </div>
          </DemoCard>

          <DemoCard delay={0.25} title="AI Recommendations">
            <div className="space-y-3">
              <div className="p-3 rounded-md border border-amber-200 bg-amber-50/40">
                <div className="flex items-start gap-2">
                  <Package className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[12px] font-medium text-foreground">Increase Safety Stock</div>
                    <div className="text-[11px] text-muted mt-0.5">SKU-3087: raise to 140 units</div>
                  </div>
                </div>
              </div>
              <div className="p-3 rounded-md border border-border bg-surface-elevated/50">
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[12px] font-medium text-foreground">Reorder Early</div>
                    <div className="text-[11px] text-muted mt-0.5">SKU-2042: order in 5 days</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3">
              <DemoButton
                size="sm"
                onClick={() => setApplied(true)}
                disabled={applied}
                className="w-full justify-center"
              >
                {applied ? "Applied" : "Apply Recommendations"}
              </DemoButton>
            </div>
          </DemoCard>
        </div>
      </div>
    </div>
  );
}
