import { create } from 'zustand';

interface CreditsState {
  credits: number;
  isPremium: boolean; // True if user has purchased credits
  incrementCredits: (amount: number) => void;
  decrementCredit: () => void;
  setCredits: (amount: number) => void;
  setPremium: (premium: boolean) => void;
}

export type { CreditsState };

export const useCredits = create<CreditsState>((set) => ({
  credits: 3, // Starting credits (trial)
  isPremium: false, // Starts as free trial
  incrementCredits: (amount: number) =>
    set((state) => ({ 
      credits: state.credits + amount,
      isPremium: true, // Purchasing credits makes user premium
    })),
  decrementCredit: () =>
    set((state) => ({ credits: Math.max(0, state.credits - 1) })),
  setCredits: (amount: number) => set({ credits: amount }),
  setPremium: (premium: boolean) => set({ isPremium: premium }),
}));
