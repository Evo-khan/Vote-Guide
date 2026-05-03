import { Send } from "lucide-react";

const quickPrompts = [
  "How do I register to vote?",
  "What documents are needed?",
  "When is polling day?",
  "Check my eligibility",
];

export function FloatingAssistantBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[40] px-3 pb-3 sm:px-6 sm:pb-5">
      <div className="mx-auto flex w-full max-w-7xl items-end gap-3">
        <div className="pointer-events-none hidden h-24 w-24 shrink-0 sm:block sm:h-28 sm:w-28">
          <img
            src="/mascot-bot.svg"
            alt="VoteGuide mascot"
            className="h-full w-full object-contain drop-shadow-[0_16px_24px_rgba(2,6,23,0.35)]"
          />
        </div>

        <section className="pointer-events-auto min-w-0 flex-1 rounded-[1.75rem] border border-white/75 bg-white/92 p-3 shadow-[0_24px_80px_-28px_rgba(2,6,23,0.55)] backdrop-blur-xl">
          <div className="mb-2 text-sm font-medium text-slate-700">
            Hi! I&apos;m VoteGuide AI. How can I help you today?
          </div>

          <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="shrink-0 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <input
              readOnly
              value="Ask about registration, documents, polling day..."
              className="min-w-0 h-11 flex-1 rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-400 outline-none"
            />
            <button
              type="button"
              className="grid h-11 w-14 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
