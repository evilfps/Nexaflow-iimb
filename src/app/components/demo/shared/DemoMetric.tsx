"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface DemoMetricProps {
  label: string;
  value: string | number;
  sub?: string;
  warn?: boolean;
  delay?: number;
  sparkline?: number[];
}

function AnimatedNumber({ value, inView }: { value: number; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1200;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(tick);
    };

    requestAnimationFrame(tick);
  }, [inView, value]);

  return <span className="tabular-nums">{count}</span>;
}

export default function DemoMetric({ label, value, sub, warn, delay = 0, sparkline }: DemoMetricProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const numericValue = typeof value === "number" ? value : parseInt(String(value), 10);
  const hasNumber = !isNaN(numericValue);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.16, 1, 0.3, 1] }}
      className="rounded-lg border border-border bg-surface p-3.5"
    >
      <div className="text-[10px] uppercase tracking-[0.1em] text-muted mb-1.5">{label}</div>
      <div className="flex items-baseline gap-1.5 mb-2">
        <span className={`text-[22px] font-light ${warn ? "text-accent" : "text-foreground"}`}>
          {hasNumber ? <AnimatedNumber value={numericValue} inView={inView} /> : value}
        </span>
        {sub && <span className="text-[11px] text-muted">{sub}</span>}
      </div>
      {sparkline && (
        <div className="flex items-end gap-[2px] h-8">
          {sparkline.map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${h}%`,
                backgroundColor: h > 60 ? "rgba(15, 118, 110, 0.25)" : "#e7e5e4",
                borderTop: h > 60 ? "1px solid rgba(15, 118, 110, 0.4)" : "1px solid transparent",
              }}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}
