import { create } from "zustand";

interface DemoStore {
  searchTerm: string;
  branchFilter: string;
  stateFilter: string;
  generationFilter: string;
  verificationFilter: string;
  setSearchTerm: (value: string) => void;
  setBranchFilter: (value: string) => void;
  setStateFilter: (value: string) => void;
  setGenerationFilter: (value: string) => void;
  setVerificationFilter: (value: string) => void;
  resetFilters: () => void;
}

const initialFilters = {
  searchTerm: "",
  branchFilter: "All Branches",
  stateFilter: "All States",
  generationFilter: "All Generations",
  verificationFilter: "all",
};

export const useDemoStore = create<DemoStore>((set) => ({
  ...initialFilters,
  setSearchTerm: (value) => set({ searchTerm: value }),
  setBranchFilter: (value) => set({ branchFilter: value }),
  setStateFilter: (value) => set({ stateFilter: value }),
  setGenerationFilter: (value) => set({ generationFilter: value }),
  setVerificationFilter: (value) => set({ verificationFilter: value }),
  resetFilters: () => set(initialFilters),
}));
