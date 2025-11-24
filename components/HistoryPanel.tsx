"use client";

import { useMemo, useState } from "react";
import { HistoryItem, Language } from "@/lib/types";
import { HistoryItemCard } from "./HistoryItemCard";

interface Props {
  history: HistoryItem[];
  onSelectItem: (item: HistoryItem) => void;
  onToggleFavorite: (id: string) => void;
}

export function HistoryPanel({
  history,
  onSelectItem,
  onToggleFavorite,
}: Props) {
  const [search, setSearch] = useState("");
  const [filterLanguage, setFilterLanguage] = useState<Language | "all">("all");
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const filtered = useMemo(() => {
    return history.filter((h) => {
      if (favoritesOnly && !h.isFavorite) return false;
      if (filterLanguage !== "all" && h.language !== filterLanguage) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (!h.prompt.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [history, search, filterLanguage, favoritesOnly]);

  return (
    <section className="mt-6 space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          History
        </h2>
        <span className="text-[10px] text-slate-500">
          {history.length} saved
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search prompts..."
          className="flex-1 rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1 text-xs"
        />
        <select
          value={filterLanguage}
          onChange={(e) =>
            setFilterLanguage(e.target.value as Language | "all")
          }
          className="rounded-lg border border-slate-800 bg-slate-900/80 px-2 py-1 text-xs"
        >
          <option value="all">All</option>
          <option value="python">Python</option>
          <option value="javascript">JS</option>
          <option value="cpp">C++</option>
        </select>
        <button
          onClick={() => setFavoritesOnly((f) => !f)}
          className={`rounded-full border px-2 py-1 text-[11px] ${
            favoritesOnly
              ? "border-yellow-400 text-yellow-300"
              : "border-slate-700 text-slate-400"
          }`}
        >
          {favoritesOnly ? "★ Favorites" : "☆ Favorites"}
        </button>
      </div>

      <div className="space-y-2 max-h-64 overflow-auto">
        {filtered.length === 0 ? (
          <p className="text-xs text-slate-500">No matching history yet.</p>
        ) : (
          filtered.map((item) => (
            <HistoryItemCard
              key={item.id}
              item={item}
              onSelect={onSelectItem}
              onToggleFavorite={onToggleFavorite}
            />
          ))
        )}
      </div>
    </section>
  );
}
