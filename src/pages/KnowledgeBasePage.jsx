import React, { useState, useEffect } from "react";
import { Search, RefreshCw, ScanSearch } from "lucide-react";
import { KB_ARTICLES } from "../data/mockData";
import { ConfidenceBar } from "../components/ui";

export function KnowledgeBasePage({ t, dark }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(KB_ARTICLES.map((a) => ({ ...a, relevance: null })));

  useEffect(() => {
    if (!query.trim()) {
      setResults(KB_ARTICLES.map((a) => ({ ...a, relevance: null })));
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(() => {
      const q = query.trim().toLowerCase();
      const words = q.split(/\s+/).filter(Boolean);
      const scored = KB_ARTICLES.map((a) => {
        const titleLower = a.title.toLowerCase();
        let score = 0;
        if (titleLower.includes(q)) score += 65;
        if (a.category.toLowerCase().includes(q)) score += 20;
        words.forEach((w) => { if (titleLower.includes(w)) score += 10; });
        if (score > 0) score = Math.min(99, score + 4);
        return { ...a, relevance: score > 0 ? score : null };
      })
        .filter((a) => a.relevance !== null)
        .sort((a, b) => b.relevance - a.relevance);
      setResults(scored);
      setLoading(false);
    }, 550);
    return () => clearTimeout(timer);
  }, [query]);

  const categoryColor = {
    Network: "text-indigo-500 bg-indigo-500/10",
    Application: "text-teal-500 bg-teal-500/10",
    Database: "text-amber-500 bg-amber-500/10",
    Security: "text-red-500 bg-red-500/10",
    Hardware: "text-violet-500 bg-violet-500/10",
    Process: "text-sky-500 bg-sky-500/10",
  };

  return (
    <div className="space-y-4">
      <div className="relative w-full sm:w-96">
        <Search size={15} className={`absolute left-3 top-1/2 -translate-y-1/2 ${t.textMuted}`} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search 4,812 knowledge articles…"
          className={`w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition ${t.inputBg}`}
        />
      </div>

      {query.trim() && (
        <div className={`flex items-center gap-2 text-xs font-medium ${t.textMuted}`}>
          {loading ? (
            <><RefreshCw size={12} className="animate-spin text-indigo-500" /> Running semantic search…</>
          ) : (
            <><ScanSearch size={12} className="text-indigo-500" /> {results.length} semantic match{results.length === 1 ? "" : "es"} for "{query}"</>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {results.map((k) => (
          <div key={k.id} className={`rounded-xl border p-4 transition hover:shadow-md ${t.cardBg}`}>
            <div className="flex items-center justify-between mb-3">
              <span className={`text-[11px] font-semibold px-2 py-1 rounded-md ${categoryColor[k.category] || "text-slate-500 bg-slate-500/10"}`}>{k.category}</span>
              <span className={`text-xs font-data ${t.textMuted}`}>{k.id}</span>
            </div>
            <h3 className={`text-sm font-semibold leading-snug mb-3 ${t.textPrimary}`}>{k.title}</h3>
            {k.relevance !== null && (
              <div className="mb-3">
                <ConfidenceBar value={k.relevance} />
              </div>
            )}
            <div className={`flex items-center justify-between text-xs ${t.textMuted}`}>
              <span>Used {k.uses}x this quarter</span>
              <span>Updated {k.updated}</span>
            </div>
          </div>
        ))}
        {!loading && results.length === 0 && (
          <div className={`col-span-full text-center py-10 text-sm ${t.textMuted}`}>No articles matched your search.</div>
        )}
      </div>
    </div>
  );
}

export default KnowledgeBasePage;
