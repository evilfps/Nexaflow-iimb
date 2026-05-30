"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, Target, Upload, CheckCircle2, ArrowRight, ArrowLeft, LayoutDashboard } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoButton from "../shared/DemoButton";
import DemoProgress from "../shared/DemoProgress";
import { StageId } from "../DemoSidebar";

interface StageOnboardingProps {
  onNavigate?: (stage: StageId) => void;
}

const objectives = [
  { id: "risk", label: "Reduce supply chain risk", desc: "Identify and mitigate vulnerabilities" },
  { id: "suppliers", label: "Find new suppliers", desc: "Diversify your supplier base globally" },
  { id: "markets", label: "Enter new markets", desc: "Access high-growth geographies" },
  { id: "inventory", label: "Optimize inventory", desc: "Balance stock levels with demand" },
];

export default function StageOnboarding({ onNavigate }: StageOnboardingProps) {
  const [step, setStep] = useState(0);
  const [companyName, setCompanyName] = useState("Acme Manufacturing Ltd.");
  const [selectedObjectives, setSelectedObjectives] = useState<string[]>(["risk", "suppliers"]);
  const [uploaded, setUploaded] = useState(false);

  const toggleObjective = (id: string) => {
    setSelectedObjectives((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const steps = ["Company Info", "Objectives", "Data Upload", "Dashboard"];

  return (
    <div className="space-y-5">
      <DemoProgress steps={steps} current={step} />

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <DemoCard title="Welcome to NexaFlow">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center">
                    <LayoutDashboard className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-medium text-foreground">Set up your supply chain intelligence</h3>
                    <p className="text-[12px] text-muted">Four quick steps to your personalized dashboard.</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-[0.1em] text-muted font-mono">Company Name</label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-md border border-border bg-surface text-[13px] text-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[11px] uppercase tracking-[0.1em] text-muted font-mono">Industry</label>
                  <div className="flex flex-wrap gap-2">
                    {["Manufacturing", "Retail", "Automotive", "Electronics", "Textiles", "Pharma"].map((ind) => (
                      <button
                        key={ind}
                        className="px-3 py-1.5 rounded-md border border-border text-[12px] text-muted hover:text-foreground hover:bg-surface-elevated transition-colors cursor-pointer"
                      >
                        {ind}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end">
                  <DemoButton onClick={() => setStep(1)} icon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Next
                  </DemoButton>
                </div>
              </div>
            </DemoCard>
          </motion.div>
        )}

        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <DemoCard title="Define Your Objectives">
              <div className="space-y-4">
                <p className="text-[13px] text-muted leading-relaxed">
                  What are you looking to achieve? NexaFlow will personalize your dashboard based on these priorities.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {objectives.map((obj) => {
                    const active = selectedObjectives.includes(obj.id);
                    return (
                      <button
                        key={obj.id}
                        onClick={() => toggleObjective(obj.id)}
                        className={`flex items-start gap-3 p-4 rounded-lg border transition-all duration-200 text-left cursor-pointer ${
                          active
                            ? "border-accent bg-accent-light"
                            : "border-border bg-surface hover:bg-surface-elevated"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 rounded border flex items-center justify-center flex-shrink-0 mt-0.5 transition-colors ${
                            active ? "bg-accent border-accent" : "border-border"
                          }`}
                        >
                          {active && <CheckCircle2 className="w-3.5 h-3.5 text-surface" />}
                        </div>
                        <div>
                          <div className={`text-[13px] font-medium ${active ? "text-accent" : "text-foreground"}`}>
                            {obj.label}
                          </div>
                          <div className="text-[11px] text-muted mt-0.5">{obj.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="flex justify-between">
                  <DemoButton variant="ghost" onClick={() => setStep(0)} icon={<ArrowLeft className="w-3.5 h-3.5" />}>
                    Back
                  </DemoButton>
                  <DemoButton onClick={() => setStep(2)} icon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Next
                  </DemoButton>
                </div>
              </div>
            </DemoCard>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <DemoCard title="Upload Supply Chain Data">
              <div className="space-y-4">
                <p className="text-[13px] text-muted leading-relaxed">
                  Upload your supplier lists, logistics routes, and inventory data. NexaFlow analyzes everything automatically.
                </p>

                <button
                  onClick={() => setUploaded(true)}
                  className={`w-full border-2 border-dashed rounded-lg p-8 flex flex-col items-center gap-3 transition-all cursor-pointer ${
                    uploaded ? "border-accent bg-accent-light" : "border-border hover:border-muted hover:bg-surface-elevated"
                  }`}
                >
                  {uploaded ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-12 h-12 rounded-full bg-accent flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-6 h-6 text-surface" />
                    </motion.div>
                  ) : (
                    <Upload className="w-8 h-8 text-muted" />
                  )}
                  <span className="text-[13px] text-foreground">
                    {uploaded ? "3 files uploaded successfully" : "Drop files or click to upload"}
                  </span>
                  <span className="text-[11px] text-muted">
                    {uploaded ? "suppliers.csv, inventory.xlsx, logistics.json" : "CSV, Excel, JSON supported"}
                  </span>
                </button>

                <div className="flex items-center gap-3 p-3 rounded-md bg-surface-elevated border border-border">
                  <Target className="w-4 h-4 text-accent flex-shrink-0" />
                  <span className="text-[12px] text-muted">
                    Demo mode: we&apos;ll use pre-loaded sample data so you can explore immediately.
                  </span>
                </div>

                <div className="flex justify-between">
                  <DemoButton variant="ghost" onClick={() => setStep(1)} icon={<ArrowLeft className="w-3.5 h-3.5" />}>
                    Back
                  </DemoButton>
                  <DemoButton onClick={() => setStep(3)} disabled={!uploaded} icon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Next
                  </DemoButton>
                </div>
              </div>
            </DemoCard>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <DemoCard title="Your Personalized Dashboard is Ready">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="w-12 h-12 rounded-full bg-accent flex items-center justify-center"
                  >
                    <Building2 className="w-6 h-6 text-surface" />
                  </motion.div>
                  <div>
                    <h3 className="text-[15px] font-medium text-foreground">{companyName}</h3>
                    <p className="text-[12px] text-muted">Dashboard configured for 2 primary objectives</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: "Suppliers Mapped", value: "47" },
                    { label: "Regions Covered", value: "12" },
                    { label: "Risk Score", value: "72", warn: true },
                    { label: "Data Sources", value: "3" },
                  ].map((m) => (
                    <div key={m.label} className="rounded-lg border border-border bg-surface p-3 text-center">
                      <div className={`text-[22px] font-light ${m.warn ? "text-accent" : "text-foreground"}`}>{m.value}</div>
                      <div className="text-[10px] uppercase tracking-[0.1em] text-muted mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex justify-between">
                  <DemoButton variant="ghost" onClick={() => setStep(2)} icon={<ArrowLeft className="w-3.5 h-3.5" />}>
                    Back
                  </DemoButton>
                  <DemoButton onClick={() => onNavigate?.("assessment")} icon={<ArrowRight className="w-3.5 h-3.5" />}>
                    Explore Assessment
                  </DemoButton>
                </div>
              </div>
            </DemoCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
