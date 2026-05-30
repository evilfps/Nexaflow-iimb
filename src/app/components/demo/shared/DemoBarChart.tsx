"use client";

import { motion } from "framer-motion";

interface DemoBarChartProps {
  data: { label: string; value: number; color?: string }[];
  max?: number;
  delay?: number;
  showLabels?: boolean;
  height?: number;
  barWidth?: number;
}

export default function DemoBarChart({
  data,
  max,
  delay = 0,
  showLabels = true,
  height = 120,
  barWidth = 24,
}: DemoBarChartProps) {
  const computedMax = max ?? Math.max(...data.map((d) => d.value)) * 1.1;

  return (
    <div>
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d, i) => {
          const pct = Math.min((d.value / computedMax) * 100, 100);
          const barColor = d.color ?? (pct > 70 ? "rgba(15, 118, 110, 0.35)" : "#e7e5e4");
          const borderColor = d.color ?? (pct > 70 ? "rgba(15, 118, 110, 0.5)" : "#e7e5e4");

          return (
            <div key={d.label} className="flex-1 flex flex-col items-center gap-1.5">
              <span className="text-[10px] text-muted font-mono">{d.value}</span>
              <motion.div
                className="w-full rounded-t-md"
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ duration: 0.5, delay: delay + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  maxWidth: barWidth,
                  backgroundColor: barColor,
                  borderTop: `1px solid ${borderColor}`,
                }}
              />
            </div>
          );
        })}
      </div>
      {showLabels && (
        <div className="flex gap-2 mt-1.5">
          {data.map((d) => (
            <div key={d.label} className="flex-1 text-center text-[9px] text-muted font-mono truncate">
              {d.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
