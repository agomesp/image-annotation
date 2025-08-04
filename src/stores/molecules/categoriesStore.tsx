import { create } from "zustand";

interface CategoriesStore {
    selectedCategory: number | null;
    setSelectedCategory: (category: number | null) => void;
}

const useCategoriesStore = create<CategoriesStore>((set) => ({
    selectedCategory: null,
    setSelectedCategory: (category: number | null) => set({ selectedCategory: category }),
}));

export default useCategoriesStore;