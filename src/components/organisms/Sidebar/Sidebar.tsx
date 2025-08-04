import "./Sidebar.css"
import SearchBar from "@/components/molecules/Searchbar/Searchbar"
import { Button } from "@/components/ui/button"
import {
    Sidebar as SidebarUI,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarInset,
    SidebarHeader,
    SidebarFooter,
} from "@/components/ui/sidebar"
import OptionsList from "@/components/molecules/OptionsList/OptionsList"
import { useCategories } from "@/hooks/api/useCategories"
import useCategoriesStore from "@/stores/molecules/categoriesStore"
import type { Option } from "@/components/molecules/OptionsList/OptionsList.types"
import useAnnotationStore from "@/stores/atoms/annotationStore"
import { useEffect, useMemo } from "react"
import useImagesQueueStore from "@/stores/molecules/imagesQueueStore"
import { useAnnotations } from "@/hooks/api/useAnnotations"

const Sidebar = () => {
    const { categories, isLoadingCategories } = useCategories();
    const { setSelectedCategory, selectedCategory } = useCategoriesStore();
    const { selectedImage } = useImagesQueueStore();
    const { annotations, changeAnnotationCategory, removeAnnotation } = useAnnotationStore();
    const { postAnnotations } = useAnnotations();

    const imageAnnotations = useMemo(() => annotations?.find((annotation) => annotation.imageId === selectedImage), [annotations, selectedImage]);

    const imageCategory = imageAnnotations?.annotations[0].categoryId || null;

    useEffect(() => {
        setSelectedCategory(imageCategory);
    }, [imageCategory, setSelectedCategory]);

    const handleSelect = (option: Option) => {
        setSelectedCategory(option.id);
        changeAnnotationCategory(option.id, selectedImage);
    }

    const handleDiscard = () => {
        if(imageAnnotations) {
            const discardedAnnotations = {
                ...imageAnnotations,
                annotations: []
            }
            postAnnotations(discardedAnnotations);
            removeAnnotation(selectedImage);
        }
    }

    const isAnnotationValid = imageAnnotations && imageAnnotations?.annotations[0].boundingBoxes.length > 0 && imageCategory !== null;

    const handleConfirm = () => {
        if(imageAnnotations) {
            postAnnotations(imageAnnotations);
        }
    }

    return (
        <div>
            <SidebarUI side="right" variant="inset" collapsible="none">
            <SidebarInset className="bg-grey-500 p-4 h-full">
                <SidebarHeader>
                    <SearchBar />
                </SidebarHeader>
                <SidebarContent className="overflow-scroll h-full">
                    <SidebarGroup>
                    <SidebarGroupContent>
                        <OptionsList options={categories} isLoading={isLoadingCategories} onSelect={handleSelect} selectedOption={selectedCategory} />
                    </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <div className="buttons">
                        <Button onClick={handleDiscard}>Discard</Button>
                        <Button onClick={handleConfirm} disabled={!isAnnotationValid}>Confirm</Button>
                    </div>
                </SidebarFooter>
            </SidebarInset>    
            </SidebarUI>
        </div>
    )
}

export default Sidebar