"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Bot, Loader2, RefreshCcw, Send, Sparkles, User } from "lucide-react";
import { suggestedPrompts } from "@/lib/content";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

const initialMessages: Message[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello, I am VoteGuide AI. Ask me about voter registration, eligibility, documents, polling day steps, timelines, or election FAQs in India.",
  },
];

export function ChatInterface({ preview = false }: { preview?: boolean }) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, loading]);

  const sendMessage = async (text?: string) => {
    const message = (text ?? input).trim();
    if (!message || loading) return;

    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    setMessages((current) => [...current, userMessage]);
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
      let data: { reply?: string; error?: string } = {};

      try {
        data = raw ? (JSON.parse(raw) as { reply?: string; error?: string }) : {};
      } catch {
        const statusLabel = response.status ? ` (${response.status})` : "";
        throw new Error(
          `VoteGuide AI backend returned HTML instead of JSON${statusLabel}. Check that /api/chat is available and the app is running with server routes.`
        );
      }

      if (!response.ok) {
        throw new Error(data.error || "VoteGuide AI could not answer right now.");
      }

      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: data.reply || "I could not generate a response. Please try again.",
        },
      ]);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Something went wrong while contacting VoteGuide AI.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void sendMessage();
  };

  return (
    <section className="overflow-hidden rounded-[2rem] border border-white/30 bg-white/85 shadow-[0_30px_80px_-35px_rgba(2,6,23,0.65)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/45">
      <div className="flex items-center justify-between border-b border-slate-200/70 bg-slate-50/75 px-4 py-3 dark:border-white/10 dark:bg-white/5 sm:px-5">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
            <Sparkles size={18} />
          </span>
          <div>
            <h2 className="text-sm font-semibold text-slate-950 dark:text-white">VoteGuide AI Assistant</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">Neutral India-focused civic guidance</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setMessages(initialMessages);
            setError("");
          }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition duration-200 hover:scale-[1.02] hover:border-emerald-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
        >
          <RefreshCcw size={14} />
          Clear
        </button>
      </div>

      <div
        ref={scrollRef}
        className={`${preview ? "h-[360px]" : "h-[52vh] min-h-[420px]"} space-y-4 overflow-y-auto px-4 py-5 sm:px-5`}
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {message.role === "assistant" ? (
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
                <Bot size={16} />
              </span>
            ) : null}
            <div
              className={`max-w-[85%] rounded-3xl px-4 py-3 text-sm leading-6 shadow-sm ${
                message.role === "user"
                  ? "bg-slate-950 text-white shadow-slate-950/25 dark:bg-white dark:text-slate-950"
                  : "border border-slate-200/70 bg-slate-100/95 text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200"
              }`}
            >
              {message.content}
            </div>
            {message.role === "user" ? (
              <span className="mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-950 text-white dark:bg-white dark:text-slate-950">
                <User size={16} />
              </span>
            ) : null}
          </div>
        ))}

        {loading ? (
          <div className="flex gap-3">
            <span className="mt-1 grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300">
              <Bot size={16} />
            </span>
            <div className="space-y-2 rounded-3xl border border-slate-200/70 bg-slate-100/95 px-4 py-3 text-sm text-slate-600 dark:border-white/10 dark:bg-white/10 dark:text-slate-300">
              <p className="font-medium">VoteGuide AI is thinking...</p>
              <div className="h-2.5 w-44 animate-pulse rounded-full bg-slate-300 dark:bg-white/20" />
            </div>
          </div>
        ) : null}
      </div>

      <div className="border-t border-slate-200 p-4 dark:border-white/10 sm:p-5">
        {error ? (
            <div className="mb-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-400/20 dark:bg-red-500/10 dark:text-red-200">
              {error}
            </div>
          ) : null}

        <div className="mb-3 flex gap-2 overflow-x-auto pb-1">
          {suggestedPrompts.slice(0, preview ? 3 : suggestedPrompts.length).map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => void sendMessage(prompt)}
              className="shrink-0 rounded-full border border-slate-200/80 bg-slate-50/95 px-3 py-2 text-xs font-medium text-slate-600 transition duration-200 hover:-translate-y-0.5 hover:border-emerald-300 hover:bg-emerald-50 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-emerald-400/10"
            >
              {prompt}
            </button>
          ))}
        </div>

        <form onSubmit={onSubmit} className="flex gap-2">
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about registration, documents, polling day..."
            className="min-w-0 flex-1 rounded-2xl border border-slate-200/80 bg-white/95 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-white/10 dark:bg-white/5 dark:text-white dark:focus:ring-emerald-400/10"
          />
          <button
            type="submit"
            disabled={loading}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/20 transition duration-200 hover:scale-[1.03] hover:bg-emerald-500 disabled:cursor-not-allowed disabled:opacity-70"
            aria-label="Send message"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
          </button>
        </form>
      </div>
    </section>
  );
}
