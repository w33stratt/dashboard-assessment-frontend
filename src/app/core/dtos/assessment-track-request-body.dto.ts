import { ReviewEnum } from "../enums/review.enum";
import { StatusEnum } from "../enums/status.enum";

export interface AssessmentTrackRequestBodyDto {
    assessmentId: number;
    initialReviewBy: string | null;
    statusInitialReview: keyof typeof ReviewEnum;
    initialReviewDate: string | null;
    qcReviewBy: string | null;
    statusQcReview:  keyof typeof ReviewEnum;
    qcReviewDate: string | null;
    finalizationBy: string | null;
    statusFinalization:  keyof typeof ReviewEnum;
    finalizationDate: string | null;
    assessmentStatus: keyof typeof StatusEnum;
}