"use client";

import { useState } from "react";
import { timelineSteps } from "@/lib/content";

export function TimelineExplorer() {
  const [active, setActive] = useState(0);
  const current = timelineSteps[active];
  const CurrentIcon = current.icon;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-950/5 dark:border-white/10 dark:bg-white/5">
        <div className="grid gap-2">
          {timelineSteps.map((step, index) => {
            const Icon = step.icon;
            const selected = index === active;

            return (
              <button
                key={step.title}
                type="button"
                onClick={() => setActive(index)}
                className={`flex items-center gap-4 rounded-2xl p-4 text-left transition ${
                  selected
                    ? "bg-slate-950 text-white shadow-lg shadow-slate-950/15 dark:bg-white dark:text-slate-950"
                    : "hover:bg-slate-100 dark:hover:bg-white/10"
                }`}
              >
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${
                    selected
                      ? "bg-white/15 dark:bg-slate-950/10"
                      : "bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300"
                  }`}
                >
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-semibold">{step.title}</span>
                  <span className={`mt-1 block text-xs ${selected ? "opacity-80" : "text-slate-500 dark:text-slate-400"}`}>
                    {step.period}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20 dark:border-white/10">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-sky-400 to-amber-300" />
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-emerald-300">
            <CurrentIcon size={25} />
          </span>
          <div>
            <p className="text-sm font-medium text-emerald-300">{current.period}</p>
            <h2 className="text-3xl font-semibold tracking-tight">{current.title}</h2>
          </div>
        </div>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">{current.description}</p>

        <div className="mt-10">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            <span>Process</span>
            <span>{active + 1} / {timelineSteps.length}</span>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${((active + 1) / timelineSteps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
