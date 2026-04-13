import { Observable } from "rxjs";
import { ResponseMaster } from "../services/http.service";
import { CompetencyRequirementRequestBodyDto } from "../dtos/competency-requirement-request-body.dto";
import { CompetencyRequirementDto } from "../dtos/competency-requirement.dto";

export interface CompetencyRequirement {
    // [CMR002]
    upadateCompetencyRequirement: (requestBody: Array<CompetencyRequirementRequestBodyDto>) => Observable<ResponseMaster<'data', Array<CompetencyRequirementDto>>>;
}