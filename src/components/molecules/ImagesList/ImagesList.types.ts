import type { Image } from "@/api/image/imageApi.types";

export type ImageListProps = {
    images: Image[] | undefined;
    isLoading: boolean;
    onClick: (image: number) => void;
}