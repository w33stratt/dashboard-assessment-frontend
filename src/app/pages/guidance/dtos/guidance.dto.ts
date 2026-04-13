export interface GuidanceDto {
    id: 1;
    title: string;
    metaFile: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface MetaFileDto {
    mimeType: string;
    originalFilename: string;
    size: number;
    path: string;
}