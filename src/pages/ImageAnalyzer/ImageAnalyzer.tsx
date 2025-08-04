import ImageContainer from "@/components/molecules/ImageContainer/ImageContainer"
import Sidebar from "@/components/organisms/Sidebar/Sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import "./ImageAnalyzer.css"
import ImageQueue from "@/components/organisms/ImageQueue/ImageQueue"

const ImageAnalyzer = () => {
    return (
        <div className="main-content">
            <h1 className="scroll-m-20 text-4xl font-extrabold tracking-tight text-balance mb-4">
                Image Analyzer
            </h1>

            <div className="analyzer-container">
                <SidebarProvider defaultOpen={true}>
                    <ImageContainer />
                    <Sidebar />
                </SidebarProvider>
            </div>

            <ImageQueue />
        </div>
    )
}

export default ImageAnalyzer