"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, BadgeCheck, MapPin, DollarSign, Clock, Shield } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoButton from "../shared/DemoButton";
import DemoBarChart from "../shared/DemoBarChart";

const currentSuppliers = [
  { name: "Shenzhen Component Co.", country: "China", cost: 85, quality: 78, lead: 65, reliability: 70 },
  { name: "Taiwan Semiconductor Ltd", country: "Taiwan", cost: 90, quality: 92, lead: 72, reliability: 80 },
];

const alternatives = [
  { name: "Hanoi Precision Parts", country: "Vietnam", cost: 72, quality: 82, lead: 88, reliability: 85, match: 94 },
  { name: "Jakarta Metalworks", country: "Indonesia", cost: 68, quality: 75, lead: 82, reliability: 78, match: 87 },
  { name: "Warsaw Electronics", country: "Poland", cost: 78, quality: 88, lead: 92, reliability: 90, match: 91 },
  { name: "Monterrey Components", country: "Mexico", cost: 74, quality: 80, lead: 90, reliability: 86, match: 89 },
  { name: "Bangalore TechFab", country: "India", cost: 65, quality: 76, lead: 78, reliability: 82, match: 83 },
  { name: "Penang Assembly", country: "Malaysia", cost: 70, quality: 84, lead: 85, reliability: 88, match: 90 },
  { name: "Prague Industrial", country: "Czechia", cost: 80, quality: 86, lead: 94, reliability: 92, match: 92 },
  { name: "Istanbul Suppliers", country: "Turkey", cost: 66, quality: 72, lead: 80, reliability: 75, match: 80 },
];

function ScoreBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 rounded-full bg-surface-elevated overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span className="text-[10px] font-mono text-muted w-6 text-right">{value}</span>
    </div>
  );
}

export default function StageSupplierDiv() {
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);

  const handleSearch = () => {
    setSearching(true);
    setSearched(false);
    setTimeout(() => {
      setSearching(false);
      setSearched(true);
    }, 1500);
  };

  const toggleSelect = (name: string) => {
    setSelected((prev) => (prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]));
  };

  return (
    <div className="space-y-4">
      {/* Current vs Target */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <DemoCard delay={0} title="Current Supplier Risk Profile">
          <div className="space-y-4">
            {currentSuppliers.map((s) => (
              <div key={s.name} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-medium text-foreground">{s.name}</span>
                  <span className="text-[11px] text-muted">{s.country}</span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  <div>
                    <div className="text-[10px] text-muted mb-0.5">Cost</div>
                    <ScoreBar value={s.cost} color="#0f766e" />
                  </div>
                  <div>
                    <div className="text-[10px] text-muted mb-0.5">Quality</div>
                    <ScoreBar value={s.quality} color="#0f766e" />
                  </div>
                  <div>
                    <div className="text-[10px] text-muted mb-0.5">Lead Time</div>
                    <ScoreBar value={s.lead} color="#0f766e" />
                  </div>
                  <div>
                    <div className="text-[10px] text-muted mb-0.5">Reliability</div>
                    <ScoreBar value={s.reliability} color="#d97706" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </DemoCard>

        <DemoCard delay={0.1} title="Benchmark Comparison">
          <DemoBarChart
            data={[
              { label: "Current", value: 74 },
              { label: "Vietnam", value: 89 },
              { label: "Poland", value: 91 },
              { label: "Mexico", value: 87 },
            ]}
            delay={0.2}
            height={100}
          />
          <div className="mt-3 grid grid-cols-4 gap-2 text-center">
            {[
              { icon: DollarSign, label: "Cost" },
              { icon: BadgeCheck, label: "Quality" },
              { icon: Clock, label: "Lead" },
              { icon: Shield, label: "Reliable" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <Icon className="w-3.5 h-3.5 text-muted" />
                <span className="text-[9px] text-muted uppercase tracking-wider">{label}</span>
              </div>
            ))}
          </div>
        </DemoCard>
      </div>

      {/* Search Action */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-lg border border-border bg-surface p-5 flex flex-col md:flex-row items-center justify-between gap-4"
      >
        <div>
          <div className="text-[14px] font-medium text-foreground">Find Alternative Suppliers</div>
          <div className="text-[12px] text-muted mt-0.5">Search 5,000+ vetted suppliers across 60+ countries</div>
        </div>
        <DemoButton onClick={handleSearch} disabled={searching} icon={<Search className="w-3.5 h-3.5" />}>
          {searching ? "Searching..." : searched ? "Refresh Results" : "Search Alternatives"}
        </DemoButton>
      </motion.div>

      {/* Search Results */}
      <AnimatePresence>
        {searched && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
          >
            <DemoCard delay={0} title={`${alternatives.length} Alternative Suppliers Found`} action={
              <span className="text-[10px] text-accent font-mono bg-accent-light px-2 py-0.5 rounded">{selected.length} selected</span>
            }>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-[10px] uppercase tracking-[0.1em] text-muted font-mono border-b border-border">
                      <th className="py-2 pr-3 w-8"></th>
                      <th className="py-2 pr-3">Supplier</th>
                      <th className="py-2 pr-3">Country</th>
                      <th className="py-2 pr-3">Cost</th>
                      <th className="py-2 pr-3">Quality</th>
                      <th className="py-2 pr-3">Lead</th>
                      <th className="py-2 pr-3">Reliability</th>
                      <th className="py-2">Match</th>
                    </tr>
                  </thead>
                  <tbody>
                    {alternatives.map((alt, i) => (
                      <motion.tr
                        key={alt.name}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06 }}
                        className="border-b border-border/60 hover:bg-surface-elevated/50 transition-colors"
                      >
                        <td className="py-2.5 pr-3">
                          <button
                            onClick={() => toggleSelect(alt.name)}
                            className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                              selected.includes(alt.name) ? "bg-accent border-accent" : "border-border"
                            }`}
                          >
                            {selected.includes(alt.name) && (
                              <motion.svg initial={{ scale: 0 }} animate={{ scale: 1 }} width="10" height="10" viewBox="0 0 10 10">
                                <path d="M1 5L4 8L9 2" stroke="white" strokeWidth="1.5" fill="none" strokeLinecap="round" />
                              </motion.svg>
                            )}
                          </button>
                        </td>
                        <td className="py-2.5 pr-3 text-[12px] text-foreground">{alt.name}</td>
                        <td className="py-2.5 pr-3 text-[11px] text-muted">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {alt.country}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3">
                          <ScoreBar value={alt.cost} color="#0f766e" />
                        </td>
                        <td className="py-2.5 pr-3">
                          <ScoreBar value={alt.quality} color="#0f766e" />
                        </td>
                        <td className="py-2.5 pr-3">
                          <ScoreBar value={alt.lead} color="#0f766e" />
                        </td>
                        <td className="py-2.5 pr-3">
                          <ScoreBar value={alt.reliability} color="#0f766e" />
                        </td>
                        <td className="py-2.5">
                          <span className="text-[11px] font-mono text-accent">{alt.match}%</span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DemoCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
