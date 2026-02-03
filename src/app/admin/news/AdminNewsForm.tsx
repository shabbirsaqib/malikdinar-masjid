"use client";

import { useState } from "react";
import type { NewsItem } from "@/data/news";

function escapeForTsString(str: string): string {
  return str
    .replace(/\\/g, "\\\\")
    .replace(/"/g, '\\"')
    .replace(/\r/g, "")
    .replace(/\n/g, "\\n");
}

function formatItemForTs(item: NewsItem): string {
  const bodyLine = item.body
    ? `,\n    body: "${escapeForTsString(item.body)}"`
    : "";
  return `  {
    id: "${item.id}",
    title: "${escapeForTsString(item.title)}",
    date: "${item.date}",
    excerpt: "${escapeForTsString(item.excerpt)}"${bodyLine}
  },`;
}

export default function AdminNewsForm() {
  const today = new Date().toISOString().slice(0, 10);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState(today);
  const [excerpt, setExcerpt] = useState("");
  const [body, setBody] = useState("");
  const [generated, setGenerated] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const id = String(Date.now());
    const item: NewsItem = {
      id,
      title: title.trim(),
      date: date.trim(),
      excerpt: excerpt.trim(),
      body: body.trim() || undefined,
    };
    const code = formatItemForTs(item);
    const fullBlock = `// Add this at the TOP of newsList array in src/data/news.ts (after the opening [)
${code}`;
    setGenerated(fullBlock);
  }

  async function handleCopy() {
    if (!generated) return;
    await navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function handleReset() {
    setGenerated(null);
    setTitle("");
    setDate(new Date().toISOString().slice(0, 10));
    setExcerpt("");
    setBody("");
  }

  return (
    <section className="rounded-xl border border-primary-dark/20 bg-primary-light/10 p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-gray-900">Publish new news</h2>
      <p className="mt-1 text-sm text-gray-600">
        Fill the form, then copy the code and add it to <code className="rounded bg-white px-1 py-0.5 text-xs">src/data/news.ts</code> at the top of <code className="rounded bg-white px-1 py-0.5 text-xs">newsList</code> array. Redeploy to see on the site.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-dark focus:outline-none focus:ring-1 focus:ring-primary-dark"
            placeholder="e.g. Ramadan 2026 — save the dates"
          />
        </div>
        <div>
          <label htmlFor="date" className="block text-sm font-medium text-gray-700">Date</label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-dark focus:outline-none focus:ring-1 focus:ring-primary-dark"
          />
        </div>
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700">Excerpt (short summary)</label>
          <textarea
            id="excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            required
            rows={2}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-dark focus:outline-none focus:ring-1 focus:ring-primary-dark"
            placeholder="One or two sentences for the home page and list."
          />
        </div>
        <div>
          <label htmlFor="body" className="block text-sm font-medium text-gray-700">Body (optional, full text)</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-primary-dark focus:outline-none focus:ring-1 focus:ring-primary-dark"
            placeholder="Full news text for the /news page."
          />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="submit"
            className="rounded-lg bg-primary-dark px-4 py-2 text-sm font-medium text-white hover:bg-primary-dark/90"
          >
            Generate code
          </button>
          {generated && (
            <>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                {copied ? "Copied!" : "Copy code"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Add another
              </button>
            </>
          )}
        </div>
      </form>
      {generated && (
        <div className="mt-6">
          <p className="text-sm font-medium text-gray-700">Add this to src/data/news.ts (top of newsList array):</p>
          <pre className="mt-2 max-h-64 overflow-auto rounded-lg border border-gray-200 bg-gray-900 p-4 text-left text-xs text-gray-100">
            {generated}
          </pre>
        </div>
      )}
    </section>
  );
}
