import type { Image } from "./imageApi.types";

export const ImageApi = {
    getUnanalyzedImages: async (): Promise<Image[]> => {
        const response = await fetch('https://5f2f729312b1481b9b1b4eb9d00bc455.api.mockbin.io/unanalyzed-images');
        if (!response.ok) {
            throw new Error('Failed to fetch unanalyzed images');
        }
        return response.json();
    },
};