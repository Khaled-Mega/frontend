import { create } from "zustand";

export const useFilterStore = create((set, get) => ({
  showJournalsFilters: false,
  showArticlesFilters: false,
  toggleArticlesFilters: () =>
    set({ showArticlesFilters: !get().showArticlesFilters }),
  toggleJournalsFilters: () =>
    set({ showJournalsFilters: !get().showJournalsFilters }),
  filters: {
    journalName: "",
    journalIssn: "",
    publisherName: "",
    keywords: "",
    keywordId: "",
    APC: 0,
    hasWaiver: "Both",
    timeToPublication: "",
    quartile: "Q1",
  },

  clearJournalsFilter: () => {
    set({ filters: get().arr });
  },

  arr: {
    journalName: "",
    journalIssn: "",
    publisherName: "",
    keywords: "",
    keywordId: "",
    APC: 0,
    hasWaiver: "Both",
    timeToPublication: "",
    quartile: "Q1",
  },

  articlesFilter: {
    title: "",
    publicationYear: "",
    keywords: "",
    doi: "",
    journal: "",
    id: "",
    keywordId: "",
  },

  clearArticlesFilter: () => {
    set({ articlesFilter: get().articlesFilter2 });
  },
  articlesFilter2: {
    title: "",
    publicationYear: "",
    keywords: "",
    doi: "",
    journal: "",
    id: "",
    keywordId: "",
  },
  isArticleDefault: () =>
    JSON.stringify(get().articlesFilter) ===
    JSON.stringify(get().articlesFilter2),
  setArticlesFilter: (value) => {
    try {
      set({
        articlesFilter: value,
      });
    } catch (error) {
      console.log(error.message);
    }
  },

  isDefault: () => JSON.stringify(get().filters) === JSON.stringify(get().arr),
  setFilters: (value) => {
    try {
      set({
        filters: value,
      });
    } catch (error) {
      console.log(error.message);
    }
  },
}));

//https://doaj.org/api/v4/search/journals/bibjson.publication_time_weeks:[0%20TO%207]
