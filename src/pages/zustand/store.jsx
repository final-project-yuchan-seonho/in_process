import { create } from "zustand";

export const useGameStore = create((set) => ({
  name: "",
  dataName: (name) => set({ name }),
}));
