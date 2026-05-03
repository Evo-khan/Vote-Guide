import type { Metadata } from "next";
import { AssistantShell } from "@/components/assistant/AssistantShell";
import { PageShell } from "@/components/PageShell";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "AI Assistant",
  description:
    "Chat with VoteGuide AI for neutral, India-focused election process guidance.",
};

export default function AssistantPage() {
  return (
    <PageShell>
      <section className="mx-auto w-full max-w-[1600px] px-3 py-6 sm:px-6 sm:py-10 lg:px-8">
        <SectionHeading
          eyebrow="AI assistant"
          title="Ask election questions in plain language"
          description="Use the assistant for voter registration, eligibility, document readiness, constituency transfer, polling day steps, and common election FAQs."
        />
        <div className="mt-6 sm:mt-8">
          <AssistantShell />
        </div>
      </section>
    </PageShell>
  );
}
