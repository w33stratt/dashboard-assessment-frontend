import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { AssessorQc } from '../interfaces/assessor-qc.interface';
import { AssessorQcDto } from '../dtos/assessor-qc.dto';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { AssessorQcRequestBodyDto } from '../dtos/assessor-qc-request-body.dto';
import { ObjectDetailDto } from '../dtos/object-detail.dto';

@Injectable({
  providedIn: 'root'
})
export class AssessorQcService extends HttpService implements AssessorQc {

  constructor() {
    super();
  }

  createAssessorQc(requestBody: AssessorQcRequestBodyDto): Observable<ResponseMaster<'data', AssessorQcDto>> {
    return this.post<ResponseMaster<'data', AssessorQcDto>, AssessorQcRequestBodyDto>(
      environment.BASE_API_URL,
      requestBody
    );
  }

  upadateAssessorQc(id: number, requestBody: AssessorQcRequestBodyDto): Observable<ResponseMaster<'data', AssessorQcDto>> {
    return this.put<ResponseMaster<'data', AssessorQcDto>, AssessorQcRequestBodyDto>(
      environment.BASE_API_URL,
      id,
      requestBody
    );
  }

  deleteAssessorQc(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL,
      id
    );
  }

  getAssessorQcByIdAssessment(id: number): Observable<ObjectDetailDto<AssessorQcDto>> {
    return this.show<ObjectDetailDto<AssessorQcDto>>(
      environment.BASE_API_URL + id
    );
  }
}
