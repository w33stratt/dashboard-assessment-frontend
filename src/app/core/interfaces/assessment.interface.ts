import { Observable } from "rxjs";
import { AssessmentRequestBodyDto } from "../dtos/assessment-request-body";
import { AssessmentDto } from "../dtos/assessment.dto";
import { ResponseMaster } from "../services/http.service";
import { PaginationDto } from "../dtos/pagination.dto";
import { ObjectDetailDto } from "../dtos/object-detail.dto";
import { ObjectResultDto } from "../dtos/object-result.dto";
import { AssessmentDetailDto } from "../dtos/assessment-detail.dto";
import { AssessmentUpdateBodyDto } from "../dtos/assessment-update-body.dto";

export interface Assessment {
    // [ASM001]
    createAssessment: (requestBody: AssessmentRequestBodyDto) => Observable<ResponseMaster<'data', AssessmentDto>>;
    // [ASM002]
    upadateAssessment: (id: number, requestBody: AssessmentUpdateBodyDto) => Observable<ResponseMaster<'data', AssessmentDto>>;
    // [ASM003]
    deleteAssessment: (id: number) => Observable<any>;
    // [ASM004]
    getAllAssessment: (params: object) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM005]
    getAssessmentById: (id: number) => Observable<ObjectDetailDto<AssessmentDetailDto>>;
    // [ASM006]
    getAssessmentByDinas: (params: object, dinas: string) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM007]
    getAssessmentByPersonalNumber: (params: object, personalNumber: string) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM008]
    getAssessmentByUsernameAssessor: (params: object, username: string) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM009]
    getAssessmentByPersonalNumberAssessorQC: (params: object, personalNumber: string) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM010]
    searchAssessmentByFilters: (filter: object) => Observable<ObjectResultDto<AssessmentDto>>;
    // [ASM011]
    getDraftLaunchAssessment: (params: object) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM012]
    getDraftCorrectionByUsernameAssessor: (params: object, username: string) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM013]
    getDraftCorrectionByPersonalNumberAssessorQC: (params: object, personalNumber: string) => Observable<PaginationDto<AssessmentDto>>;
    // [ASM014]
    getAssessmentDetail: (id: number) => Observable<ObjectDetailDto<AssessmentDto>>;
}