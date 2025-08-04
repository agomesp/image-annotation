import { ImageApi } from "@/api/image/imageApi";
import { API_QUERY_KEYS } from "@/constants/api";
import { useQuery } from "@tanstack/react-query";

export const useImages = () => {
    const {
        data: unanalyzedImages,
        isLoading: isLoadingUnanalyzedImages,
        refetch: refetchUnanalyzedImages,
        error: errorUnanalyzedImages,
        isError: isErrorUnanalyzedImages,
    } = useQuery({
        queryKey: [API_QUERY_KEYS.UNANALYZED_IMAGES],
        queryFn: ImageApi.getUnanalyzedImages,
        retry: 0,
        enabled: true,
    });

    return {
        unanalyzedImages,
        isLoadingUnanalyzedImages,
        refetchUnanalyzedImages,
        errorUnanalyzedImages,
        isErrorUnanalyzedImages,
    };
}