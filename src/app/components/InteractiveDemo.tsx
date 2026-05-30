"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DemoSidebar, { StageId } from "./demo/DemoSidebar";
import DemoTopBar from "./demo/DemoTopBar";
import DemoRightPanel from "./demo/DemoRightPanel";
import StageOnboarding from "./demo/stages/StageOnboarding";
import StageAssessment from "./demo/stages/StageAssessment";
import StageRiskIntel from "./demo/stages/StageRiskIntel";
import StageSupplierDiv from "./demo/stages/StageSupplierDiv";
import StageMarketDiscovery from "./demo/stages/StageMarketDiscovery";
import StageInventory from "./demo/stages/StageInventory";
import StageDecision from "./demo/stages/StageDecision";
import StageContinuous from "./demo/stages/StageContinuous";

interface InteractiveDemoProps {
  open: boolean;
  onClose: () => void;
  activeStage: StageId;
  onStageChange: (stage: StageId) => void;
}

const stageComponents: Record<StageId, React.ComponentType<{ onNavigate?: (stage: StageId) => void }>> = {
  onboarding: StageOnboarding,
  assessment: StageAssessment,
  risk: StageRiskIntel,
  suppliers: StageSupplierDiv,
  markets: StageMarketDiscovery,
  inventory: StageInventory,
  decision: StageDecision,
  continuous: StageContinuous,
};

export default function InteractiveDemo({ open, onClose, activeStage, onStageChange }: InteractiveDemoProps) {
  const handleEscape = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, handleEscape]);

  const StageComponent = stageComponents[activeStage];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-foreground/10 backdrop-blur-sm" onClick={onClose} />

          {/* Demo container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col w-full h-full bg-background"
          >
            <DemoTopBar activeStage={activeStage} onClose={onClose} />

            <div className="flex flex-1 overflow-hidden">
              {/* Sidebar */}
              <div className="hidden md:flex">
                <DemoSidebar active={activeStage} onChange={onStageChange} />
              </div>

              {/* Mobile stage strip */}
              <div className="md:hidden overflow-x-auto border-b border-border bg-surface flex-shrink-0">
                <div className="flex gap-1 p-2">
                  {(
                    [
                      { id: "onboarding" as StageId, label: "Onboard" },
                      { id: "assessment" as StageId, label: "Assess" },
                      { id: "risk" as StageId, label: "Risk" },
                      { id: "suppliers" as StageId, label: "Suppliers" },
                      { id: "markets" as StageId, label: "Markets" },
                      { id: "inventory" as StageId, label: "Inventory" },
                      { id: "decision" as StageId, label: "Decision" },
                      { id: "continuous" as StageId, label: "Continuous" },
                    ] as { id: StageId; label: string }[]
                  ).map((s) => (
                    <button
                      key={s.id}
                      onClick={() => onStageChange(s.id)}
                      className={`px-3 py-1.5 rounded-md text-[11px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                        activeStage === s.id
                          ? "bg-accent-light text-accent"
                          : "bg-surface-elevated text-muted hover:text-foreground"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Main content */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStage}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                  >
                    <StageComponent onNavigate={onStageChange} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right panel */}
              <div className="hidden xl:flex">
                <DemoRightPanel activeStage={activeStage} />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
