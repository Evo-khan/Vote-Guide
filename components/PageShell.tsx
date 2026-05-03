import type { ReactNode } from "react";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 bg-[radial-gradient(circle_at_18%_6%,rgba(16,185,129,0.22),transparent_34%),radial-gradient(circle_at_84%_18%,rgba(14,165,233,0.15),transparent_30%),linear-gradient(180deg,#f8fbff_0%,#eef4fa_100%)] text-slate-950">
      {children}
    </main>
  );
}
