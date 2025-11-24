"use client";

import { useEffect, useState } from "react";
import { HeaderBar } from "@/components/HeaderBar";
import { SettingsBar } from "@/components/SettingsBar";
import { PromptForm } from "@/components/PromptForm";
import { CodePanel } from "@/components/CodePanel";
import { HistoryPanel } from "@/components/HistoryPanel";
import { AppConfig } from "@/lib/config";
import { FontSize, HistoryItem, Language, Theme } from "@/lib/types";
import { loadHistory, saveHistory } from "@/lib/historyStorage";
import { generateCodeApi } from "@/lib/apiClient";

export default function Page() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState<Language>("python");
  const [code, setCode] = useState("");
  const [outputLang, setOutputLang] = useState<Language>("python");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [theme, setTheme] = useState<Theme>("dark");
  const [fontSize, setFontSize] = useState<FontSize>("md");

  useEffect(() => {
    setHistory(loadHistory());
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("copilot-theme") as Theme;
    const savedFont = localStorage.getItem("copilot-font") as FontSize;

    if (savedTheme) setTheme(savedTheme);
    if (savedFont) setFontSize(savedFont);
  }, []);

  useEffect(() => {
    const root = document.getElementById("app-root");
    if (!root) return;

    root.classList.remove("light", "dark");
    root.classList.add(theme);
  }, [theme]);

  const handleThemeChange = (t: Theme) => {
    setTheme(t);
    localStorage.setItem("copilot-theme", t);
  };

  const handleFontSizeChange = (size: FontSize) => {
    setFontSize(size);
    localStorage.setItem("copilot-font", size);
  };

  const handleToggleFavorite = (id: string) => {
    const updated = history.map((h) =>
      h.id === id ? { ...h, isFavorite: !h.isFavorite } : h
    );
    setHistory(updated);
    saveHistory(updated);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setPrompt(item.prompt);
    setLanguage(item.language);
    setCode(item.code);
    setOutputLang(item.language);
  };

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);

    try {
      const result = await generateCodeApi({ prompt, language });
      setCode(result.code);
      setOutputLang(language);

      const newItem: HistoryItem = {
        id: crypto.randomUUID(),
        prompt,
        language,
        code: result.code,
        createdAt: new Date().toISOString(),
        isFavorite: false,
      };

      const updated = [newItem, ...history].slice(0, AppConfig.maxHistory);
      setHistory(updated);
      saveHistory(updated);

    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className={`min-h-screen w-full transition-colors duration-500 
      ${theme === "dark" ? "bg-[#020617] text-white" : "bg-white text-[#1e293b]"}`}
    >

      {/* Glow only in dark mode */}
      {theme === "dark" && (
        <>
          <div className="absolute w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[150px] top-10 left-10 animate-pulse" />
          <div className="absolute w-[400px] h-[400px] bg-purple-600/20 rounded-full blur-[150px] bottom-20 right-10 animate-pulse" />
        </>
      )}

      <div className="relative z-10 h-full flex flex-col">
        <div className="max-w-6xl mx-auto w-full px-4 py-4 md:py-6 flex-1 flex flex-col">

          <HeaderBar />

          <SettingsBar
            theme={theme}
            fontSize={fontSize}
            onThemeChange={handleThemeChange}
            onFontSizeChange={handleFontSizeChange}
          />

          {/* Assignment Label */}
          <p className="text-[11px] text-gray-500 mb-3">
            Frontend AI Copilot — Automation Edge Assignment
          </p>

          <div className="flex-1 flex flex-col md:flex-row gap-4 md:gap-6">

            {/* LEFT PANEL */}
            <div
              className={`md:w-1/2 flex flex-col backdrop-blur-xl 
              rounded-2xl p-4 shadow-xl
              ${theme === "dark" 
                ? "bg-white/5 border border-white/10" 
                : "bg-gray-100 border border-gray-300"}`}
            >
              <PromptForm
                prompt={prompt}
                language={language}
                isLoading={loading}
                onPromptChange={setPrompt}
                onLanguageChange={setLanguage}
                onSubmit={handleGenerate}
                theme={theme}
              />

              <div className="mt-6">
                <HistoryPanel
                  history={history}
                  onSelectItem={handleSelectHistoryItem}
                  onToggleFavorite={handleToggleFavorite}
                />
              </div>
            </div>

            {/* RIGHT PANEL */}
            <div
              className={`md:w-1/2 flex flex-col backdrop-blur-xl 
              rounded-2xl p-4 shadow-xl
              ${theme === "dark" 
                ? "bg-white/5 border border-white/10" 
                : "bg-gray-100 border border-gray-300"}`}
            >
              {error && (
                <div className="mb-3 rounded border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                  {error}
                </div>
              )}

              {loading && (
                <div className="text-center py-4 text-indigo-400 animate-pulse">
                  Thinking like AI 🤖...
                </div>
              )}

              <CodePanel
                code={code}
                language={outputLang}
                fontSize={fontSize}
                theme={theme}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
