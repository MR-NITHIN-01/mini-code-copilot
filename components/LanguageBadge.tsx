import { Language } from "@/lib/types";

export function LanguageBadge({ language }: { language: Language }) {
  const colors = {
    python: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    javascript: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    cpp: "bg-purple-500/10 text-purple-400 border-purple-500/30"
  };

  return (
    <span
      className={`px-2 py-0.5 text-[11px] rounded-full border font-medium ${colors[language]}`}
    >
      {language.toUpperCase()}
    </span>
  );
}
