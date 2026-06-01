import { create } from "zustand";

export const useFavoratesStore = create((set, get) => ({
  journalsFavorates:
    JSON.parse(localStorage.getItem("journalsFavorates")) || [],
  articlesFavorates:
    JSON.parse(localStorage.getItem("articlesFavorates")) || [],

  setJournalsFavorates: (fav) => {
    set({ journalsFavorates: [...fav] });
  },

  setArticlesFavorates: (fav) => {
    set({ articlesFavorates: [...fav] });
  },
}));
