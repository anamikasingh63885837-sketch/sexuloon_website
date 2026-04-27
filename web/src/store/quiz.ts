"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type Answers = Record<string, string | string[]>;

type QuizState = {
  step: number;
  answers: Answers;
  setAnswer: (id: string, value: string | string[]) => void;
  goto: (step: number) => void;
  next: () => void;
  back: () => void;
  reset: () => void;
};

export const useQuiz = create<QuizState>()(
  persist(
    (set) => ({
      step: 0,
      answers: {},
      setAnswer: (id, value) => set((s) => ({ answers: { ...s.answers, [id]: value } })),
      goto: (step) => set({ step }),
      next: () => set((s) => ({ step: s.step + 1 })),
      back: () => set((s) => ({ step: Math.max(0, s.step - 1) })),
      reset: () => set({ step: 0, answers: {} }),
    }),
    { name: "brand-quiz" }
  )
);
