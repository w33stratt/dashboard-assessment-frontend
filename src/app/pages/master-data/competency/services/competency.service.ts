import { Injectable } from '@angular/core';
import {
  HttpService,
  ResponseMaster,
} from '../../../../core/services/http.service';
import { CompetencyRequestBodyDto } from '../dtos/competency-request-body.dto';
import { Observable } from 'rxjs';
import { CompetencyDto } from '../dtos/competency.dto';
import { environment } from '../../../../../environments/environment';
import { PaginationDto } from '../../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../../core/dtos/object-detail.dto';
import { CompetencyProvider } from '../competency.interface';

@Injectable({
  providedIn: 'root',
})
export class CompetencyService
  extends HttpService
  implements CompetencyProvider
{
  constructor() {
    super();
  }

  createCompetency(
    requestBody: CompetencyRequestBodyDto
  ): Observable<ResponseMaster<'data', CompetencyDto>> {
    return this.post<
      ResponseMaster<'data', CompetencyDto>,
      CompetencyRequestBodyDto
    >(environment.BASE_API_URL + '/v1/competency', requestBody);
  }

  upadateCompetency(
    id: number,
    requestBody: CompetencyRequestBodyDto
  ): Observable<ResponseMaster<'data', CompetencyDto>> {
    return this.put<
      ResponseMaster<'data', CompetencyDto>,
      CompetencyRequestBodyDto
    >(environment.BASE_API_URL + '/v1/competency', id, requestBody);
  }

  deleteCompetency(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL + '/v1/competency',
      id
    );
  }

  getCompetencies(params: object): Observable<PaginationDto<CompetencyDto>> {
    return this.get<PaginationDto<CompetencyDto>>(
      environment.BASE_API_URL + '/v1/competency',
      params
    );
  }

  getCompetencyById(id: number): Observable<ObjectDetailDto<CompetencyDto>> {
    return this.show<ObjectDetailDto<CompetencyDto>>(
      environment.BASE_API_URL + id
    );
  }

  getCompetencyByIdCluster(
    id: number
  ): Observable<ObjectDetailDto<CompetencyDto>> {
    return this.show<ObjectDetailDto<CompetencyDto>>(
      environment.BASE_API_URL + id
    );
  }
}
