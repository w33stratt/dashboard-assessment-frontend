import { ReviewEnum } from "../enums/review.enum";

export interface FinalizationRequestBodyDto {
    assessmentId: number;
    finalizationBy: string;
    statusFinalization: keyof typeof ReviewEnum;
    finalRecommendation: string;
}