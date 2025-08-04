import { create } from "zustand";

export interface ImagesQueueStore {
    selectedImage: number;
    setSelectedImage: (image: number) => void;
}

const useImagesQueueStore = create<ImagesQueueStore>((set) => ({
    selectedImage: 1,
    setSelectedImage: (image: number) => set({ selectedImage: image }),
}));

export default useImagesQueueStore;