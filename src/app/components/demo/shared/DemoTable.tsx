"use client";

import { ReactNode } from "react";

interface Column {
  key: string;
  header: string;
  width?: string;
}

interface DemoTableProps {
  columns: Column[];
  rows: Record<string, ReactNode>[];
}

export default function DemoTable({ columns, rows }: DemoTableProps) {
  return (
    <div className="rounded-lg border border-border bg-surface overflow-hidden">
      <div className="grid px-4 py-2.5 border-b border-border text-[10px] uppercase tracking-[0.1em] text-muted font-mono"
        style={{ gridTemplateColumns: columns.map((c) => c.width || "1fr").join(" ") }}
      >
        {columns.map((c) => (
          <span key={c.key}>{c.header}</span>
        ))}
      </div>
      <div>
        {rows.map((row, i) => (
          <div
            key={i}
            className="grid px-4 py-2.5 border-b border-border/60 items-center hover:bg-surface-elevated/50 transition-colors cursor-default"
            style={{ gridTemplateColumns: columns.map((c) => c.width || "1fr").join(" ") }}
          >
            {columns.map((c) => (
              <div key={c.key} className="min-w-0 overflow-hidden text-ellipsis">
                {row[c.key]}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
