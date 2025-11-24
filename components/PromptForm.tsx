"use client";

import { Language, Theme } from "@/lib/types";
import { LanguageBadge } from "./LanguageBadge";

interface Props {
  prompt: string;
  language: Language;
  isLoading: boolean;
  onPromptChange: (v: string) => void;
  onLanguageChange: (l: Language) => void;
  onSubmit: () => void;
  theme: Theme;
}

export function PromptForm({
  prompt,
  language,
  isLoading,
  onPromptChange,
  onLanguageChange,
  onSubmit,
  theme
}: Props) {

  return (
    <div className="space-y-3">

      {/* Prompt Label row */}
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold uppercase tracking-wider">
          Code Prompt
        </label>

        <LanguageBadge language={language} />
      </div>

      {/* Prompt Input */}
      <textarea
        rows={5}
        value={prompt}
        onChange={(e) => onPromptChange(e.target.value)}
        className={`w-full rounded-xl p-3 border outline-none text-sm transition
        ${theme === "dark"
          ? "bg-slate-900/80 border-slate-700 text-white"
          : "bg-white border-gray-300 text-gray-800"}`}
        placeholder='Example: "Write a Python function to reverse a string"'
      />

      {/* SMALL ASSIGNMENT HELPER TEXT */}
      <p className="text-[11px] text-gray-500 leading-snug">
        Enter a natural language prompt and select a programming language.
        The system calls a mock API and returns AI-generated code in real time.
      </p>

      {/* Actions row */}
      <div className="flex items-center justify-between gap-3">

        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value as Language)}
          className={`rounded-lg px-3 py-1.5 text-xs border
          ${theme === "dark"
            ? "bg-slate-900 border-slate-600 text-white"
            : "bg-white border-gray-400 text-black"}`}
        >
          <option value="python">🐍 Python</option>
          <option value="javascript">⚡ JavaScript</option>
          <option value="cpp">💠 C++</option>
        </select>

        <button
          onClick={onSubmit}
          disabled={isLoading}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 
          px-6 py-2 rounded-lg text-white text-sm font-semibold
          shadow-lg hover:scale-105 transition-all
          disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Generating..." : "Generate Code 🚀"}
        </button>

      </div>
    </div>
  );
}
