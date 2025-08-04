import "./Annotation.css"
import type { BoundingBox } from "@/api/annotation/annotationApi.types"

const Annotation = ({ boundingBox }: { boundingBox: BoundingBox }) => {
    return (
        <div className="annotation">
            <div className="annotation-box" style={{ top: boundingBox.topLeftY, left: boundingBox.topLeftX, width: boundingBox.width, height: boundingBox.height }}>
                <div className="annotation-box-handle annotation-box-handle-top-left"></div>
                <div className="annotation-box-handle annotation-box-handle-top-right"></div>
                <div className="annotation-box-handle annotation-box-handle-bottom-left"></div>
                <div className="annotation-box-handle annotation-box-handle-bottom-right"></div>
            </div>
        </div>
    )
}

export default Annotation