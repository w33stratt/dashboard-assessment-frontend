import { ReviewEnum } from "../enums/review.enum";

export interface AssessmentTrackDto {
    id: number,
    assessmentId?: number,
    statusInitialReview: keyof typeof ReviewEnum,
    initialReviewDate: string | null,
    initialReviewBy: string | null,
    statusQcReview: keyof typeof ReviewEnum,
    qcReviewDate: string | null,
    qcReviewBy: string | null,
    statusFinalization: keyof typeof ReviewEnum,
    finalizationDate: string | null,
    finalizationBy: string | null,
    createdAt?: Date,
    updatedAt?: Date,
}