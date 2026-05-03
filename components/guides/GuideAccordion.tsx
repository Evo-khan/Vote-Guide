"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { guideSections } from "@/lib/content";

export function GuideAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {guideSections.map((guide, index) => {
        const Icon = guide.icon;
        const active = open === index;

        return (
          <article
            key={guide.title}
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-950/5"
          >
            <button
              type="button"
              onClick={() => setOpen(active ? -1 : index)}
              className="flex w-full items-start justify-between gap-4 text-left"
            >
              <span className="flex gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Icon size={22} />
                </span>
                <span>
                  <h2 className="text-lg font-semibold text-slate-950">{guide.title}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-700">{guide.summary}</p>
                </span>
              </span>
              <ChevronDown
                className={`mt-2 shrink-0 text-slate-400 transition ${active ? "rotate-180" : ""}`}
                size={20}
              />
            </button>

            <div className={`grid transition-all ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <ul className="mt-5 space-y-3 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-700">
                  {guide.details.map((detail) => (
                    <li key={detail} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
