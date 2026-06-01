import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "axios";
import { saveAs } from "file-saver";

export const useCitationStore = create((set, get) => ({
  isLoading: false,
  citationInfo: {
    authors: [],
    year: "",
    title: "",
    journalName: "",
    volume: "",
    issue: "",
    startPage: "",
    endPage: "",
    doi: "",
  },
  citedArticle: {},
  setCitedArticle: (value) => {
    set({ citedArticle: value });
  },
  setCitationInfo: (value) => {
    set({ isLoading: true });
    try {
      set({ citationInfo: value });
      set({ isLoading: false });
    } catch (error) {
      console.log("error");
      set({ isLoading: false });
    }
  },
  citeArticle: async (data) => {
    set({ isLoading: true });
    try {
      const response = await axios.post(
        "https://researcher-guide-workers.khlmegahed3.workers.dev/api/downloadRis",
        { data },
        { responseType: "blob" },
      );

      const blob = new Blob([response.data], {
        type: "application/x-research-info-systems",
      });

      saveAs(blob, `myfile_${data.title.replace(".", "")}.ris`); // يفتح popup التحميل

      set({ isLoading: false });
      toast.success("File Downloaded Successfuly Check Downloads");
    } catch (error) {
      console.error(error.message);
      set({ isLoading: false });
      toast.error("Error While Downloading This File");
    }
  },
}));
