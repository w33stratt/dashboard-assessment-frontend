import { Injectable } from '@angular/core';
import {
  HttpService,
  ResponseMaster,
} from '../../../../core/services/http.service';
import { MinMaxScoreRequestBodyDto } from '../dtos/min-max-score-request-body.dto';
import { Observable } from 'rxjs';
import { MinMaxScoreDto } from '../dtos/min-max-score.dto';
import { environment } from '../../../../../environments/environment';
import { ObjectDetailDto } from '../../../../core/dtos/object-detail.dto';
import { PaginationDto } from '../../../../core/dtos/pagination.dto';
import { MinMaxScoreProvider } from '../min-max-score.interface';

@Injectable({
  providedIn: 'root',
})
export class MinMaxScoreService
  extends HttpService
  implements MinMaxScoreProvider
{
  constructor() {
    super();
  }

  createScore(
    requestBody: MinMaxScoreRequestBodyDto
  ): Observable<ResponseMaster<'data', MinMaxScoreDto>> {
    return this.post<
      ResponseMaster<'data', MinMaxScoreDto>,
      MinMaxScoreRequestBodyDto
    >(
      environment.BASE_API_URL + '/v1/recommendation-score',
      requestBody
    );
  }

  upadateScore(
    id: number,
    requestBody: MinMaxScoreRequestBodyDto
  ): Observable<ResponseMaster<'data', MinMaxScoreDto>> {
    return this.put<
      ResponseMaster<'data', MinMaxScoreDto>,
      MinMaxScoreRequestBodyDto
    >(
      environment.BASE_API_URL + '/v1/recommendation-score',
      id,
      requestBody
    );
  }

  getScores(params: object): Observable<PaginationDto<MinMaxScoreDto>> {
    return this.get<PaginationDto<MinMaxScoreDto>>(
      environment.BASE_API_URL + '/v1/recommendation-score',
      params
    );
  }

  deleteScore(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL + '/v1/recommendation-score',
      id
    );
  }

  getScoreById(id: number): Observable<ObjectDetailDto<MinMaxScoreDto>> {
    return this.show<ObjectDetailDto<MinMaxScoreDto>>(
      environment.BASE_API_URL + id
    );
  }
}
