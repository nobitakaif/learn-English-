"use client";

import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

type PageState = { page: number; text: string; done: boolean };

const PDF_URL =
  "https://proceedings.neurips.cc/paper_files/paper/2017/file/3f5ee243547dee91fbd053c1c4a845aa-Paper.pdf";

export default function PaperSummary() {
  const [pages, setPages] = useState<PageState[]>([]);
  const [total, setTotal] = useState<number | null>(null);
  const [status, setStatus] = useState("Connecting...");
  const [error, setError] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const es = new EventSource(
      `http://localhost:8080/api/loader_pdf/stream?url=${encodeURIComponent(PDF_URL)}`
    );
    const read = (e: Event) => JSON.parse((e as MessageEvent).data);

    es.addEventListener("status", (e) => setStatus(read(e).message));
    es.addEventListener("meta", (e) => setTotal(read(e).total));

    es.addEventListener("page_start", (e) => {
      const { page } = read(e);
      setStatus(`Writing page ${page}...`);
      setPages((prev) => [...prev, { page, text: "", done: false }]);
    });

    es.addEventListener("delta", (e) => {
      const { page, text } = read(e);
      setPages((prev) => prev.map((p) => (p.page === page ? { ...p, text: p.text + text } : p)));
    });

    es.addEventListener("page_done", (e) => {
      const { page } = read(e);
      setPages((prev) => prev.map((p) => (p.page === page ? { ...p, done: true } : p)));
    });

    es.addEventListener("done", () => {
      setFinished(true);
      es.close();            
    });

    es.addEventListener("fail", (e) => {
      setError(read(e).message);
      es.close();
    });

    es.onerror = () => {
      if (es.readyState === EventSource.CLOSED) return;
      setError("The connection was lost. Please try again.");
      es.close();
    };

    return () => es.close(); 
  }, []);

  return (
    <div className="mx-auto flex max-w-full flex-col gap-6 p-10">
      {!finished && !error && (
        <p className="text-sm opacity-70">
          {status}
          {total ? ` (${pages.filter((p) => p.done).length}/${total} pages done)` : ""}
        </p>
      )}
      {error && <p className="text-red-500">{error}</p>}

      {pages.map((p) => (
        <section key={p.page} className="rounded-2xl border p-6">
          <h2 className="mb-3 text-sm font-bold uppercase tracking-wide opacity-60">Page {p.page}</h2>
          <div className="space-y-3 leading-relaxed">
            <ReactMarkdown>{p.text}</ReactMarkdown>
            {!p.done && <span className="inline-block h-4 w-2 animate-pulse bg-current align-middle" />}
          </div>
        </section>
      ))}
    </div>
  );
}