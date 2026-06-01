import { create } from "zustand";
import axiox from "axios";
import { toast } from "react-hot-toast";

export const useFeedbackStore = create((set, get) => ({
  message: {
    messageTitle: "",
    rate: "Excelent",
    messageContent: "",
    section: "",
  },
  setMessage: (value) => {
    try {
      set({ message: value });
    } catch (error) {
      console.log(error.message);
    }
  },
  createFeedback: async (m) => {
    try {
      const response = await axiox.post(
        "https://researcher-guide-workers.khlmegahed3.workers.dev/api/feedback/createFeedback",
        m,
      );
      toast.success(response.data.message);
    } catch (error) {
      console.log(error.message);
      toast.error(error.message);
    }
  },
}));
