"use client";

import { motion } from "framer-motion";

const facts = [
  { label: "Registered voters", value: "900M+" },
  { label: "Polling booths", value: "1M+" },
  { label: "Democracy scale", value: "Largest democracy" },
  { label: "Voting method", value: "Uses EVM machines" },
];

export function QuickFacts() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="grid gap-4 md:grid-cols-2 xl:grid-cols-4"
      >
        {facts.map((fact) => (
          <article
            key={fact.label}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_22px_45px_-30px_rgba(2,6,23,0.85)] backdrop-blur-md transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_28px_55px_-30px_rgba(2,6,23,0.95)]"
          >
            <p className="text-sm text-slate-700">{fact.label}</p>
            <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-950">
              {fact.value}
            </p>
          </article>
        ))}
      </motion.div>
    </section>
  );
}
