"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const turnoutData = [
  { year: "2014", turnout: 66 },
  { year: "2019", turnout: 67 },
  { year: "2024", turnout: 65 },
];

const comparisonData = [
  { label: "2014", turnout: 66 },
  { label: "2019", turnout: 67 },
  { label: "2024", turnout: 65 },
];

export function ElectionInsights() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 pb-18 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_35px_80px_-45px_rgba(2,6,23,0.95)] backdrop-blur-xl sm:p-8"
      >
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
            Election Insights
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Voter turnout trend at a glance
          </h2>
          <p className="mt-4 text-sm leading-7 text-slate-700">
            Clean visual snapshots for recent election turnout figures.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-slate-200/80 bg-white p-4">
            <p className="mb-3 text-sm font-medium text-slate-700">Turnout over years</p>
            <div className="h-64 w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={turnoutData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                    <XAxis dataKey="year" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis domain={[60, 70]} stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "14px",
                        border: "1px solid rgba(148,163,184,0.25)",
                        backgroundColor: "rgba(2, 6, 23, 0.9)",
                        color: "#f8fafc",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="turnout"
                      stroke="#10b981"
                      strokeWidth={3}
                      dot={{ r: 4, fill: "#10b981" }}
                      activeDot={{ r: 6 }}
                      isAnimationActive
                    />
                  </LineChart>
                </ResponsiveContainer>
              ) : null}
            </div>
          </article>

          <article className="rounded-3xl border border-slate-200/80 bg-white p-4">
            <p className="mb-3 text-sm font-medium text-slate-700">Year-wise comparison</p>
            <div className="h-64 w-full">
              {mounted ? (
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={comparisonData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.25)" />
                    <XAxis dataKey="label" stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <YAxis domain={[60, 70]} stroke="#94a3b8" tickLine={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{
                        borderRadius: "14px",
                        border: "1px solid rgba(148,163,184,0.25)",
                        backgroundColor: "rgba(2, 6, 23, 0.9)",
                        color: "#f8fafc",
                      }}
                    />
                    <Bar dataKey="turnout" fill="#10b981" radius={[10, 10, 0, 0]} isAnimationActive />
                  </BarChart>
                </ResponsiveContainer>
              ) : null}
            </div>
          </article>
        </div>
      </motion.div>
    </section>
  );
}
