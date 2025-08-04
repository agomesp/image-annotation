import { create } from "zustand";

export interface SearchStore {
    search: string;
    setSearch: (search: string) => void;
}

const useSearchStore = create<SearchStore>((set) => ({
    search: "",
    setSearch: (search: string) => set({ search }),
}));

export default useSearchStore;