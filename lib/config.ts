export const AppConfig = {
  appName: process.env.NEXT_PUBLIC_APP_NAME || "Mini Code Copilot Pro",
  defaultTheme: (process.env.NEXT_PUBLIC_THEME_DEFAULT || "dark") as
    | "light"
    | "dark",
  maxHistory: parseInt(process.env.NEXT_PUBLIC_MAX_HISTORY || "20"),
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000",
};
