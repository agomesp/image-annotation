import type { Category } from "./categoryApi.types";

export const CategoryApi = {
    getCategories: async (): Promise<Category[]> => {
        const response = await fetch('https://f6fe9241e02b404689f62c585d0bd967.api.mockbin.io/categories');
        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }
        return response.json();
    },
};