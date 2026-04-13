import { AssessorQcDto } from "./assessor-qc.dto";

export interface AssessmentUpdateBodyDto {
    assessmentDate: string;
    jabatanId: number;
    assessorOneName: string;
    assessorOneUsername: string;
    assessorTwoName: string;
    assessorTwoUsername: string;
    updatedBy: string;
    assessorQC: Array<AssessorQcDto>;
}