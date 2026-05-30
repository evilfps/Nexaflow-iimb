"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, TrendingUp, Building2, FileText, ChevronDown, ArrowUpRight } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoButton from "../shared/DemoButton";
import DemoDonut from "../shared/DemoDonut";

const markets = [
  {
    id: "vn",
    country: "Vietnam",
    flag: "VN",
    industry: "Electronics",
    opportunity: 94,
    suppliers: 340,
    growth: "+12% YoY",
    tariff: "Favorable",
    regulations: "ASEAN FTA compliant",
    details: "Strong electronics cluster in Hanoi & Ho Chi Minh City. 340 verified suppliers, avg lead time 14 days.",
  },
  {
    id: "id",
    country: "Indonesia",
    flag: "ID",
    industry: "Textiles",
    opportunity: 87,
    suppliers: 210,
    growth: "+9% YoY",
    tariff: "Moderate",
    regulations: "GSP eligible",
    details: "Jakarta & Bandung textile hubs. 210 suppliers, competitive labor costs, growing fast.",
  },
  {
    id: "pl",
    country: "Poland",
    flag: "PL",
    industry: "Automotive Parts",
    opportunity: 91,
    suppliers: 180,
    growth: "+7% YoY",
    tariff: "EU Zero",
    regulations: "EU CE marked",
    details: "Central EU logistics hub. 180 automotive parts suppliers, excellent rail connectivity to Germany.",
  },
  {
    id: "mx",
    country: "Mexico",
    flag: "MX",
    industry: "Nearshoring",
    opportunity: 89,
    suppliers: 290,
    growth: "+15% YoY",
    tariff: "USMCA Zero",
    regulations: "USMCA compliant",
    details: "Monterrey & Tijuana manufacturing corridors. 290 suppliers, USMCA duty-free to US market.",
  },
];

export default function StageMarketDiscovery() {
  const [expanded, setExpanded] = useState<string | null>("vn");

  return (
    <div className="space-y-4">
      {/* Top Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "Markets Analyzed", value: 40 },
          { label: "Opportunities", value: 12, warn: true },
          { label: "Local Suppliers", value: "1,020" },
          { label: "Avg Tariff", value: "3.2%" },
        ].map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-surface p-3.5">
            <div className="text-[10px] uppercase tracking-[0.1em] text-muted mb-1.5">{m.label}</div>
            <div className={`text-[22px] font-light ${m.warn ? "text-accent" : "text-foreground"}`}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Market Cards */}
        <div className="lg:col-span-2 space-y-3">
          {markets.map((market, i) => {
            const isExpanded = expanded === market.id;
            return (
              <motion.div
                key={market.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`rounded-lg border transition-colors cursor-pointer ${
                  isExpanded ? "border-accent/30 bg-accent-light/40" : "border-border bg-surface hover:bg-surface-elevated/50"
                }`}
                onClick={() => setExpanded(isExpanded ? null : market.id)}
              >
                <div className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-[12px] font-bold ${
                      isExpanded ? "bg-accent text-surface" : "bg-surface-elevated text-foreground border border-border"
                    }`}>
                      {market.flag}
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-foreground">{market.country}</div>
                      <div className="text-[11px] text-muted">{market.industry}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-[11px] text-muted">Opportunity</div>
                      <div className="text-[14px] font-medium text-accent">{market.opportunity}%</div>
                    </div>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-4 h-4 text-muted" />
                    </motion.div>
                  </div>
                </div>

                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1 border-t border-border/60">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                          <div className="rounded-md bg-surface border border-border p-2.5">
                            <Building2 className="w-3.5 h-3.5 text-muted mb-1" />
                            <div className="text-[12px] font-medium text-foreground">{market.suppliers}</div>
                            <div className="text-[10px] text-muted">Suppliers</div>
                          </div>
                          <div className="rounded-md bg-surface border border-border p-2.5">
                            <TrendingUp className="w-3.5 h-3.5 text-muted mb-1" />
                            <div className="text-[12px] font-medium text-accent">{market.growth}</div>
                            <div className="text-[10px] text-muted">Growth</div>
                          </div>
                          <div className="rounded-md bg-surface border border-border p-2.5">
                            <FileText className="w-3.5 h-3.5 text-muted mb-1" />
                            <div className="text-[12px] font-medium text-foreground">{market.tariff}</div>
                            <div className="text-[10px] text-muted">Tariff</div>
                          </div>
                          <div className="rounded-md bg-surface border border-border p-2.5">
                            <MapPin className="w-3.5 h-3.5 text-muted mb-1" />
                            <div className="text-[12px] font-medium text-foreground">{market.regulations}</div>
                            <div className="text-[10px] text-muted">Regulations</div>
                          </div>
                        </div>
                        <p className="text-[12px] text-muted leading-relaxed mb-3">{market.details}</p>
                        <div className="flex gap-2">
                          <DemoButton size="sm" icon={<ArrowUpRight className="w-3 h-3" />}>View Suppliers</DemoButton>
                          <DemoButton variant="secondary" size="sm">Compliance Guide</DemoButton>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          <DemoCard delay={0.1} title="Opportunity Distribution">
            <div className="space-y-3">
              {markets.map((m) => (
                <div key={m.id}>
                  <div className="flex justify-between text-[12px] mb-1">
                    <span className="text-foreground">{m.country}</span>
                    <span className="text-muted font-mono">{m.opportunity}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-surface-elevated overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-accent"
                      initial={{ width: 0 }}
                      animate={{ width: `${m.opportunity}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </DemoCard>

          <DemoCard delay={0.2} title="Entry Readiness">
            <div className="flex items-center justify-center py-3">
              <DemoDonut value={78} delay={0.3} size={90} stroke={8} />
            </div>
            <div className="text-center">
              <div className="text-[12px] text-accent font-medium">Ready to Enter</div>
              <div className="text-[11px] text-muted">4 of 40 markets fully vetted</div>
            </div>
          </DemoCard>
        </div>
      </div>
    </div>
  );
}
