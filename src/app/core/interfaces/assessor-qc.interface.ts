import { Observable } from "rxjs";
import { AssessorQcRequestBodyDto } from "../dtos/assessor-qc-request-body.dto";
import { AssessorQcDto } from "../dtos/assessor-qc.dto";
import { ResponseMaster } from "../services/http.service";
import { ObjectDetailDto } from "../dtos/object-detail.dto";

export interface AssessorQc {
    // [AQC001]
    createAssessorQc: (requestBody: AssessorQcRequestBodyDto) => Observable<ResponseMaster<'data', AssessorQcDto>>;
    // [AQC002]
    upadateAssessorQc: (id: number, requestBody: AssessorQcRequestBodyDto) => void;
    // [AQC003]
    deleteAssessorQc: (id: number) => Observable<any>;
    // [AQC004]
    getAssessorQcByIdAssessment: (id: number) => Observable<ObjectDetailDto<AssessorQcDto>>;
}