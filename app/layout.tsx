import "./globals.css";
import type { Metadata } from "next";
import { AppConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: AppConfig.appName,
  description: "A lightweight code generation copilot",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="app-root">
        {children}
      </body>
    </html>
  );
}
