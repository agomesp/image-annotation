import ImagesList from "@/components/molecules/ImagesList/ImagesList"
import "./ImageQueue.css"
import { useImages } from "@/hooks/api/useImages";
import useImagesQueueStore from "@/stores/molecules/imagesQueueStore";
import useCategoriesStore from "@/stores/molecules/categoriesStore";

const ImageQueue = () => {
    const { unanalyzedImages, isLoadingUnanalyzedImages } = useImages();
    const { setSelectedImage } = useImagesQueueStore();
    const { setSelectedCategory } = useCategoriesStore();

    const handleSelect = (image: number) => {
        setSelectedImage(image);
        setSelectedCategory(null);
    }

    return (
        <div className="image-queue">
            <h2 className="scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0">
                Next images in queue:
            </h2>
            
            <ImagesList images={unanalyzedImages} isLoading={isLoadingUnanalyzedImages} onClick={handleSelect} />
        </div>
    )
}

export default ImageQueue