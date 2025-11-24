"use client";

import { HistoryItem } from "@/lib/types";

interface Props {
  item: any;
  onSelect: (item: any) => void;
  onToggleFavorite: (id: string) => void;
}

export function HistoryItemCard({ item, onSelect, onToggleFavorite }: Props) {
  return (
    <div
      onClick={() => onSelect(item)}
      className="w-full cursor-pointer text-left rounded-lg border border-slate-800 
                 bg-slate-900/70 px-3 py-2 hover:border-indigo-500 transition-colors"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-200 truncate">
            {item.prompt}
          </p>
          <span className="text-xs text-slate-400">
            {item.language}
          </span>
        </div>

        {/* Only button stays */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation(); // stop parent click
            onToggleFavorite(item.id);
          }}
          className={`text-xs px-2 py-1 rounded border transition ${
            item.isFavorite
              ? "border-yellow-500 text-yellow-400"
              : "border-slate-600 text-slate-400 hover:border-yellow-500 hover:text-yellow-400"
          }`}
        >
          {item.isFavorite ? "★" : "☆"}
        </button>
      </div>
    </div>
  );
}
