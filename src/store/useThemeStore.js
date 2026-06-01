import { create } from "zustand";

export const useThemeStore = create((set) => ({
  theme: localStorage.getItem("theme") || "light",
  setTheme: (value) => {
    localStorage.setItem("theme", value);
    set({ theme: value });
  },
}));
