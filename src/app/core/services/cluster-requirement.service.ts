import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { ClusterRequirement } from '../interfaces/cluster-requirement.interface';
import { ClusterRequirementRequestBodyDto } from '../dtos/cluster-requirement-request-body.dto';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ObjectDetailDto } from '../dtos/object-detail.dto';
import { ClusterRequirementDto } from '../dtos/cluster-requirement.dto';

@Injectable({
  providedIn: 'root'
})
export class ClusterRequirementService extends HttpService implements ClusterRequirement {

  constructor() {
    super();
  }

  upadateClusterRequirement(requestBody: Array<ClusterRequirementRequestBodyDto>): Observable<ResponseMaster<'data', Array<ClusterRequirementDto>>> {
    return this.putCustomWithoutId<ResponseMaster<'data', Array<ClusterRequirementDto>>, Array<ClusterRequirementRequestBodyDto>>(
      environment.BASE_API_URL + '/v1/cluster-requirement',
      requestBody
    );
  }
}
