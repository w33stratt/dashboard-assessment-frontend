export interface DocumentDto {
    id: number;
    assessmentId: number;
    docName: string;
    docPath: string;
    docType: string;
    createdBy: string;
    updatedBy: string | null;
    createdAt: string;
    updatedAt: string;
}