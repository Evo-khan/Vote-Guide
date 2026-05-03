import type { Metadata } from "next";
import { Landmark, ShieldCheck, Sparkles } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn the mission behind VoteGuide AI and how it helps citizens understand elections in simple language.",
};

export default function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Mission"
          title="Make election participation easier to understand"
          description="VoteGuide AI is a civic guidance product for citizens who want reliable process explanations without political persuasion or complicated language."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Neutral by design",
              copy: "The assistant is built to explain how elections work, not to influence voting choices.",
            },
            {
              icon: Landmark,
              title: "India-focused",
              copy: "Guidance centers on Indian voter registration, electoral rolls, documents, polling stations, and election phases.",
            },
            {
              icon: Sparkles,
              title: "Simple language",
              copy: "Complex procedures are converted into steps, checklists, and practical next actions.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/5"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-700">
                  <Icon size={22} />
                </span>
                <h2 className="mt-5 text-lg font-semibold text-slate-950">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-700">{item.copy}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-950/5 sm:p-8">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
            Product explanation
          </h2>
          <p className="mt-4 text-base leading-8 text-slate-700">
            VoteGuide AI combines a modern Next.js interface with a Gemini-powered API route.
            The frontend gives citizens structured guides, timeline context, suggested prompts,
            dark mode, and responsive navigation. The backend uses a system prompt that keeps
            answers neutral, helpful, India-focused, step-by-step, and easy to understand.
          </p>
          <p className="mt-4 text-base leading-8 text-slate-700">
            It should be treated as an educational assistant. For final dates, form availability,
            constituency status, and official records, users should verify with the Election
            Commission of India or their state election office.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
