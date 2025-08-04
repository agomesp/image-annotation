export type BoundingBox = {
    topLeftX: number;
    topLeftY: number;
    width: number;
    height: number;
};

export type Annotation = {
    categoryId: number;
    boundingBoxes: BoundingBox[] | [];
};

export type AnnotationRequest = {
    imageId: number;
    annotations: Annotation[] | [];
};