"use client";

import { useAppStore } from "../stores/use-app-store";

export function useSearchHistory() {
  const history = useAppStore((state) => state.history);
  const addToHistory = useAppStore((state) => state.addToHistory);
  const clearHistory = useAppStore((state) => state.clearHistory);

  return {
    history,
    addToHistory,
    clearHistory,
  };
}
