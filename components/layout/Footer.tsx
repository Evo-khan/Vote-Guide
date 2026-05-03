import Link from "next/link";
import { Vote } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white">
              <Vote size={19} />
            </span>
            <span className="font-semibold tracking-tight text-slate-950">VoteGuide AI</span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-6 text-slate-700">
            Neutral AI guidance for citizens who want to understand election registration, documents,
            timelines, and polling day steps in clear language.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-950">Product</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-700">
            <Link href="/assistant">AI Assistant</Link>
            <Link href="/guides">Guides</Link>
            <Link href="/timeline">Timeline</Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-950">Principles</h3>
          <div className="mt-4 grid gap-3 text-sm text-slate-700">
            <span>Politically neutral</span>
            <span>India-focused</span>
            <span>Plain-language civic support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
