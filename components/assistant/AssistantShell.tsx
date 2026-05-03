"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Bot, User } from "lucide-react";
import { electionData } from "@/data/electionData";

type Tab = "mirror" | "chat";
type Mode = "page" | "hero";
type Year = "2014" | "2019" | "2024";

type StateYearData = {
  turnout: number;
  margin: number;
  seats: number;
  swing: string;
  split: { voted: number; notVoted: number; invalid: number };
  issueScores: Record<string, number>;
};

const YEARS: Year[] = ["2014", "2019", "2024"];
const STATES = electionData.states.map((state) => state.name);
const ISSUES = ["Employment", "Roads & infra", "Price rise", "Education", "Healthcare", "Farmer welfare", "Clean water", "Women safety"];

const ELECTION_DATA: Record<Year, Record<string, StateYearData>> = {
  "2014": {
    Gujarat: { turnout: 63.7, margin: 8600, seats: 26, swing: "Roads & infra", split: { voted: 64, notVoted: 24, invalid: 12 }, issueScores: { Employment: 75, "Roads & infra": 84, "Price rise": 66, Education: 58, Healthcare: 54, "Farmer welfare": 61, "Clean water": 52, "Women safety": 49 } },
    Kerala: { turnout: 73.2, margin: 2200, seats: 20, swing: "Healthcare", split: { voted: 73, notVoted: 19, invalid: 8 }, issueScores: { Employment: 66, "Roads & infra": 56, "Price rise": 71, Education: 84, Healthcare: 86, "Farmer welfare": 49, "Clean water": 58, "Women safety": 80 } },
    "Uttar Pradesh": { turnout: 58.4, margin: 11100, seats: 80, swing: "Employment", split: { voted: 58, notVoted: 31, invalid: 11 }, issueScores: { Employment: 81, "Roads & infra": 63, "Price rise": 73, Education: 62, Healthcare: 54, "Farmer welfare": 68, "Clean water": 46, "Women safety": 67 } },
    Maharashtra: { turnout: 60.3, margin: 9100, seats: 48, swing: "Farmer welfare", split: { voted: 60, notVoted: 30, invalid: 10 }, issueScores: { Employment: 69, "Roads & infra": 60, "Price rise": 72, Education: 52, Healthcare: 61, "Farmer welfare": 86, "Clean water": 57, "Women safety": 59 } },
    Bihar: { turnout: 56.9, margin: 14200, seats: 40, swing: "Education", split: { voted: 57, notVoted: 33, invalid: 10 }, issueScores: { Employment: 77, "Roads & infra": 61, "Price rise": 66, Education: 84, Healthcare: 58, "Farmer welfare": 63, "Clean water": 54, "Women safety": 57 } },
    "West Bengal": { turnout: 76.0, margin: 3800, seats: 42, swing: "Women safety", split: { voted: 76, notVoted: 17, invalid: 7 }, issueScores: { Employment: 70, "Roads & infra": 60, "Price rise": 71, Education: 69, Healthcare: 62, "Farmer welfare": 54, "Clean water": 50, "Women safety": 84 } },
  },
  "2019": {
    Gujarat: { turnout: 64.4, margin: 8900, seats: 26, swing: "Employment", split: { voted: 64, notVoted: 22, invalid: 14 }, issueScores: { Employment: 80, "Roads & infra": 79, "Price rise": 67, Education: 61, Healthcare: 57, "Farmer welfare": 60, "Clean water": 54, "Women safety": 51 } },
    Kerala: { turnout: 74.5, margin: 1900, seats: 20, swing: "Healthcare", split: { voted: 75, notVoted: 17, invalid: 8 }, issueScores: { Employment: 68, "Roads & infra": 58, "Price rise": 74, Education: 85, Healthcare: 88, "Farmer welfare": 53, "Clean water": 60, "Women safety": 81 } },
    "Uttar Pradesh": { turnout: 59.8, margin: 11700, seats: 80, swing: "Employment", split: { voted: 60, notVoted: 30, invalid: 10 }, issueScores: { Employment: 82, "Roads & infra": 64, "Price rise": 74, Education: 64, Healthcare: 56, "Farmer welfare": 69, "Clean water": 47, "Women safety": 70 } },
    Maharashtra: { turnout: 61.1, margin: 8700, seats: 48, swing: "Farmer welfare", split: { voted: 61, notVoted: 28, invalid: 11 }, issueScores: { Employment: 71, "Roads & infra": 61, "Price rise": 74, Education: 54, Healthcare: 63, "Farmer welfare": 87, "Clean water": 59, "Women safety": 60 } },
    Bihar: { turnout: 57.7, margin: 14900, seats: 40, swing: "Education", split: { voted: 58, notVoted: 32, invalid: 10 }, issueScores: { Employment: 78, "Roads & infra": 62, "Price rise": 67, Education: 85, Healthcare: 59, "Farmer welfare": 64, "Clean water": 55, "Women safety": 58 } },
    "West Bengal": { turnout: 76.7, margin: 3400, seats: 42, swing: "Women safety", split: { voted: 77, notVoted: 16, invalid: 7 }, issueScores: { Employment: 71, "Roads & infra": 61, "Price rise": 73, Education: 70, Healthcare: 64, "Farmer welfare": 54, "Clean water": 50, "Women safety": 85 } },
  },
  "2024": {
    Gujarat: { turnout: 64.1, margin: 9200, seats: 26, swing: "Price rise", split: { voted: 64, notVoted: 20, invalid: 16 }, issueScores: { Employment: 80, "Roads & infra": 73, "Price rise": 88, Education: 64, Healthcare: 59, "Farmer welfare": 57, "Clean water": 58, "Women safety": 51 } },
    Kerala: { turnout: 73.6, margin: 1800, seats: 20, swing: "Healthcare", split: { voted: 74, notVoted: 15, invalid: 11 }, issueScores: { Employment: 70, "Roads & infra": 63, "Price rise": 72, Education: 82, Healthcare: 88, "Farmer welfare": 53, "Clean water": 65, "Women safety": 80 } },
    "Uttar Pradesh": { turnout: 59.2, margin: 12340, seats: 80, swing: "Employment", split: { voted: 59, notVoted: 31, invalid: 10 }, issueScores: { Employment: 82, "Roads & infra": 60, "Price rise": 75, Education: 65, Healthcare: 55, "Farmer welfare": 70, "Clean water": 48, "Women safety": 72 } },
    Maharashtra: { turnout: 61.4, margin: 8210, seats: 48, swing: "Farmer welfare", split: { voted: 61, notVoted: 29, invalid: 10 }, issueScores: { Employment: 70, "Roads & infra": 58, "Price rise": 75, Education: 50, Healthcare: 62, "Farmer welfare": 88, "Clean water": 55, "Women safety": 60 } },
    Bihar: { turnout: 57.3, margin: 15600, seats: 40, swing: "Education", split: { voted: 57, notVoted: 33, invalid: 10 }, issueScores: { Employment: 78, "Roads & infra": 62, "Price rise": 68, Education: 85, Healthcare: 60, "Farmer welfare": 65, "Clean water": 55, "Women safety": 58 } },
    "West Bengal": { turnout: 76.9, margin: 3200, seats: 42, swing: "Women safety", split: { voted: 77, notVoted: 16, invalid: 7 }, issueScores: { Employment: 72, "Roads & infra": 60, "Price rise": 74, Education: 70, Healthcare: 65, "Farmer welfare": 55, "Clean water": 50, "Women safety": 86 } },
  },
};

const CHIPS = ["How to register?", "Documents needed?", "Polling day steps?", "Check my eligibility"];

type ChatMessage = { role: "user" | "assistant"; text: string };

function getDemoReply(rawMessage: string) {
  const message = rawMessage.toLowerCase();

  if (message.includes("register") || message.includes("form 6")) {
    return `1. Open https://voters.eci.gov.in and choose "New registration (Form 6)".
2. Fill personal details, current address, and constituency details exactly as per ID proof.
3. Upload photo + age/address proof, then submit and save your reference number.
4. BLO verification may happen; after approval your EPIC will be generated.
5. Keep Form 8 in mind for future corrections (name, address, or details update).`;
  }

  if (message.includes("document")) {
    return `1. Keep one age proof: Birth certificate / Class 10 marksheet / Passport.
2. Keep one address proof: Aadhaar / utility bill / bank passbook / rental agreement.
3. Keep identity proof and a recent passport-size photo.
4. Names and DOB must match across documents to avoid delays.
5. Apply using Form 6 for new registration and Form 8 for corrections.

Turnout snapshot chart:
UP 58%  ████████████
MH 61%  ████████████▌
WB 77%  ███████████████`;
  }

  if (message.includes("eligib")) {
    return `1. You must be an Indian citizen.
2. You must be 18 years or older on the qualifying date.
3. You must be ordinarily resident of the constituency where you apply.
4. You should not be enrolled as voter in more than one constituency.
5. If details are wrong, submit Form 8 for correction.`;
  }

  if (message.includes("poll") || message.includes("voting day")) {
    return `1. Carry your EPIC (voter ID) or any accepted alternate ID.
2. Reach your assigned polling booth and verify your name in voter list.
3. Polling officer verifies ID, marks finger with indelible ink, and issues slip.
4. Cast vote on EVM and check VVPAT display for confirmation.
5. Exit after confirmation and keep polling slip safely if provided.

Polling day flow:
Check name -> ID verify -> Ink mark -> EVM vote -> VVPAT confirm`;
  }

  if (message.includes("result") || message.includes("winner") || message.includes("won")) {
    return `1. Official result trends and final winners are published by ECI.
2. Use https://voters.eci.gov.in and ECI result pages for latest official numbers.
3. Results are seat-wise and state-wise; margins can change during counting rounds.
4. For analysis, compare turnout, margin, and issue priority by state.

State turnout comparison:
UP 58.4% | Employment
MH 61.2% | Inflation
WB 76.9% | Women safety`;
  }

  return `1. I can help with voter registration, eligibility, documents, polling day, and election results in India.
2. Tell me your state and what you want: registration, documents, eligibility, polling steps, or results.
3. Official portal: https://voters.eci.gov.in`;
}

function renderEasyPoints(text: string) {
  const cleaned = text.replace(/\*\*/g, "").replace(/###/g, "");
  const lines = cleaned
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);
  const points = lines
    .flatMap((line) => line.split(/(?=\d+\.\s)|(?=•\s)|(?=-\s)/g))
    .map((x) => x.replace(/^\d+\.\s*/, "").replace(/^[-•]\s*/, "").trim())
    .filter(Boolean);

  if (points.length <= 1) return <p>{cleaned}</p>;

  return (
    <ol className="space-y-2">
      {points.map((p, i) => (
        <li key={`${p}-${i}`} className="flex gap-2">
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">
            {i + 1}
          </span>
          <span>{p}</span>
        </li>
      ))}
    </ol>
  );
}

function useAnimatedNumber(target: number, key: string, duration = 700) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const from = 0;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(from + (target - from) * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, key, duration]);
  return value;
}

export function AssistantShell({ mode = "page" }: { mode?: Mode }) {
  const [tab, setTab] = useState<Tab>("chat");
  const [year, setYear] = useState<Year>("2024");
  const [stateSel, setStateSel] = useState<string>(STATES[0] ?? "Uttar Pradesh");
  const [issues, setIssues] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [resultPulse, setResultPulse] = useState(false);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const mirrorPanelRef = useRef<HTMLDivElement | null>(null);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", text: "Hello, I am VoteGuide AI. Ask me about voter registration, eligibility, documents, polling day steps, timelines, or election FAQs in India." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const selectedData = useMemo(() => {
    const currentYearData = ELECTION_DATA[year];
    if (currentYearData[stateSel]) return currentYearData[stateSel];

    const fallback = electionData.states.find((state) => state.name === stateSel);
    const turnout = Number.parseFloat((fallback?.turnout ?? "60").replace("%", "")) || 60;
    const swing = fallback?.topIssue ?? "Employment";
    const issueScores = Object.fromEntries(
      ISSUES.map((issue) => [issue, fallback?.issues.includes(issue) ? 82 : 58])
    );

    return {
      turnout,
      margin: 9000,
      seats: 20,
      swing,
      split: { voted: Math.round(turnout), notVoted: Math.max(10, 95 - Math.round(turnout)), invalid: 5 },
      issueScores,
    };
  }, [year, stateSel]);

  const selectedStateInsight = useMemo(
    () => electionData.states.find((state) => state.name === stateSel),
    [stateSel]
  );

  const turnoutComparison = useMemo(() => {
    const rows = electionData.states
      .slice(0, 6)
      .map((state) => ({
        name: state.name,
        value: Number.parseFloat(state.turnout.replace("%", "")) || 60,
        active: state.name === stateSel,
      }));
    if (!rows.some((row) => row.active)) {
      rows[0] = { name: stateSel, value: selectedData.turnout, active: true };
    }
    return rows;
  }, [selectedData.turnout, stateSel]);

  const sortedIssues = useMemo(
    () => ISSUES.map((name) => ({ name, score: selectedData.issueScores[name] ?? 55 })).sort((a, b) => b.score - a.score),
    [selectedData.issueScores]
  );

  const turnoutAnim = useAnimatedNumber(selectedData.turnout, `${year}-${stateSel}-turnout`);
  const marginAnim = useAnimatedNumber(selectedData.margin, `${year}-${stateSel}-margin`);

  const toggleIssue = (issue: string) => {
    setIssues((prev) => {
      if (prev.includes(issue)) return prev.filter((x) => x !== issue);
      if (prev.length >= 3) return prev;
      return [...prev, issue];
    });
  };

  const resetMirror = () => {
    setIssues([]);
    setShowResult(false);
  };

  const sendMessage = async (text?: string) => {
    const message = (text ?? input).trim();
    if (!message || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: message }]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const raw = await response.text();
      const data = raw ? (JSON.parse(raw) as { reply?: string; error?: string }) : {};
      if (!response.ok) throw new Error(data.error || "AI request failed.");

      setMessages((prev) => [...prev, { role: "assistant", text: data.reply || "No response generated." }]);
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", text: getDemoReply(message) }]);
      setError("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!chatScrollRef.current || !chatEndRef.current) return;
    chatEndRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  const shellClass = mode === "hero" ? "w-full max-w-none" : "mx-auto w-full max-w-[1600px]";
  const shellHeight = mode === "hero" ? "h-[620px]" : "min-h-[calc(100vh-9rem)]";
  const panelHeight = mode === "hero" ? "h-[548px]" : "h-[calc(100vh-13rem)] min-h-[560px]";

  return (
    <section className={`${shellClass} ${shellHeight} flex flex-col overflow-visible rounded-[2rem] border border-white/50 bg-white/90 shadow-[0_30px_90px_-36px_rgba(2,6,23,0.6)] backdrop-blur-xl transition-all duration-300`}>
      <header className="flex flex-wrap items-center gap-3 border-b border-slate-200/80 px-4 py-4 sm:px-5">
        <div className="grid h-12 w-12 place-items-center rounded-full bg-emerald-600 text-xl font-semibold text-white shadow-lg shadow-emerald-600/30">✦</div>
        <div className="min-w-0">
          <div className="text-sm font-semibold leading-none text-slate-900">VoteGuide AI</div>
          <div className="mt-1 text-xs text-slate-500">Neutral civic guidance · India {year}</div>
        </div>
        <div className="order-3 w-full overflow-x-auto sm:order-none sm:ml-auto sm:mr-2 sm:w-auto">
          <div className="flex w-max items-center gap-1 rounded-full bg-slate-100 p-1">
            {YEARS.map((y) => (
              <button key={y} onClick={() => setYear(y)} className={`rounded-full px-3 py-1 text-xs font-semibold transition ${year === y ? "bg-slate-900 text-white" : "text-slate-500 hover:bg-white"}`}>{y}</button>
            ))}
          </div>
        </div>
        <div className="order-4 w-full overflow-x-auto sm:order-none sm:w-auto">
          <div className="flex w-max items-center gap-2 rounded-full bg-slate-100 p-1">
            <button onClick={() => setTab("mirror")} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tab === "mirror" ? "bg-emerald-600 text-white shadow" : "text-slate-500"}`}>Civic Mirror</button>
            <button onClick={() => setTab("chat")} className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${tab === "chat" ? "bg-emerald-600 text-white shadow" : "text-slate-500"}`}>Ask AI</button>
          </div>
        </div>
      </header>

      {tab === "mirror" ? (
        <div ref={mirrorPanelRef} className={`${panelHeight} space-y-4 overflow-y-auto overscroll-contain bg-slate-50/90 p-4 sm:p-5`} onWheel={(e) => e.stopPropagation()}>
          <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Step 1 of 3</div>
            <div className="mb-3 text-lg font-semibold text-slate-900">Where are you voting?</div>
            <div className="flex flex-wrap gap-2">
              {STATES.map((s) => (
                <button key={s} onClick={() => { setStateSel(s); setShowResult(false); }} className={`rounded-full border px-3 py-1.5 text-sm transition duration-200 hover:-translate-y-0.5 ${stateSel === s ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-sm" : "border-slate-300 text-slate-600 hover:border-emerald-400 hover:bg-emerald-50/40"}`}>{s}</button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white/70 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-400">Step 2 of 3</div>
            <div className="mb-3 text-lg font-semibold text-slate-900">Pick top issues (up to 3)</div>
            <div className="flex flex-wrap gap-2">
              {ISSUES.map((i) => (
                <button key={i} onClick={() => toggleIssue(i)} className={`rounded-full border px-3 py-1.5 text-sm transition duration-200 hover:-translate-y-0.5 ${issues.includes(i) ? "border-emerald-600 bg-emerald-50 text-emerald-800 shadow-sm" : "border-slate-300 text-slate-600 hover:border-emerald-400 hover:bg-emerald-50/40"}`}>{i}</button>
              ))}
            </div>
            <button
              disabled={issues.length === 0}
              onClick={() => {
                setShowResult(true);
                setResultPulse(true);
                setTimeout(() => {
                  if (mirrorPanelRef.current && resultRef.current) {
                    mirrorPanelRef.current.scrollTo({
                      top: resultRef.current.offsetTop - 12,
                      behavior: "smooth",
                    });
                  }
                }, 120);
                setTimeout(() => setResultPulse(false), 1300);
              }}
              className="mt-4 w-full rounded-xl bg-emerald-600 px-4 py-3 text-base font-semibold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-500 disabled:opacity-50"
            >
              See my civic mirror
            </button>
          </div>

          {showResult ? (
            <div ref={resultRef} className={`animate-fade-up space-y-4 rounded-2xl border bg-white/75 p-4 transition-all duration-500 sm:p-5 ${resultPulse ? "border-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,0.16)]" : "border-slate-200"}`}>
              <div className="flex items-center gap-2 text-2xl font-semibold text-slate-900">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                {stateSel} · {selectedData.seats} Lok Sabha seats
              </div>

              <div className="grid grid-cols-3 gap-2 text-center sm:gap-3">
                <div className="rounded-xl border border-slate-200 bg-white p-3"><div className="text-xs text-slate-500">Voter turnout</div><div className="text-2xl font-bold text-slate-950">{turnoutAnim.toFixed(1)}%</div></div>
                <div className="rounded-xl border border-slate-200 bg-white p-3"><div className="text-xs text-slate-500">Avg win margin</div><div className="text-2xl font-bold text-slate-950">{Math.round(marginAnim).toLocaleString("en-IN")}</div></div>
                <div className="rounded-xl border border-slate-200 bg-white p-3"><div className="text-xs text-slate-400">Your vote impact</div><div className="text-2xl font-bold text-emerald-700">{selectedData.margin < 3000 ? "very high" : selectedData.margin < 7000 ? "high" : "significant"}</div></div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-3">
                <div className="mb-2 text-sm font-semibold text-slate-700">How votes were split last election</div>
                <div className="relative flex h-9 overflow-hidden rounded-lg">
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.18),transparent_40%,rgba(255,255,255,0.14)_62%,transparent)]" />
                  <div style={{ width: `${selectedData.split.voted}%` }} className="grid place-items-center bg-emerald-400 text-xs font-semibold text-emerald-950 transition-all duration-700">{selectedData.split.voted}% voted</div>
                  <div style={{ width: `${selectedData.split.notVoted}%` }} className="grid place-items-center bg-violet-300 text-xs font-semibold text-violet-900 transition-all duration-700">{selectedData.split.notVoted}%</div>
                  <div style={{ width: `${selectedData.split.invalid}%` }} className="grid place-items-center bg-amber-300 text-xs font-semibold text-amber-950 transition-all duration-700">{selectedData.split.invalid}% invalid</div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition duration-200 hover:shadow-md">
                <div className="mb-3 text-sm font-semibold text-slate-700">State turnout vs national average ({year})</div>
                <div className="flex h-40 items-end gap-3">
                  {turnoutComparison.map((bar) => (
                    <div key={bar.name} className="group flex flex-1 flex-col items-center gap-2">
                      <div className="relative flex h-32 w-full items-end rounded-md bg-slate-100/70 px-1">
                        <div className="pointer-events-none absolute -top-11 left-1/2 z-10 -translate-x-1/2 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition duration-150 group-hover:opacity-100">
                          {bar.name}: {bar.value}%
                        </div>
                        <div style={{ height: `${Math.max(12, bar.value)}%` }} className={`relative w-full overflow-hidden rounded-sm transition-all duration-700 ${bar.active ? "bg-emerald-600" : "bg-violet-300"}`}>
                          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.3),transparent_60%)]" />
                        </div>
                      </div>
                      <div className="max-w-[90px] truncate text-[11px] text-slate-500">{bar.name}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] transition duration-200 hover:shadow-md">
                <div className="mb-3 text-sm font-semibold text-slate-700">Issue impact scores — {stateSel}</div>
                <div className="space-y-2">
                  {sortedIssues.map((row) => (
                    <div key={row.name} className="group relative flex items-center gap-3 rounded-md px-1 transition-colors duration-150 hover:bg-slate-50">
                      <div className="pointer-events-none absolute -top-9 left-32 z-10 rounded-lg bg-slate-900 px-2.5 py-1.5 text-[11px] font-medium text-white opacity-0 shadow-lg transition duration-150 group-hover:opacity-100">
                        {row.name} - Impact score: {row.score}
                      </div>
                      <div className="w-28 shrink-0 text-xs text-slate-600">{row.name}</div>
                      <div className="h-3 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div style={{ width: `${row.score}%` }} className={`relative h-full overflow-hidden rounded-full transition-all duration-700 ${row.name === selectedData.swing ? "bg-emerald-500" : issues.includes(row.name) ? "bg-violet-500" : "bg-slate-300"}`}>
                          <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(255,255,255,0.3),transparent_40%,rgba(255,255,255,0.2)_70%,transparent)]" />
                        </div>
                      </div>
                      <div className="w-8 text-right text-xs font-semibold text-slate-500">{row.score}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-200 bg-cyan-50/70 p-4">
                <div className="text-sm font-semibold text-cyan-900">How to read this Civic Mirror</div>
                <ul className="mt-2 space-y-1 text-sm text-cyan-800">
                  <li>1. Vote split bar: shows voted vs did not vote vs invalid/NOTA share.</li>
                  <li>2. Turnout chart: compares your selected state with other states.</li>
                  <li>3. Issue scores: higher bar means stronger election impact in that state.</li>
                  <li>4. Hover on bars to see exact values.</li>
                </ul>
              </div>

              <div>
                <div className="mb-2 text-base font-semibold text-slate-700">Your issues vs what swung this state</div>
                <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
                  {issues.map((i) => (
                    <div key={i} className="flex items-center justify-between px-4 py-3">
                      <div>
                        <div className="text-base font-semibold text-slate-900">{i}</div>
                        <div className="text-sm text-slate-600">{i === selectedData.swing ? "Top swing issue" : "Relevant, not the top swing issue"}</div>
                      </div>
                      <span className="text-sm text-slate-500">tracked</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                <div className="text-xl font-semibold text-emerald-800">{issues.includes(selectedData.swing) ? "Your priorities shaped this election." : "Your issues need more voters who care."}</div>
                <p className="mt-1 text-base leading-7 text-emerald-700">
                  The swing issue in {stateSel} was {selectedData.swing.toLowerCase()}. With turnout at {selectedData.turnout}%, issue salience changes with voter participation.
                </p>
                {selectedStateInsight ? (
                  <p className="mt-2 text-sm leading-6 text-emerald-800">
                    Key issues: {selectedStateInsight.issues.join(", ")}. Estimated electorate: {selectedStateInsight.voters}.
                  </p>
                ) : null}
              </div>

              <div className="flex gap-3">
                <button onClick={() => setTab("chat")} className="rounded-xl bg-emerald-600 px-5 py-3 text-base font-semibold text-white transition hover:bg-emerald-500">Learn what changed</button>
                <button onClick={resetMirror} className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-base font-medium text-slate-700 transition hover:bg-slate-50">Try another state</button>
              </div>
            </div>
          ) : null}
        </div>
      ) : (
        <div className={`flex ${panelHeight} min-h-0 flex-col overscroll-contain bg-slate-50/90`} onWheel={(e) => e.stopPropagation()}>
          <div ref={chatScrollRef} className="min-h-0 flex-1 space-y-4 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
            {messages.map((m, idx) => (
              <div key={`${m.role}-${idx}`} className={`flex animate-fade-up items-start gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                {m.role === "assistant" ? (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                    <Bot size={18} />
                  </span>
                ) : null}
                <div className={`max-w-[88%] rounded-3xl px-4 py-3 text-sm leading-7 sm:max-w-[80%] ${m.role === "user" ? "bg-slate-900 text-white" : "w-full border border-slate-200 bg-white text-slate-900 shadow-sm"}`}>
                  {m.role === "assistant" ? renderEasyPoints(m.text) : m.text}
                </div>
                {m.role === "user" ? (
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-slate-900 text-white">
                    <User size={18} />
                  </span>
                ) : null}
              </div>
            ))}
            {loading ? (
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span>VoteGuide AI is typing</span>
                <span className="inline-flex gap-1">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 [animation-delay:120ms]" />
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 [animation-delay:240ms]" />
                </span>
              </div>
            ) : null}
            <div ref={chatEndRef} />
          </div>

          <div className="flex flex-wrap gap-2 px-4 pb-3 sm:px-5">
            {CHIPS.map((chip) => (
              <button
                key={chip}
                onClick={() => void sendMessage(chip)}
                className={`max-w-full rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-emerald-400 hover:bg-emerald-50 ${
                  mode === "page" ? "px-4 py-2.5 text-sm font-medium" : "px-3 py-2 text-xs font-medium"
                }`}
              >
                {chip}
              </button>
            ))}
          </div>

          {error ? <div className="px-4 pb-2 text-xs text-red-600 sm:px-5">{error}</div> : null}

          <div className="sticky bottom-0 flex items-center gap-2 border-t border-slate-200 bg-white p-3 sm:p-4">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter") void sendMessage(); }}
              placeholder="Ask anything about voting in India..."
              className="min-w-0 h-12 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm outline-none transition focus:border-emerald-400"
            />
            <button onClick={() => void sendMessage()} disabled={loading} className="shrink-0 h-12 rounded-2xl bg-emerald-600 px-5 text-sm font-semibold text-white transition hover:bg-emerald-500 disabled:opacity-50">Send</button>
          </div>
        </div>
      )}
    </section>
  );
}


