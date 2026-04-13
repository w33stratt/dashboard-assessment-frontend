import { JenisJabatanEnum } from "../enums/jenis-jabatan.enum";
import { StatusRequirementEnum } from "../enums/status-requirement.enum";

export interface MasterCompetencyRequirementsDto {
    id: number; 
    competencyId: number;
    competency: {
        id: number;
        competency: string;
        clusterCompetency: {
            id: number;
            clusterCompetency: string;
            aspect: {
                id: number;
                aspect: string;
            };
        };
    };
    score: number;
    finalScore: number;
}

export interface ClusterRequirementsDto {
    id: number;
    jabatanId: number;
    clusterCompetencyId: number;
    bobot: number;
    createdBy: string;
    updatedBy: string | null; 
    createdAt: string;
    updatedAt: string;
    masterCompetencyRequirements: Array<MasterCompetencyRequirementsDto>;
}

export interface JabatanDetailDto {
    id: number;
    jabatan: string;
    jenisJabatan: keyof typeof JenisJabatanEnum;
    statusRequirement: keyof typeof StatusRequirementEnum;
    aspectCalculate: Array<string>;
    createdBy: string;
    updatedBy: string | null;
    createdAt: string;
    updatedAt: string;
    clusterRequirements: Array<ClusterRequirementsDto>;
}