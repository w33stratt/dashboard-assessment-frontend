import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { AssessmentTrack } from '../interfaces/assessment-track.interface';
import { AssessmentTrackRequestBodyDto } from '../dtos/assessment-track-request-body.dto';
import { AssessmentTrackDto } from '../dtos/assessment-track.dto';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { FinalizationRequestBodyDto } from '../dtos/finalization-request-body.dto';

@Injectable({
  providedIn: 'root'
})
export class AssessmentTrackService extends HttpService implements AssessmentTrack {

  constructor() {
    super();
  }

  createStatus(requestBody: AssessmentTrackRequestBodyDto): Observable<ResponseMaster<'data', AssessmentTrackDto>> {
    return this.post<ResponseMaster<'data', AssessmentTrackDto>, AssessmentTrackRequestBodyDto>(
      environment.BASE_API_URL,
      requestBody
    );
  }

  upadateStatus(id: number, requestBody: AssessmentTrackRequestBodyDto): Observable<ResponseMaster<'data', AssessmentTrackDto>> {
    return this.put<ResponseMaster<'data', AssessmentTrackDto>, AssessmentTrackRequestBodyDto>(
      environment.BASE_API_URL + '/v1/assessment-track',
      id,
      requestBody
    );
  }

  finalization(id: number, requestBody: FinalizationRequestBodyDto): Observable<ResponseMaster<'data', AssessmentTrackDto>> {
    return this.put<ResponseMaster<'data', AssessmentTrackDto>, FinalizationRequestBodyDto>(
      environment.BASE_API_URL + '/v1/assessment-track/finalization',
      id,
      requestBody
    );
  }

  getTrackByIdAssessment(params: object, id: number): Observable<ResponseMaster<'data', Array<AssessmentTrackDto>>> {
    return this.get<ResponseMaster<'data', Array<AssessmentTrackDto>>>(
      environment.BASE_API_URL + '/v1/assessment-track/by-assessment/' + id,
      params
    );
  }
}
