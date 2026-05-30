"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Play, ListOrdered, MousePointerClick, Monitor } from "lucide-react";

interface DemoLauncherProps {
  onStartDemo: () => void;
}

export default function DemoLauncher({ onStartDemo }: DemoLauncherProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="demo-launcher" ref={ref} className="py-28 bg-surface-elevated border-y border-border">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <span className="text-[11px] uppercase tracking-[0.2em] text-muted font-mono block mb-4">
            Interactive Demo
          </span>
          <h2 className="text-[clamp(1.75rem,4vw,2.5rem)] font-light tracking-tight leading-[1.1] mb-6">
            See how NexaFlow works —
            <br />
            step by step.
          </h2>
          <p className="text-[15px] text-muted leading-[1.7] max-w-lg">
            Explore the full platform in an interactive walkthrough. From onboarding
            your supply chain to real-time risk intelligence, diversification,
            and continuous optimization.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative rounded-xl border border-border bg-surface overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)]"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-surface-elevated">
            <div className="w-2.5 h-2.5 rounded-full bg-[#e7e5e4]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#e7e5e4]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#e7e5e4]" />
            <div className="ml-4 text-[11px] text-muted font-mono">
              NexaFlow — Interactive Demo Preview
            </div>
          </div>

          <div className="p-6 md:p-10 flex flex-col md:flex-row items-center gap-8">
            {/* Left: Preview cards */}
            <div className="flex-1 grid grid-cols-2 gap-3 w-full">
              <div className="rounded-lg border border-border bg-surface p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ListOrdered className="w-4 h-4 text-accent" />
                  <span className="text-[11px] uppercase tracking-[0.1em] text-muted font-mono">8 Stages</span>
                </div>
                <div className="space-y-2">
                  {["Onboarding", "Assessment", "Risk Intel", "Suppliers", "Markets", "Inventory", "Decision", "Continuous"].map(
                    (s, i) => (
                      <div key={s} className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded bg-accent-light text-accent text-[10px] font-medium flex items-center justify-center">
                          {i + 1}
                        </div>
                        <span className="text-[12px] text-foreground">{s}</span>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-border bg-surface p-4">
                <div className="flex items-center gap-2 mb-3">
                  <MousePointerClick className="w-4 h-4 text-accent" />
                  <span className="text-[11px] uppercase tracking-[0.1em] text-muted font-mono">Interactive</span>
                </div>
                <div className="space-y-2.5">
                  <div className="rounded-md bg-surface-elevated border border-border p-2.5 text-[11px] text-muted">
                    Clickable filters, toggles, and forms
                  </div>
                  <div className="rounded-md bg-surface-elevated border border-border p-2.5 text-[11px] text-muted">
                    Real-time charts & infographics
                  </div>
                  <div className="rounded-md bg-surface-elevated border border-border p-2.5 text-[11px] text-muted">
                    Live mock data & alerts
                  </div>
                  <div className="rounded-md bg-surface-elevated border border-border p-2.5 text-[11px] text-muted">
                    Stepper onboarding flow
                  </div>
                </div>
              </div>
            </div>

            {/* Right: CTA */}
            <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left flex-shrink-0">
              <div className="w-16 h-16 rounded-full bg-accent-light flex items-center justify-center">
                <Play className="w-7 h-7 text-accent ml-0.5" />
              </div>
              <div>
                <div className="text-[18px] font-medium text-foreground mb-1">Ready to explore?</div>
                <div className="text-[13px] text-muted">Launch the full interactive demo.</div>
              </div>

              {/* Desktop only — hidden on mobile */}
              <button
                onClick={onStartDemo}
                className="hidden md:inline-flex items-center gap-2 text-[13px] font-medium text-surface bg-foreground hover:bg-foreground/90 px-6 py-2.5 rounded-md transition-colors duration-200 cursor-pointer"
              >
                Launch demo
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </button>

              {/* Mobile notice */}
              <div className="md:hidden flex items-center gap-2 rounded-md border border-border bg-surface-elevated px-4 py-3">
                <Monitor className="w-4 h-4 text-muted flex-shrink-0" />
                <span className="text-[12px] text-muted leading-snug">
                  This interactive demo is designed for laptops and desktops. It will not open on mobile devices.
                </span>
              </div>

              {/* Desktop subtle notice */}
              <div className="hidden md:flex items-center gap-2">
                <Monitor className="w-3.5 h-3.5 text-muted" />
                <span className="text-[11px] text-muted">Desktop / laptop only. Not available on mobile.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
