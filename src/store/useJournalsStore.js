import axios from "axios";
import { create } from "zustand";
import { useFilterStore } from "./useFilterStore.js";
import { getDoajQuery, getOpenAlexQuery } from "../lib/getQuery.js";
import toast from "react-hot-toast";
import { useAutoCompleteStore } from "./useAutoCompleteStore.js";

export const useJournalsStore = create((set, get) => ({
  journals: [],

  isDefault: () => useFilterStore.getState().isDefault,

  page: 0,
  setPage: () => {
    set({ page: get().page + 1 });
  },

  sum: null,

  isBest: false,
  setIsBest: () => set({ isBest: !get().isBest }),

  selectedJournal: localStorage.getItem("selectedJournal")
    ? JSON.parse(localStorage.getItem("selectedJournal"))
    : {},
  setSelectedJournal: (value) => {
    set({ selectedJournal: value });
    localStorage.setItem("selectedJournal", JSON.stringify(value));
  },

  isLoading: false,
  status: {
    endSearch: false,
    message: "",
  },
  setEndSearch: () => {
    set({ endSearch: false });
  },

  map: new Map(),

  setJournalEmpty: () => {
    set({ journals: [] });
  },

  setJornals: async (page) => {
    const resetMenu = useAutoCompleteStore.getState().setShowMenu;
    resetMenu(false);
    const clearJournals = get().setJournalEmpty;
    clearJournals();
    const filters = useFilterStore.getState().filters;
    const isDefault = useFilterStore.getState().isDefault();

    set({ isLoading: true });

    try {
      const response = await axios.get(
        `https://researcher-guide-workers.khlmegahed3.workers.dev/api/journals/${filters.quartile}/${page}`,
        {
          params: {
            qOpenAlex: await getOpenAlexQuery(filters),
            qDoaj: getDoajQuery(filters),
            isDefault,
            isBest: get().isBest,
          },
        },
      );

      if (response.status === 201) {
        toast.error(response.data.message);
        set({
          status: { endSearch: true, message: response.data.message },
          isLoading: false,
        });
        return;
      }

      set({
        journals: [...get().journals, ...response.data.filteredJournals],
        isLoading: false,
        map: new Map(),
      });
      toast.success(response.data.message);
    } catch (error) {
      console.log(error.message);
      set({ isLoading: false });
      toast.error(error.message);
    }
  },
}));

//https://doaj.org/api/v4/search/journals/bibjson.publication_time_weeks:[0%20TO%207]
//  https://api.openalex.org/sources?filter=issn:1059-941X
