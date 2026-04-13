import { StatusEnum } from "../enums/status.enum";
import { AssessorQcDto } from "./assessor-qc.dto";
import { JabatanDetailDto } from "../../pages/master-data/jabatan/dtos/jabatan-detail.dto";
import { AssessmentTrackDto } from "./assessment-track.dto";

export interface CompetencyScoresDto {
    id: number;
    score: number;
    competencyRequirement: {
        id: number;
        score: number;
        finalScore: number;
        competency: {
            id: number;
            competency: string;
        };
        clusterRequirement: {
            id: number;
            bobot: number;
            finalBobot: number;
            clusterCompetency: {
                id: number;
                clusterCompetency: string;
                aspect: {
                    id: number;
                    aspect: string;
                };
            };
            clusterCompetencyScores: Array<{
                id: number;
                scoreBobot: number;
            }>;
        };
    };
}

export interface AssessmentDetailDto {
    id: number;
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
    finalRecommendation: string | null;
    status: keyof typeof StatusEnum;
    remarkOfReject: string | null;
    createdBy: string;
    updatedBy: string | null;
    validUntil: Date | null,
    createdAt: Date;
    updatedAt: Date;
    competencyScores: Array<CompetencyScoresDto>;
    jabatan: JabatanDetailDto
    assessor_qc: Array<AssessorQcDto>;
    tracks: Array<AssessmentTrackDto>;
}