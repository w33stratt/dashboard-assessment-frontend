import { Injectable } from '@angular/core';
import {
  HttpService,
  ResponseMaster,
} from '../../../../core/services/http.service';
import { RecommendationRequestBodyDto } from '../dtos/recommendation-request-body.dto';
import { RecommendationDto } from '../dtos/recommendation.dto';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { PaginationDto } from '../../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../../core/dtos/object-detail.dto';
import { RecommendationProvider } from '../recommendation.interface';

@Injectable({
  providedIn: 'root',
})
export class RecommendationService
  extends HttpService
  implements RecommendationProvider
{
  constructor() {
    super();
  }

  createRecommendation(
    requestBody: RecommendationRequestBodyDto
  ): Observable<ResponseMaster<'data', RecommendationDto>> {
    return this.post<
      ResponseMaster<'data', RecommendationDto>,
      RecommendationRequestBodyDto
    >(environment.BASE_API_URL + '/v1/recommendation', requestBody);
  }

  upadateRecommendation(
    id: number,
    requestBody: RecommendationRequestBodyDto
  ): Observable<ResponseMaster<'data', RecommendationDto>> {
    return this.put<
      ResponseMaster<'data', RecommendationDto>,
      RecommendationRequestBodyDto
    >(
      environment.BASE_API_URL + '/v1/recommendation',
      id,
      requestBody
    );
  }

  deleteRecommendation(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL + '/v1/recommendation',
      id
    );
  }

  getRecommendations(
    params: object
  ): Observable<PaginationDto<RecommendationDto>> {
    return this.get<PaginationDto<RecommendationDto>>(
      environment.BASE_API_URL + '/v1/recommendation',
      params
    );
  }

  getRecommendationById(
    id: number
  ): Observable<ObjectDetailDto<RecommendationDto>> {
    return this.show<ObjectDetailDto<RecommendationDto>>(
      environment.BASE_API_URL + 'v1/recommendation' + id
    );
  }

  getRecommendationNameById(id: number): Observable<ObjectDetailDto<string>> {
    return this.show<ObjectDetailDto<string>>(
      environment.BASE_API_URL + id
    );
  }
}
