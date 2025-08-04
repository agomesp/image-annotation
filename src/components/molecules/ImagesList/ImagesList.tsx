import "./ImagesList.css"
import { Skeleton } from "@/components/ui/skeleton";
import type { ImageListProps } from "./ImagesList.types";

const ImagesList: React.FC<ImageListProps> = ({ images, isLoading, onClick }) => {

    const handleClick = (image: number) => {
        onClick(image);
        window.history.pushState({}, "", `?image=${image}`);
    }

    return (
        <ul className="queue-list">
            {isLoading ? (
                <Skeleton className="h-[100px] w-[100px] rounded-xl" />
            ) : (
                images?.map((image) => (
                    <li key={image.id} className="queue-item" onClick={() => handleClick(image.id)}>
                        <img src={image.url} alt={image.id.toString()} />
                    </li>
                ))
            )}
        </ul>
    )
}

export default ImagesList