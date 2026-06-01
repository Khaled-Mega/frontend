import axios from "axios";
import { create } from "zustand";
import toast from "react-hot-toast";
import { getOpenAlexQuery } from "../lib/getQuery";
export const useBestJournalStore = create((set, get) => ({
  bestJournalInfo: {
    quartile: "Q1",
    publisherName: "Any",
    timeToPublication: null,
    keywords: "",
    APC: 0,
    keywordId: "",
  },
  bestJournals: [],
  isLoading: false,
  setBestJournalInfo: (newInfo) =>
    set((state) => ({
      bestJournalInfo: { ...state.bestJournalInfo, ...newInfo },
    })),
  getTheBestJournal: async (page) => {
    set({ isLoading: true });
    try {
      const response = await axios.get(
        `https://researcher-guide-workers.khlmegahed3.workers.dev/api/journals/best-journals/${get().bestJournalInfo.quartile}/${page}`,
        {
          params: {
            qBestOpenAlex: await getOpenAlexQuery(get().bestJournalInfo),
            isBest: true,
          },
        },
      );

      set({ bestJournals: response.data.filteredJournals, isLoading: false });
    } catch (error) {
      console.error("Error fetching best journals:", error);
      toast.error("Failed to fetch best journals");
      set({ isLoading: false });
    }
  },
}));
