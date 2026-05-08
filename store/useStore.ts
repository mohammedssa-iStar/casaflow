"use client";
import { create } from "zustand";
import { FilterState } from "@/types";

interface AppState {
  currency: "AED" | "USD";
  setCurrency: (c: "AED" | "USD") => void;
  savedProperties: string[];
  toggleSaved: (id: string) => void;
  filters: FilterState;
  setFilters: (f: Partial<FilterState>) => void;
  resetFilters: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
}

const defaultFilters: FilterState = {
  category: "All",
  types: [],
  priceMin: 0,
  priceMax: 60000000,
  bedrooms: null,
  bathrooms: null,
  sqftMin: 0,
  sqftMax: 20000,
  completionStatus: "All",
  furnishing: "All",
  views: [],
  features: [],
  community: "",
  city: "",
  sortBy: "newest",
};

export const useStore = create<AppState>((set) => ({
  currency: "AED",
  setCurrency: (c) => set({ currency: c }),
  savedProperties: [],
  toggleSaved: (id) =>
    set((s) => ({
      savedProperties: s.savedProperties.includes(id)
        ? s.savedProperties.filter((p) => p !== id)
        : [...s.savedProperties, id],
    })),
  filters: defaultFilters,
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f } })),
  resetFilters: () => set({ filters: defaultFilters }),
  searchQuery: "",
  setSearchQuery: (q) => set({ searchQuery: q }),
  isAuthModalOpen: false,
  setAuthModalOpen: (open) => set({ isAuthModalOpen: open }),
}));
