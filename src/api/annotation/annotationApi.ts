import type { Annotation, AnnotationRequest } from './annotationApi.types';

export const AnnotationApi = {
    postAnnotations: async (data: AnnotationRequest): Promise<Annotation[]> => {
        const response = await fetch('https://eb1b6f8bfab448df91c68bd442d6a968.api.mockbin.io/annotations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            throw new Error('Failed to post annotations');
        }
        return response.json();
    },
};