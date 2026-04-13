import { JenisJabatanEnum } from "../../pages/master-data/jabatan/enums/jenis-jabatan.enum";
import { StatusEnum } from "../enums/status.enum";
import { AssessorQcDto } from "./assessor-qc.dto";

export interface AssessmentDto {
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
    validUntil: string | null,
    createdAt: Date;
    updatedAt: Date;
    assessor_qc: Array<AssessorQcDto>;
    jabatan: {
        id: number;
        jabatan: string;
        jenisJabatan?: keyof typeof JenisJabatanEnum;
    };
}