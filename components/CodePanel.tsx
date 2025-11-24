"use client";

import { useState } from "react";
import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import js from "react-syntax-highlighter/dist/esm/languages/hljs/javascript";
import python from "react-syntax-highlighter/dist/esm/languages/hljs/python";
import cpp from "react-syntax-highlighter/dist/esm/languages/hljs/cpp";
import atomOneDark from "react-syntax-highlighter/dist/esm/styles/hljs/atom-one-dark";
import atomOneLight from "react-syntax-highlighter/dist/esm/styles/hljs/atom-one-light";
import { LanguageBadge } from "./LanguageBadge";


import { FontSize, Language, Theme } from "@/lib/types";

SyntaxHighlighter.registerLanguage("javascript", js);
SyntaxHighlighter.registerLanguage("python", python);
SyntaxHighlighter.registerLanguage("cpp", cpp);

interface Props {
  code: string;
  language: Language;
  fontSize: FontSize;
  theme: Theme;
}

const fontSizeMap = {
  sm: 11,
  md: 13,
  lg: 15,
};

export function CodePanel({ code, language, fontSize, theme }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!code) return;
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex flex-col h-full rounded-xl overflow-hidden">

      <div className="flex items-center gap-2">
  <h2 className="text-xs font-semibold uppercase tracking-wide">
    Generated Code
  </h2>
  <LanguageBadge language={language} />



        <button
          onClick={handleCopy}
          disabled={!code}
          className={`px-3 py-1 text-xs rounded border transition ${
            copied
              ? "bg-green-600/20 text-green-400 border-green-400"
              : "border-gray-500 hover:border-indigo-400"
          }`}
        >
          {copied ? "Copied ✓" : "Copy"}
        </button>
      </div>

      <div className={`flex-1 overflow-auto rounded-lg 
      ${theme === "dark" ? "bg-[#0f172a]" : "bg-white border border-gray-300"}`}>

        {code ? (
          <SyntaxHighlighter
            language={language === "cpp" ? "cpp" : language}
            style={theme === "dark" ? atomOneDark : atomOneLight}
            customStyle={{
              background: "transparent",
              fontSize: fontSizeMap[fontSize],
              padding: "1rem",
            }}
          >
            {code}
          </SyntaxHighlighter>
        ) : (
          <div className="p-5 text-sm opacity-70">
            Generated code will appear here...
          </div>
        )}
      </div>
    </div>
  );
}
