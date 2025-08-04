import { useQuery } from "@tanstack/react-query";
import { CategoryApi } from "@/api/category/categoryApi";
import { API_QUERY_KEYS } from "@/constants/api";

import { useEffect, useState } from "react";
import useSearchStore from "@/stores/atoms/searchStore";
import type { Category } from "@/api/category/categoryApi.types";

export const useCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);
    const {
        data,
        isLoading: isLoadingCategories,
        refetch: refetchCategories,
        error: errorCategories,
        isError: isErrorCategories,
    } = useQuery({
        queryKey: [API_QUERY_KEYS.CATEGORIES],
        queryFn: CategoryApi.getCategories,
        retry: 0,
        enabled: true,
    });

    const { search } = useSearchStore();

    useEffect(() => {
        if (data) {
            if (search === "") {
                setCategories(data);
                return;
            }

            setCategories(
                data.filter(
                    (category) =>
                        category.name.toLowerCase().includes(search.toLowerCase())
                )
            );
        }
    }, [data, setCategories, search]);

    return { categories, isLoadingCategories, refetchCategories, errorCategories, isErrorCategories };
}