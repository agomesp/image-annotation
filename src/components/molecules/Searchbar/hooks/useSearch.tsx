import useSearchStore from "@/stores/atoms/searchStore";
import { useRef } from "react";

export const useSearch = () => {
    const searchRef = useRef<HTMLInputElement>(null);
    const { setSearch } = useSearchStore();
    const timeoutRef = useRef<NodeJS.Timeout | null>(null);
    const SEARCH_DELAY = 300;

    const handleSearch = () => {
        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }
        timeoutRef.current = setTimeout(() => {
            setSearch(searchRef.current?.value || "");
        }, SEARCH_DELAY);
    }

    return { searchRef, handleSearch };
}