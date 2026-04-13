import { StatusEnum } from "../enums/status.enum"

export interface AssessmentRequestBodyDto {
    assessmentDate: Date;
    personnelNumber: string;
    personnelName: string;
    dinas: string;
    unit: string;
    jabatanId: number;
    currentJabatan: string;
    assessorOneName: string;
    assessorOneUsername: string;
    assessorTwoName: string;
    assessorTwoUsername: string;
    finalScore: number;
    finalRecommendation?: string;
    status: keyof typeof StatusEnum;
    remarkOfReject?: string;
    createdBy: string;
    assessorQC: Array<{ 
        assessorPersonnelNumber: string; 
        assessorName: string; 
        aspect: Array<string>;
    }>;
    mClusterRequirement: Array<{ 
        clusterRequirementId: number;
        finalBobot: number;
    }>;
    mCompetencyRequirement: Array<{ 
        competencyRequirementId: number; 
        finalScore: number;
    }>;
}