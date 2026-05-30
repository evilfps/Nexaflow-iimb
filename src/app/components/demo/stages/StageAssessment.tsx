"use client";

import { motion } from "framer-motion";
import { AlertTriangle, MapPin, Users, Route } from "lucide-react";
import DemoCard from "../shared/DemoCard";
import DemoMetric from "../shared/DemoMetric";
import DemoDonut from "../shared/DemoDonut";
import DemoBarChart from "../shared/DemoBarChart";
import DemoTable from "../shared/DemoTable";

const regionData = [
  { label: "CN", value: 72 },
  { label: "TW", value: 45 },
  { label: "DE", value: 28 },
  { label: "IN", value: 22 },
  { label: "MX", value: 18 },
  { label: "VN", value: 12 },
];

const supplierRows = [
  { name: "Shenzhen Component Co.", region: "CN", tier: "Tier 1", risk: 78, status: <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 border border-red-100">critical</span> },
  { name: "Global Logistics Partners", region: "DE", tier: "Tier 1", risk: 34, status: <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">normal</span> },
  { name: "Taiwan Semiconductor Ltd", region: "TW", tier: "Tier 1", risk: 62, status: <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-100">watch</span> },
  { name: "Bengaluru Fabricators", region: "IN", tier: "Tier 2", risk: 28, status: <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">normal</span> },
  { name: "Mexican Assembly SA", region: "MX", tier: "Tier 2", risk: 45, status: <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 border border-amber-100">watch</span> },
];

const tableColumns = [
  { key: "name", header: "Supplier", width: "1fr" },
  { key: "region", header: "Region", width: "60px" },
  { key: "tier", header: "Tier", width: "60px" },
  { key: "risk", header: "Risk", width: "50px" },
  { key: "status", header: "Status", width: "80px" },
];

export default function StageAssessment() {
  return (
    <div className="space-y-4">
      {/* Metric Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <DemoMetric label="Risk Score" value={72} sub="/100" warn delay={0} sparkline={[28, 42, 35, 58, 48, 72, 55, 68]} />
        <DemoMetric label="Suppliers" value={47} sub="mapped" delay={0.05} sparkline={[20, 25, 30, 35, 40, 42, 45, 47]} />
        <DemoMetric label="Regions" value={12} sub="covered" delay={0.1} sparkline={[3, 4, 5, 6, 7, 8, 10, 12]} />
        <DemoMetric label="Coverage" value={94} sub="%" delay={0.15} sparkline={[60, 65, 70, 78, 82, 88, 91, 94]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main: Table + Chart */}
        <div className="lg:col-span-2 space-y-4">
          <DemoCard delay={0.1} title="Supplier Concentration" action={<span className="text-[10px] text-accent font-mono bg-accent-light px-2 py-0.5 rounded">LIVE</span>}>
            <DemoTable columns={tableColumns} rows={supplierRows} />
          </DemoCard>

          <DemoCard delay={0.2} title="Geographic Concentration">
            <DemoBarChart
              data={regionData}
              delay={0.3}
              height={140}
            />
            <div className="mt-3 flex items-center gap-2 text-[10px] text-muted">
              <span className="w-2 h-2 rounded-sm bg-accent/25 border border-accent/40" />
              <span>High concentration risk</span>
            </div>
          </DemoCard>
        </div>

        {/* Right column on desktop (this is inside main, right panel is separate) */}
        <div className="space-y-4">
          <DemoCard delay={0.15} title="Risk Score">
            <div className="flex items-center justify-center py-2">
              <DemoDonut value={72} delay={0.3} size={100} stroke={10} />
            </div>
            <div className="text-center mt-2">
              <div className="text-[12px] text-accent font-medium">High Risk</div>
              <div className="text-[11px] text-muted">72% dependency on one region</div>
            </div>
          </DemoCard>

          <DemoCard delay={0.25} title="Vulnerability Analysis">
            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[12px] text-foreground">Single Point of Failure</div>
                  <div className="text-[11px] text-muted">2 Tier-1 suppliers in high-risk regions</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-muted flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[12px] text-foreground">Geographic Clustering</div>
                  <div className="text-[11px] text-muted">East Asia = 68% of supply volume</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Route className="w-4 h-4 text-muted flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[12px] text-foreground">Route Redundancy</div>
                  <div className="text-[11px] text-muted">3 of 8 routes lack alternatives</div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-muted flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-[12px] text-foreground">Tier Concentration</div>
                  <div className="text-[11px] text-muted">60% volume from Tier 1 suppliers</div>
                </div>
              </div>
            </div>
          </DemoCard>
        </div>
      </div>

      {/* Insight Banner */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="rounded-lg border border-accent/20 bg-accent-light p-4 flex items-start gap-3"
      >
        <AlertTriangle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
        <div>
          <div className="text-[13px] font-medium text-accent">Your supply chain is 72% dependent on one region.</div>
          <div className="text-[12px] text-muted mt-1">
            NexaFlow identified 3 single points of failure and recommends diversifying 2 Tier-1 suppliers.
          </div>
        </div>
      </motion.div>
    </div>
  );
}
