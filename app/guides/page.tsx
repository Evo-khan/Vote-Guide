import type { Metadata } from "next";
import { GuideAccordion } from "@/components/guides/GuideAccordion";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "Step-by-step Indian voter guides for registration, documents, polling day, constituency transfer, and first-time voters.",
};

export default function GuidesPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Voter guides"
          title="Process cards that expand when citizens need detail"
          description="Each guide gives a practical overview first, then opens into a checklist voters can follow before using official election services."
        />
        <div className="mt-10">
          <GuideAccordion />
        </div>
      </section>
    </PageShell>
  );
}
