import { create } from "zustand";
import { useFilterStore } from "./useFilterStore";
import axios from "axios";
import { getJournalId, getOpenAlexArticlesQuery } from "../lib/getQuery.js";
import { toast } from "react-hot-toast";
import { useAutoCompleteStore } from "./useAutoCompleteStore.js";
import { useJournalsStore } from "./useJournalsStore.js";

export const useArticlesStore = create((set, get) => ({
  isLoading: false,
  articles: [],
  isArticleDefault: () => useFilterStore.getState().isArticleDefault(),
  selectedArticle: localStorage.getItem("selectedArticle")
    ? JSON.parse(localStorage.getItem("selectedArticle"))
    : {},
  setSelectedArticle: (value) => {
    set({ selectedArticle: value });
    localStorage.setItem("selectedArticle", JSON.stringify(value));
  },
  status: {
    endSearch: false,
    message: "",
  },
  setEndSearch: () => {
    set({ ...get().status, endSearch: false });
  },
  setArticlesEmpty: () => {
    set({ articles: [] });
  },

  setArticles: async (page) => {
    const resetMenu = useAutoCompleteStore.getState().setShowMenu;

    if (useJournalsStore.getState().page === 0) {
      get().setArticlesEmpty();
    }
    resetMenu(false);

    set({ isLoading: true });

    try {
      let filters = getOpenAlexArticlesQuery(
        useFilterStore.getState().articlesFilter,
      );

      if (useFilterStore.getState().articlesFilter.journal) {
        const journalId = await getJournalId(
          useFilterStore.getState().articlesFilter.journal,
        );
      }
      const response = await axios.get(
        `https://researcher-guide-workers.khlmegahed3.workers.dev/api/articles/${page}`,
        {
          params: {
            filters,
            isDefault: useFilterStore.getState().isArticleDefault(),
          },
        },
      );
      set({
        articles: [...get().articles, ...response.data.articles],
        isLoading: false,
      });
      toast.success("Articles Loaded Successfully");
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
      set({ isLoading: false });
    }
  },
}));
