"use client";

import { siteConfig } from "@portfolio/content";
import { Bot, Mic, SendHorizonal } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";

import { apiBaseUrl } from "@/lib/config";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export function ChatbotSection() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: `Ask me anything about ${siteConfig.name}'s experience, projects, or strengths.`
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [listening, setListening] = useState(false);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollerRef.current?.scrollTo({ top: scrollerRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();

    if (!question || loading) {
      return;
    }

    setMessages((current) => [...current, { role: "user", content: question }]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch(`${apiBaseUrl}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      });

      const payload = (await response.json()) as { answer?: string; message?: string };
      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to fetch answer right now.");
      }

      setMessages((current) => [...current, { role: "assistant", content: payload.answer ?? "No answer returned." }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong.";
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: `${message} You can still use the contact form below to reach out directly.`
        }
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleVoiceInput() {
    if (typeof window === "undefined") {
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || (window as typeof window & { webkitSpeechRecognition?: typeof window.SpeechRecognition }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: "Voice input is not supported in this browser yet."
        }
      ]);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript;
      if (transcript) {
        setInput(transcript);
      }
    };

    recognition.start();
  }

  return (
    <div className="rounded-[2rem] border border-border/60 bg-card/75 p-6">
      <div className="flex items-center gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
          <Bot className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-display text-2xl text-text">AI Portfolio Concierge</h3>
          <p className="text-sm text-muted">Grounded answers about experience, projects, and what this developer can build.</p>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="mt-6 h-[380px] space-y-4 overflow-y-auto rounded-[1.5rem] border border-border/50 bg-surface/60 p-4"
      >
        {messages.map((message, index) => (
          <div
            key={`${message.role}-${index}`}
            className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-7 ${
              message.role === "assistant"
                ? "bg-card text-text"
                : "ml-auto bg-text text-bg"
            }`}
          >
            {message.content}
          </div>
        ))}
        {loading ? <div className="rounded-2xl bg-card px-4 py-3 text-sm text-muted">Thinking...</div> : null}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask about AI work, architecture, impact, or team fit..."
          className="min-h-12 flex-1 rounded-full border border-border/60 bg-surface/70 px-5 text-sm text-text outline-none ring-0 transition placeholder:text-muted focus:border-accent/60"
        />
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleVoiceInput}
            className={`inline-flex h-12 w-12 items-center justify-center rounded-full border border-border/60 bg-surface/70 text-text transition hover:border-accent/60 hover:text-accent ${
              listening ? "border-accent text-accent" : ""
            }`}
            aria-label="Use voice input"
          >
            <Mic className="h-4 w-4" />
          </button>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-text px-5 text-sm font-medium text-bg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Ask
            <SendHorizonal className="h-4 w-4" />
          </button>
        </div>
      </form>
    </div>
  );
}
