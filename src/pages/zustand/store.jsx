import { create } from "zustand";

export const useGameStore = create((set) => ({
  name: "",
  dataName: (name) => set({ name }),
  /*ock안의 숫자가 바뀌고 그걸 unlock이랑 비교해서 lock안 위 숫자가 더 크면 그숫자를 unlock에 넣는다*/
  unlocked: 1, // 처음엔 1챕터만 열려 있음!!
  unlock: (n) => set((s) => ({ unlocked: Math.max(s.unlocked, n) })),
  resetProgress: () => set({ unlocked: 1 }),
}));
