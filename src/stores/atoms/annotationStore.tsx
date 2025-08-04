import type { AnnotationRequest } from "@/api/annotation/annotationApi.types";
import { create } from "zustand";

interface AnnotationStore {
    annotations: AnnotationRequest[] | null;
    addAnnotation: (annotation: AnnotationRequest) => void;
    changeAnnotationCategory: (categoryId: number, imageId: number) => void;
    removeAnnotation: (imageId: number) => void;
}

const useAnnotationStore = create<AnnotationStore>((set) => ({
    annotations: null,
    addAnnotation: (annotation: AnnotationRequest) => set((state) => {
        const existingAnnotations = state.annotations || [];
        const index = existingAnnotations.findIndex(a => a.imageId === annotation.imageId);
        if (index !== -1) {
            const updatedAnnotations = [...existingAnnotations];
            updatedAnnotations[index] = annotation;
            return { annotations: updatedAnnotations };
        } else {
            return { annotations: [...existingAnnotations, annotation] };
        }
    }),
    changeAnnotationCategory: (categoryId: number, imageId: number) => set((state) => {
        const existingAnnotations = state.annotations || [];
        const index = existingAnnotations.findIndex(a => a.imageId === imageId);
        if (index !== -1) {
            const updatedAnnotations = [...existingAnnotations];
            updatedAnnotations[index].annotations[0].categoryId = categoryId;
            return { annotations: updatedAnnotations };
        } else {
            return { annotations: [...existingAnnotations, { imageId, annotations: [{ categoryId, boundingBoxes: [] }] }] };
        }
    }),
    removeAnnotation: (imageId: number) => set((state) => {
        const existingAnnotations = state.annotations || [];
        const filteredAnnotations = existingAnnotations.filter(a => a.imageId !== imageId);
        return { annotations: filteredAnnotations };
    }),
}));

export default useAnnotationStore;