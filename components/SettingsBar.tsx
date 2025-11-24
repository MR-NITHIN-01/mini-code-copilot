"use client";

import { FontSize, Theme } from "@/lib/types";

interface Props {
  theme: Theme;
  fontSize: FontSize;
  onThemeChange: (theme: Theme) => void;
  onFontSizeChange: (size: FontSize) => void;
}

export function SettingsBar({
  theme,
  fontSize,
  onThemeChange,
  onFontSizeChange,
}: Props) {
  return (
    <div className="flex items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span>Theme</span>
        <button
          onClick={() => onThemeChange("light")}
          className={`px-2 py-1 rounded-full border text-xs ${
            theme === "light"
              ? "border-indigo-500 text-indigo-400"
              : "border-slate-700"
          }`}
        >
          Light
        </button>
        <button
          onClick={() => onThemeChange("dark")}
          className={`px-2 py-1 rounded-full border text-xs ${
            theme === "dark"
              ? "border-indigo-500 text-indigo-400"
              : "border-slate-700"
          }`}
        >
          Dark
        </button>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span>Font size</span>
        <select
          value={fontSize}
          onChange={(e) => onFontSizeChange(e.target.value as FontSize)}
          className="bg-slate-900 border border-slate-700 rounded px-2 py-1 text-xs"
        >
          <option value="sm">Small</option>
          <option value="md">Medium</option>
          <option value="lg">Large</option>
        </select>
      </div>
    </div>
  );
}
