"use client";

import { motion } from "framer-motion";

interface DemoLineChartProps {
  data: number[];
  labels: string[];
  color?: string;
  height?: number;
  delay?: number;
}

export default function DemoLineChart({
  data,
  labels,
  color = "rgba(15, 118, 110, 0.6)",
  height = 100,
  delay = 0,
}: DemoLineChartProps) {
  const max = Math.max(...data) * 1.15;
  const min = Math.min(...data) * 0.85;
  const range = max - min;
  const width = 100;
  const step = width / (data.length - 1);

  const points = data.map((v, i) => {
    const x = i * step;
    const y = 100 - ((v - min) / range) * 100;
    return `${x},${y}`;
  }).join(" ");

  const areaPoints = `0,100 ${points} ${width},100`;

  return (
    <div>
      <svg viewBox={`0 0 100 100`} className="w-full" style={{ height }} preserveAspectRatio="none">
        <defs>
          <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.3" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d={`M${areaPoints}Z`}
          fill="url(#lineGradient)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay }}
        />
        <motion.polyline
          points={points}
          fill="none"
          stroke={color}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.2, delay, ease: "easeInOut" }}
        />
        {data.map((v, i) => {
          const x = i * step;
          const y = 100 - ((v - min) / range) * 100;
          return (
            <motion.circle
              key={i}
              cx={x}
              cy={y}
              r="2.5"
              fill="#ffffff"
              stroke={color}
              strokeWidth="1.5"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: delay + 0.8 + i * 0.05 }}
            />
          );
        })}
      </svg>
      <div className="flex justify-between mt-1.5">
        {labels.map((l) => (
          <span key={l} className="text-[9px] text-muted font-mono">{l}</span>
        ))}
      </div>
    </div>
  );
}
