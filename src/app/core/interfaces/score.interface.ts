import { Observable } from "rxjs";
import { ResponseMaster } from "../services/http.service";
import { CompetencyScoreRequestBodyDto } from "../dtos/competency-score-request-body.dto";
import { CompetencyScoreDto } from "../dtos/competency-score.dto";

export interface Score {
    // [SCR002]
    upadateCompetencyScore: (requestBody: Array<CompetencyScoreRequestBodyDto>) => Observable<ResponseMaster<'data', Array<CompetencyScoreDto>>>;
}