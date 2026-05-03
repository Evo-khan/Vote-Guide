import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { AssistantShell } from "@/components/assistant/AssistantShell";
import { ElectionInsights } from "@/components/home/ElectionInsights";
import { QuickFacts } from "@/components/home/QuickFacts";
import { WhyYourVoteMatters } from "@/components/home/WhyYourVoteMatters";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "VoteGuide AI - Simple Election Guidance for India",
};

export default function Home() {
  return (
    <PageShell>
      <section className="relative isolate overflow-hidden">
        <video
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-60"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          style={{
            objectFit: "cover",
            objectPosition: "center center",
            imageRendering: "auto",
            filter: "blur(0px) saturate(1.1) brightness(0.75)",
          }}
        >
          <source src="/videos/homepage-bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 -z-10 bg-slate-950/45" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[1fr_0.95fr] lg:px-8">
          <div className="animate-fade-up text-center lg:text-left">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/90 px-3 py-2 text-sm font-semibold text-emerald-700 shadow-sm dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
              <ShieldCheck size={16} />
              Neutral civic guidance for India
            </div>
            <h1 className="mx-auto mt-6 max-w-4xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:mx-0 lg:text-7xl">
              Understand elections without confusion.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-100 lg:mx-0">
              VoteGuide AI helps citizens understand voter registration, eligibility, required
              documents, election timelines, polling day steps, and FAQs in simple language.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link
                href="/assistant"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 px-7 py-3.5 text-sm font-semibold text-white shadow-xl shadow-emerald-600/25 transition duration-200 hover:scale-[1.015] hover:bg-emerald-500"
              >
                Launch AI Assistant
                <ArrowRight size={17} />
              </Link>
              <Link
                href="/guides"
                className="inline-flex items-center justify-center rounded-full border border-white/40 bg-white/20 px-7 py-3.5 text-sm font-semibold text-white shadow-sm backdrop-blur-sm transition duration-200 hover:scale-[1.015] hover:border-emerald-300"
              >
                Explore voter guides
              </Link>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-slate-100 sm:grid-cols-3">
              {["India-focused", "Step-by-step", "Politically neutral"].map((item) => (
                <div key={item} className="flex items-center justify-center gap-2 lg:justify-start">
                  <CheckCircle2 className="text-emerald-300" size={18} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:120ms]">
            <img
              src="/mascot-bot.svg"
              alt="VoteGuide mascot"
              className="pointer-events-none absolute -left-16 -bottom-10 z-20 hidden h-24 w-24 drop-shadow-[0_16px_24px_rgba(2,6,23,0.35)] lg:block"
            />
            <AssistantShell mode="hero" />
          </div>
        </div>
      </section>
      <QuickFacts />
      <ElectionInsights />
      <WhyYourVoteMatters />
    </PageShell>
  );
}
