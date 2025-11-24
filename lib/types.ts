export type Language = "python" | "javascript" | "cpp";

export type Theme = "light" | "dark";
export type FontSize = "sm" | "md" | "lg";

export interface GenerateRequest {
  prompt: string;
  language: Language;
}

export interface GenerateResponse {
  code: string;
}

export interface HistoryItem {
  id: string;
  prompt: string;
  language: Language;
  code: string;
  createdAt: string; // ISO string
  isFavorite: boolean;
}
