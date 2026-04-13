import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CompetencyRequirement } from '../interfaces/competency-requirement.interface';
import { CompetencyRequirementRequestBodyDto } from '../dtos/competency-requirement-request-body.dto';
import { CompetencyRequirementDto } from '../dtos/competency-requirement.dto';

@Injectable({
  providedIn: 'root'
})
export class CompetencyRequirementService extends HttpService implements CompetencyRequirement {

  constructor() {
    super();
  }

  upadateCompetencyRequirement(requestBody: Array<CompetencyRequirementRequestBodyDto>): Observable<ResponseMaster<'data', Array<CompetencyRequirementDto>>> {
    return this.putCustomWithoutId<ResponseMaster<'data', Array<CompetencyRequirementDto>>, Array<CompetencyRequirementRequestBodyDto>>(
      environment.BASE_API_URL + '/v1/competency-requirement',
      requestBody
    );
  }
}
