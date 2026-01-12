import { create } from "zustand";
import { persist } from "zustand/middleware";

export type ContentType = "linkedin" | "email" | "advertisement" | "caption" | "conversational";
export type Tone = "professional" | "casual" | "persuasive" | "creative" | "formal";
export type ContentLength = "short" | "medium" | "long";

export interface GeneratedContent {
  id: string;
  type: ContentType;
  tone: Tone;
  length: ContentLength;
  prompt: string;
  content: string;
  createdAt: Date;
}

interface ContentStore {
  history: GeneratedContent[];
  addToHistory: (item: GeneratedContent) => void;
  removeFromHistory: (id: string) => void;
  clearHistory: () => void;
}

export const useContentStore = create<ContentStore>()(
  persist(
    (set) => ({
      history: [],
      addToHistory: (item) =>
        set((state) => ({
          history: [item, ...state.history].slice(0, 50), // Keep last 50 items
        })),
      removeFromHistory: (id) =>
        set((state) => ({
          history: state.history.filter((item) => item.id !== id),
        })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: "mediamind-content-history",
    }
  )
);
