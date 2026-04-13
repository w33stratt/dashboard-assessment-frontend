import { Observable } from "rxjs";
import { AssessmentTrackDto } from "../dtos/assessment-track.dto";
import { ResponseMaster } from "../services/http.service";
import { AssessmentTrackRequestBodyDto } from "../dtos/assessment-track-request-body.dto";

export interface AssessmentTrack {
    // [ATR001]
    createStatus: (requestBody: AssessmentTrackRequestBodyDto) => Observable<ResponseMaster<'data', AssessmentTrackDto>>;
    // [ATR002]
    upadateStatus: (id: number, requestBody: AssessmentTrackRequestBodyDto) => Observable<ResponseMaster<'data', AssessmentTrackDto>>;
    // [ATR003]
    getTrackByIdAssessment: (params: object, id: number) => Observable<ResponseMaster<'data', Array<AssessmentTrackDto>>>;
}