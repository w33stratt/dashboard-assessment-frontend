import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from '../../../core/services/http.service';
import { Observable } from 'rxjs';
import { GuidanceDto } from '../dtos/guidance.dto';
import { environment } from '../../../../environments/environment';
import { PaginationDto } from '../../../core/dtos/pagination.dto';

@Injectable({
  providedIn: 'root'
})
export class GuidanceService extends HttpService {

  constructor() {
    super();
  }

  createGuidance(requestBody: FormData): Observable<ResponseMaster<'data', GuidanceDto>> {
    return this.post<
      ResponseMaster<'data', GuidanceDto>,
      FormData
    >(
      environment.BASE_API_URL + '/v1/guidance',
      requestBody
    );
  }

  upadateGuidance(id: number, requestBody: FormData): Observable<ResponseMaster<'data', GuidanceDto>> {
    return this.put<
      ResponseMaster<'data', GuidanceDto>,
      FormData
    >(
      environment.BASE_API_URL + '/v1/guidance',
      id,
      requestBody
    );
  }

  deleteGuidance(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL + '/v1/guidance',
      id
    );
  }

  getGuidances(params: object): Observable<PaginationDto<GuidanceDto>> {
    return this.get<PaginationDto<GuidanceDto>>(
      environment.BASE_API_URL + '/v1/guidance',
      params
    );
  }
}
