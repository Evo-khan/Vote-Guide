"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/assistant", label: "Assistant" },
  { href: "/guides", label: "Guides" },
  { href: "/timeline", label: "Timeline" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [language, setLanguage] = useState<"EN" | "HI">("EN");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.remove("dark");
    window.localStorage.setItem("vg-theme", "light");

    const storedLanguage = window.localStorage.getItem("vg-language");
    if (storedLanguage === "HI") {
      setLanguage("HI");
    }
  }, []);

  const toggleLanguage = () => {
    setLanguage((current) => {
      const next = current === "EN" ? "HI" : "EN";
      window.localStorage.setItem("vg-language", next);
      return next;
    });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" aria-label="VoteGuide AI home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-950 text-white shadow-lg shadow-slate-950/20">
            ✦
          </span>
          <span className="text-lg font-semibold tracking-tight text-slate-950">
            VoteGuide <span className="text-emerald-600">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-slate-200 bg-white/70 p-1 text-sm font-medium text-slate-600 shadow-sm md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2 transition ${
                  active
                    ? "bg-slate-950 text-white shadow-sm"
                    : "hover:bg-slate-100"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleLanguage}
            suppressHydrationWarning
            className="inline-flex h-10 items-center gap-2 rounded-full border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-emerald-300"
            aria-label="Toggle language"
          >
            <Languages size={16} />
            {language}
          </button>
          <Link
            href="/assistant"
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-500"
          >
            Ask AI
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 md:hidden"
          aria-label="Open navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl md:hidden">
          <nav className="grid gap-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-semibold ${
                  pathname === item.href
                    ? "bg-slate-950 text-white"
                    : "text-slate-700"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              suppressHydrationWarning
              className="flex-1 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold"
            >
              Language: {language}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
