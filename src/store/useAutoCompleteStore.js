import axios from "axios";
import { create } from "zustand";

const OPENALEX_API_KEY = "3ngAG2tp11qH0Rx29OSaLM";

async function fetchOpenAlexAutocomplete(path, query) {
  if (!query) {
    return [];
  }

  try {
    const response = await axios.get(
      `https://api.openalex.org/autocomplete/${path}?q=${
        query
      }&api_key=${OPENALEX_API_KEY}`,
    );
    return response.data.results || [];
  } catch (error) {
    console.error("OpenAlex autocomplete error:", error?.message || error);
    return [];
  }
}

export const useAutoCompleteStore = create((set, get) => ({
  autoCompleteResult: {
    publishers: [],
    topics: [],
    sources: [],
  },
  autoCompleteLoading: false,
  showMenu: false,
  setShowMenu: (value) => set({ showMenu: value }),
  menuType: "",
  setMenuType: (value) => set({ menuType: value }),

  clearAutoComplete: () =>
    set({
      autoCompleteResult: [],
      autoCompleteLoading: false,
      menuType: "",
    }),

  autoComplete: async (path, query) => {
    const results = await fetchOpenAlexAutocomplete(`${path}`, query);
    set((state) => ({
      autoCompleteResult: { ...state.autoCompleteResult, [`${path}`]: results },
    }));
  },
}));
