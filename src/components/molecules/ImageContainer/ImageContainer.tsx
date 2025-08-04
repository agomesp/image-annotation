import Annotation from "@/components/atoms/Annotation/Annotation"
import "./ImageContainer.css"
import useImagesQueueStore from "@/stores/molecules/imagesQueueStore"
import { useImages } from "@/hooks/api/useImages";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { BoundingBox } from "@/api/annotation/annotationApi.types";
import useAnnotationStore from "@/stores/atoms/annotationStore";
import useCategoriesStore from "@/stores/molecules/categoriesStore";

const ImageContainer = () => {
    const queryParams = new URLSearchParams(window.location.search);
    const imageId = Number(queryParams.get('image'));

    const { setSelectedImage } = useImagesQueueStore();
    const { unanalyzedImages } = useImages();
    const { addAnnotation, annotations } = useAnnotationStore();
    const { selectedCategory } = useCategoriesStore();
    const image = useMemo(() => unanalyzedImages?.find((image) => image.id === imageId), [unanalyzedImages, imageId]);
    const imageAnnotations = useMemo(() => annotations?.find((annotation) => annotation.imageId === image?.id), [annotations, image]);

    const [isDrawing, setIsDrawing] = useState(false);
    const [startX, setStartX] = useState(0);
    const [startY, setStartY] = useState(0);
    const [width, setWidth] = useState(0);
    const [height, setHeight] = useState(0);
    const boundingBox = useRef<BoundingBox | null>(null);


    useEffect(() => {
        if(imageId) {
            setSelectedImage(imageId);
        }
    }, [imageId, setSelectedImage]);

    useLayoutEffect(() => {
        if(width !== 0 && height !== 0) {
            boundingBox.current = {
                topLeftX: width < 0 ? startX - Math.abs(width) : startX,
                topLeftY: height < 0 ? startY - Math.abs(height) : startY,
                width: Math.abs(width),
                height: Math.abs(height),
            };
        } else {
            boundingBox.current = null;
        }
    }, [startX, startY, width, height]);

    useEffect(() => {
        if(imageAnnotations && imageAnnotations.annotations[0].boundingBoxes.length > 0) {
            setWidth(imageAnnotations.annotations[0].boundingBoxes[0].width || 0);
            setHeight(imageAnnotations.annotations[0].boundingBoxes[0].height || 0);
            boundingBox.current = imageAnnotations.annotations[0].boundingBoxes[0] || null;
        } else {
            boundingBox.current = null;
            setWidth(0);
            setHeight(0);
        }
    }, [imageAnnotations, imageAnnotations?.annotations]);

    const handleBoundingDrawStart = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        setWidth(0);
        setHeight(0);
        boundingBox.current = null;
        setIsDrawing(true);
        const target = e.target as HTMLImageElement;
        const rect = target.parentElement?.getBoundingClientRect();
        if(!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setStartX(x);
        setStartY(y);
    }

    const handleBoundingDrawing = (e: React.MouseEvent<HTMLDivElement>) => {
        if(!isDrawing) return;

        const target = e.target as HTMLImageElement;
        const rect = target.parentElement?.getBoundingClientRect();
        if(!rect) return;
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const widthBound = x - startX;
        const height = y - startY;
        setWidth(widthBound);
        setHeight(height);
    }

    const handleBoundingDrawEnd = (e: React.MouseEvent<HTMLDivElement>) => {
        e.preventDefault();
        if(!isDrawing) return;
        setIsDrawing(false);
        if(width === 0 || height === 0) return;
        if(image?.id) {
            addAnnotation({
                imageId: image?.id,
                annotations: [{
                    categoryId: selectedCategory || 0,
                    boundingBoxes: [{
                        topLeftX: startX,
                        topLeftY: startY,
                        width,
                        height,
                    }],
                }],
            });
        };
    }

    const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as HTMLImageElement;
        const rect = target.parentElement?.getBoundingClientRect();
        const rectImage = target.getBoundingClientRect();

        if(!rect || !rectImage) return;
        const x = e.clientX - rectImage.left;
        const y = e.clientY - rectImage.top;

        if(x < 0 || x > rectImage.width || y < 0 || y > rectImage.height) {
            handleBoundingDrawEnd(e);
        };
    }

    return (
        <div className="image-container" onMouseMove={(e) => (e.target === e.currentTarget) && handleBoundingDrawing(e)}>
            {image ?
                <img src={image?.url} alt={image?.id.toString()} onMouseDown={handleBoundingDrawStart} onMouseMove={handleBoundingDrawing} onMouseUp={handleBoundingDrawEnd} onMouseLeave={handleMouseLeave}/>
            :
                <div className="image-container-empty">
                    <p>No image selected</p>
                </div>
            }
            {boundingBox.current && <Annotation boundingBox={boundingBox.current} />}
        </div>
    )
}

export default ImageContainer