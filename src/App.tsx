import { motion } from "framer-motion";
import { useMemo, useState } from "react";

type SegmentKey = "top" | "mid" | "new";

const segmentData: Record<
  SegmentKey,
  {
    label: string;
    revenueShare: number;
    churnRate: number;
    arpu: number;
    ltv: number;
    retentionCurve: number[];
  }
> = {
  top: {
    label: "Top 20% Customers",
    revenueShare: 65,
    churnRate: 32,
    arpu: 810,
    ltv: 6550,
    retentionCurve: [100, 92, 86, 79, 72, 68],
  },
  mid: {
    label: "Mid 50% Customers",
    revenueShare: 28,
    churnRate: 19,
    arpu: 320,
    ltv: 2460,
    retentionCurve: [100, 90, 82, 76, 70, 64],
  },
  new: {
    label: "New Cohorts",
    revenueShare: 7,
    churnRate: 41,
    arpu: 145,
    ltv: 1190,
    retentionCurve: [100, 78, 66, 58, 52, 47],
  },
};

const insights = [
  "Analyzed 75,000+ customer records with SQL to detect churn triggers and revenue drivers.",
  "Built segmentation + cohort analysis revealing top 20% customers generate 65% of revenue at 32% churn.",
  "Developed a Power BI dashboard tracking 10+ KPIs including churn, retention, ARPU, LTV, and cohort movement.",
  "Recommended interventions projected to reduce churn by 12-15% and improve reporting efficiency by 40%.",
];

export default function App() {
  const [activeSegment, setActiveSegment] = useState<SegmentKey>("top");
  const [reductionRate, setReductionRate] = useState(13);

  const selected = segmentData[activeSegment];

  const projection = useMemo(() => {
    const improvedChurn = Math.max(selected.churnRate - reductionRate, 5);
    const retainedCustomers = Math.round((75000 * reductionRate) / 100);
    const recoveredRevenue = retainedCustomers * selected.arpu;
    return { improvedChurn, retainedCustomers, recoveredRevenue };
  }, [reductionRate, selected.arpu, selected.churnRate]);

  const scrollToId = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <section className="relative flex min-h-screen items-end overflow-hidden px-6 pb-16 pt-24 sm:px-10 lg:px-16">
        <img
          src="/images/churn-dashboard.jpg"
          alt="Customer churn and revenue analytics dashboard"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-slate-950/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/35" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-3xl"
        >
          <p className="text-sm tracking-[0.24em] text-cyan-300">CHURN & REVENUE INTELLIGENCE</p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Customer Churn & Revenue Optimization Analysis
          </h1>
          <p className="mt-5 max-w-2xl text-base text-slate-200 sm:text-lg">
            SQL, Python (Pandas), and Power BI workflow designed to uncover churn patterns, prioritize high-value
            segments, and turn retention actions into measurable revenue impact.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={() => scrollToId("interactive")}
              className="bg-cyan-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore Interactive Story
            </button>
            <button
              type="button"
              onClick={() => scrollToId("impact")}
              className="border border-slate-200/70 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Business Impact
            </button>
          </div>
        </motion.div>
      </section>

      <section id="interactive" className="px-6 py-20 sm:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="max-w-5xl"
        >
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Segment Explorer</h2>
          <p className="mt-3 max-w-3xl text-slate-300">
            Switch segments to inspect how revenue concentration, churn risk, and retention behavior shift across the
            customer base.
          </p>
        </motion.div>

        <div className="mt-10 flex flex-wrap gap-3">
          {(Object.keys(segmentData) as SegmentKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveSegment(key)}
              className={`px-4 py-2 text-sm font-medium transition ${
                activeSegment === key
                  ? "bg-cyan-400 text-slate-950"
                  : "border border-slate-700 text-slate-300 hover:border-cyan-300 hover:text-cyan-200"
              }`}
            >
              {segmentData[key].label}
            </button>
          ))}
        </div>

        <motion.div
          key={activeSegment}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.2fr]"
        >
          <div className="space-y-5">
            <Metric label="Revenue Share" value={`${selected.revenueShare}%`} />
            <Metric label="Churn Rate" value={`${selected.churnRate}%`} />
            <Metric label="ARPU" value={`$${selected.arpu.toLocaleString()}`} />
            <Metric label="LTV" value={`$${selected.ltv.toLocaleString()}`} />
          </div>

          <div>
            <p className="text-sm uppercase tracking-[0.16em] text-slate-400">Cohort Retention Curve</p>
            <div className="mt-4 space-y-3">
              {selected.retentionCurve.map((value, index) => (
                <div key={index} className="grid grid-cols-[80px_1fr_44px] items-center gap-3 text-sm">
                  <span className="text-slate-400">Month {index + 1}</span>
                  <div className="h-2 overflow-hidden bg-slate-800">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 0.55, delay: index * 0.05 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                    />
                  </div>
                  <span className="text-slate-300">{value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section id="impact" className="border-t border-slate-800 px-6 py-20 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-semibold text-white sm:text-4xl">Impact Simulator</h2>
            <p className="mt-3 max-w-2xl text-slate-300">
              Model potential churn-reduction outcomes and estimate retained customers plus recovered revenue based on
              current segment economics.
            </p>

            <div className="mt-8">
              <label htmlFor="reduction" className="flex items-center justify-between text-sm text-slate-300">
                <span>Estimated churn reduction</span>
                <span className="font-semibold text-cyan-300">{reductionRate}%</span>
              </label>
              <input
                id="reduction"
                type="range"
                min={8}
                max={20}
                step={1}
                value={reductionRate}
                onChange={(event) => setReductionRate(Number(event.target.value))}
                className="mt-3 w-full accent-cyan-400"
              />
            </div>

            <div className="mt-10 space-y-4 text-slate-200">
              {insights.map((insight) => (
                <p key={insight} className="border-l border-cyan-400/60 pl-4 text-sm leading-relaxed sm:text-base">
                  {insight}
                </p>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55 }}
            className="space-y-7 border border-slate-800 bg-slate-900/45 p-7"
          >
            <Result label="Current churn" value={`${selected.churnRate}%`} />
            <Result label="Projected churn" value={`${projection.improvedChurn}%`} highlight />
            <Result label="Customers retained" value={projection.retainedCustomers.toLocaleString()} />
            <Result label="Recovered revenue" value={`$${projection.recoveredRevenue.toLocaleString()}`} />
            <p className="text-sm text-slate-400">
              Scenario powered by segment-level ARPU and a base of 75,000 customer records.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-slate-800 pb-3">
      <p className="text-xs uppercase tracking-[0.15em] text-slate-400">{label}</p>
      <p className="mt-1 text-3xl font-semibold text-white">{value}</p>
    </div>
  );
}

function Result({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="border-b border-slate-800 pb-4">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-1 text-3xl font-semibold ${highlight ? "text-cyan-300" : "text-white"}`}>{value}</p>
    </div>
  );
}
