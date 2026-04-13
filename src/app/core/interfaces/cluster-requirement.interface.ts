import { Observable } from "rxjs";
import { ClusterRequirementRequestBodyDto } from "../dtos/cluster-requirement-request-body.dto";
import { ClusterRequirementDto } from "../dtos/cluster-requirement.dto";
import { ResponseMaster } from "../services/http.service";

export interface ClusterRequirement {
    // [CLR002]
    upadateClusterRequirement: (requestBody: Array<ClusterRequirementRequestBodyDto>) => Observable<ResponseMaster<'data', ClusterRequirementDto>>;
}