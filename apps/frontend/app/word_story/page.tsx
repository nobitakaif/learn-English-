"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import { AnimatePresence, motion } from "motion/react";
import { useWordMeaningStore } from "@/zustand/words";

const API = `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080"}/api/word_story`;
const MAX_WORDS = 15;
const VALID = /^[A-Za-z][A-Za-z' \-]{0,37}$/; // same rule as the backend

type WordUsage = { word: string; meaning: string; when_to_use: string; example: string };
type Story = { title: string; story: string; words: WordUsage[]; missing_words: string[] };

const LOADING_STEPS = [
  "Thinking of a story...",
  "Placing your words in real-life situations...",
  "Writing the story...",
  "Checking that every word is used...",
];

const EXAMPLES = ["ephemeral", "meticulous", "ameliorate", "give up"];


function parseWords(raw: string, current: string[]) {
  const next = [...current];
  let error: string | null = null;

  const parts = raw
    .split(/[,\n]+/)
    .map((w) => w.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  for (const p of parts) {
    if (!VALID.test(p)) {
      error = `"${p.slice(0, 20)}" is not a valid word. Use letters only.`;
      continue;
    }
    if (next.some((w) => w.toLowerCase() === p.toLowerCase())) continue;
    if (next.length >= MAX_WORDS) {
      error = `You can add up to ${MAX_WORDS} words.`;
      break;
    }
    next.push(p);
  }
  return { words: next, error };
}


function Highlight({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <mark key={i} className="rounded bg-highlight px-1 font-semibold text-foreground">
            {part}
          </mark>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

function errorMessage(e: unknown): string {
  if (axios.isAxiosError(e)) {
    if (e.code === "ERR_CANCELED") return "";
    if (!e.response) return "Cannot reach the server. Check that the backend is running.";
    const detail = e.response.data?.detail;
    if (typeof detail === "string") return detail;
    if (e.response.status === 422) return "Please check your words and try again.";
  }
  return "Something went wrong. Please try again.";
}

export default function StoryBuilder() {
  const [words, setWords] = useState<string[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Story | null>(null);
  const [copied, setCopied] = useState(false);

  const abortRef = useRef<AbortController | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const saved = useWordMeaningStore((s) => s.word);
  const savedWords = useMemo(
    () => [...new Set(saved.map((w) => w.text))],   // removes duplicates
    [saved]
  );
  
  const prefilled = useRef(false);

  useEffect(() => {
    if (prefilled.current || savedWords.length === 0) return;
    prefilled.current = true;
    const { words: initial } = parseWords(savedWords.slice(0, 30).join("\n"), []);
    setWords(initial);
  }, [savedWords]);
  
    function toggleSaved(w: string) {
      const selected = words.some((x) => x.toLowerCase() === w.toLowerCase());
      if (selected) {
        setWords(words.filter((x) => x.toLowerCase() !== w.toLowerCase()));
        setError(null);
      } else {
        const parsed = parseWords(w, words);   // checks the limit and the letters-only rule
        setWords(parsed.words);
        setError(parsed.error);
      }
    }
  
  useEffect(() => {
    if (!loading) return;
    setStep(0);
    const id = setInterval(() => setStep((s) => Math.min(s + 1, LOADING_STEPS.length - 1)), 6000);
    return () => clearInterval(id);
  }, [loading]);

  
  useEffect(() => () => abortRef.current?.abort(), []);

  
  useEffect(() => {
    if (result) resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [result]);

  function commit(raw: string) {
    const parsed = parseWords(raw, words);
    setWords(parsed.words);
    setError(parsed.error);
    setInput("");
    return parsed.words;
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if ((e.key === "Enter" || e.key === ",") && input.trim()) {
      e.preventDefault();
      commit(input);
    } else if (e.key === "Backspace" && !input && words.length) {
      setWords(words.slice(0, -1));
    }
  }

  async function generate() {
    if (loading) return;
    const list = input.trim() ? commit(input) : words; 
    if (!list.length) {
      setError("Add at least one word.");
      return;
    }

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await axios.post<Story>(
        API,
        { words: list },
        { signal: controller.signal, timeout: 3 * 60 * 1000 }
      );
      setResult(res.data);
    } catch (e) {
      const msg = errorMessage(e);
      if (msg) setError(msg);
    } finally {
      if (abortRef.current === controller) setLoading(false);
    }
  }

  async function copyStory() {
    if (!result) return;
    await navigator.clipboard.writeText(`${result.title}\n\n${result.story.replaceAll("**", "")}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-5 py-12">
      {/* header */}
      <header className="flex flex-col gap-3">
        <span className="w-fit rounded-lg bg-foreground px-3 py-1 text-sm font-semibold text-highlight">
          WORD STORY
        </span>
        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl">
          Learn new words inside a <span className="text-primary">real story.</span>
        </h1>
        <p className="max-w-2xl text-lg text-foreground/70">
          Add the words you want to learn. We write a story that uses all of them, so you can see
          when and where to use each one in real life.
        </p>
      </header>

      {/* input card */}
      <section className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-lg">
        <label htmlFor="word-input" className="font-semibold">
          Your words <span className="font-normal opacity-60">({words.length}/{MAX_WORDS})</span>
        </label>

        <div
          onClick={() => document.getElementById("word-input")?.focus()}
          className="flex min-h-14 cursor-text flex-wrap items-center gap-2 rounded-2xl border-2 border-secondary bg-background p-3 focus-within:border-primary"
        >
          <AnimatePresence initial={false}>
            {words.map((w) => (
              <motion.span
                key={w}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center gap-1 rounded-full bg-foreground py-1 pl-4 pr-2 font-semibold text-background"
              >
                {w}
                <button
                  type="button"
                  aria-label={`Remove ${w}`}
                  onClick={() => setWords(words.filter((x) => x !== w))}
                  className="flex size-6 items-center justify-center rounded-full text-lg leading-none hover:bg-white/20"
                >
                  ×
                </button>
              </motion.span>
            ))}
          </AnimatePresence>

          <input
            id="word-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            onPaste={(e) => {
              const text = e.clipboardData.getData("text");
              if (/[,\n]/.test(text)) {
                e.preventDefault();
                commit(text);
              }
            }}
            placeholder={words.length ? "Add another word..." : "Type a word and press Enter"}
            disabled={loading}
            className="min-w-40 flex-1 bg-transparent py-1 text-lg outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="opacity-60">Try:</span>
          {EXAMPLES.map((w) => (
            <button
              key={w}
              type="button"
              disabled={loading}
              onClick={() => commit(w)}
              className="rounded-full bg-secondary px-3 py-1 font-medium transition-colors hover:bg-secondary/70"
            >
              + {w}
            </button>
          ))}
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-100 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={generate}
            disabled={loading}
            className="rounded-full bg-foreground px-8 py-3 text-lg font-bold text-background transition-opacity disabled:opacity-60"
          >
            {loading ? "Writing..." : "Create my story"}
          </button>
          {words.length > 0 && !loading && (
            <button type="button" onClick={() => { setWords([]); setError(null); }} className="text-sm font-medium underline opacity-70">
              Clear all
            </button>
          )}
        </div>
      </section>

      {/* loading */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
            className="flex flex-col items-center gap-5 rounded-3xl bg-white p-10 text-center shadow-lg"
          >
            <div className="flex gap-2">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-4 rounded-full bg-primary"
                  animate={{ y: [0, -12, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
            <p className="text-lg font-semibold">{LOADING_STEPS[step]}</p>
            <p className="text-sm opacity-60">This usually takes 15 to 40 seconds.</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* result */}
      {result && !loading && (
        <motion.div
          ref={resultRef}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex scroll-mt-8 flex-col gap-8"
        >
          {result.missing_words.length > 0 && (
            <p className="rounded-xl bg-highlight/40 px-4 py-3 text-sm font-medium">
              The story may not use: {result.missing_words.join(", ")}. Try again to include them.
            </p>
          )}

          <article className="flex flex-col gap-5 rounded-3xl bg-white p-8 shadow-lg">
            <h2 className="text-3xl font-extrabold">{result.title}</h2>
            <div className="flex flex-col gap-4 text-lg leading-relaxed">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <p>{children}</p>,
                  strong: ({ children }) => (
                    <mark className="rounded bg-highlight px-1.5 font-bold text-foreground">{children}</mark>
                  ),
                }}
              >
                {result.story}
              </ReactMarkdown>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" onClick={copyStory} className="rounded-full bg-secondary px-5 py-2 font-semibold">
                {copied ? "Copied!" : "Copy story"}
              </button>
              <button
                type="button"
                onClick={() => { setResult(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="rounded-full border-2 border-foreground px-5 py-2 font-semibold"
              >
                Write another story
              </button>
            </div>
          </article>

          <section className="flex flex-col gap-4">
            <h3 className="text-2xl font-extrabold">How to use each word</h3>
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {result.words.map((w) => (
                <motion.div
                  key={w.word}
                  variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
                  className="flex flex-col gap-3 rounded-3xl bg-foreground p-6 text-background"
                >
                  <h4 className="text-2xl font-extrabold text-highlight">{w.word}</h4>
                  {w.meaning && <p className="text-lg font-medium">{w.meaning}</p>}
                  {w.when_to_use && (
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest opacity-60">When to use it</p>
                      <p className="opacity-90">{w.when_to_use}</p>
                    </div>
                  )}
                  {w.example && (
                    <div className="rounded-2xl bg-white/10 p-4">
                      <p className="mb-1 text-xs font-bold uppercase tracking-widest opacity-60">In the story</p>
                      <p className="italic leading-relaxed">
                        <Highlight text={w.example} />
                      </p>
                    </div>
                  )}
                </motion.div>
              ))}
            </motion.div>
          </section>
        </motion.div>
      )}
    </main>
  );
}