"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type VoteCard = {
  title: string;
  short: string;
  full: string;
};

const cards: VoteCard[] = [
  {
    title: "Where your money goes",
    short: "Your vote decides how tax money is used",
    full: "The government decides budgets for roads, education, healthcare, and subsidies.",
  },
  {
    title: "Your future opportunities",
    short: "Policies affect jobs and economy",
    full: "Government decisions impact jobs, startups, economy, and opportunities for youth.",
  },
  {
    title: "Your daily life",
    short: "Decisions affect your everyday life",
    full: "From education systems to public services, elections influence your daily experience.",
  },
  {
    title: "Your voice",
    short: "Not voting means no say",
    full: "If you don’t vote, others decide your future. Voting gives you representation.",
  },
];

export function WhyYourVoteMatters() {
  const [openTitle, setOpenTitle] = useState<string | null>(cards[0]?.title ?? null);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
          Why Your Vote Matters
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Your vote shapes everyday life in India
        </h2>
      </motion.div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {cards.map((card, index) => {
          const isOpen = openTitle === card.title;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: "easeOut" }}
              whileHover={{ scale: 1.015 }}
              onClick={() => setOpenTitle((current) => (current === card.title ? null : card.title))}
              className="cursor-pointer rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-[0_18px_45px_-30px_rgba(2,6,23,0.35)] backdrop-blur-md"
            >
              <h3 className="text-xl font-semibold text-slate-900">{card.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{card.short}</p>

              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-700">
                      {card.full}
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
