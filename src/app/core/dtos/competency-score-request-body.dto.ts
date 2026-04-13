export interface CompetencyScoreRequestBodyDto {
    id: number;
    competencyRequirementId: number;
    assessmentId: number;
    score: number;
    updatedBy: string;
}