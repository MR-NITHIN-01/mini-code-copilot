"use client";

import { AppConfig } from "@/lib/config";

export function HeaderBar() {
  return (
    <header className="flex items-center justify-between mb-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">
          {AppConfig.appName}
        </h1>
        <p className="text-sm text-slate-400">
          Type a prompt, pick a language, and get generated code suggestions.
        </p>
      </div>
      <span className="rounded-full border border-slate-700 px-3 py-1 text-xs text-slate-400">
        Mock AI • v{process.env.NEXT_PUBLIC_MOCK_AI_VERSION ?? "dev"}
      </span>
    </header>
  );
}
