import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";
import { TimelineExplorer } from "@/components/timeline/TimelineExplorer";

export const metadata: Metadata = {
  title: "Election Timeline",
  description:
    "Interactive timeline explaining registration, nomination, campaigning, voting day, counting, and results.",
};

export default function TimelinePage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Election timeline"
          title="Follow the democratic process from registration to results"
          description="A clear phase-by-phase model that helps citizens understand what happens before, during, and after voting day."
        />
        <div className="mt-10">
          <TimelineExplorer />
        </div>
      </section>
    </PageShell>
  );
}
