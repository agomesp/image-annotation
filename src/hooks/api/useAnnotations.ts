import { useMutation } from "@tanstack/react-query";
import { AnnotationApi } from "@/api/annotation/annotationApi";

export const useAnnotations = () => {
    const { mutate: postAnnotations, isPending: isPostingAnnotations, isError: isPostingAnnotationsError } = useMutation({
        mutationFn: AnnotationApi.postAnnotations,
        retry: 0,
    });

    return { postAnnotations, isPostingAnnotations, isPostingAnnotationsError };
}