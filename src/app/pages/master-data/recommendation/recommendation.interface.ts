import { Observable } from 'rxjs';
import { ResponseMaster } from '../../../core/services/http.service';
import { RecommendationRequestBodyDto } from './dtos/recommendation-request-body.dto';
import { RecommendationDto } from './dtos/recommendation.dto';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import { InjectionToken } from '@angular/core';

export interface RecommendationProvider {
  // [RCM001]
  createRecommendation: (
    requestBody: RecommendationRequestBodyDto
  ) => Observable<ResponseMaster<'data', RecommendationDto>>;
  // [RCM002]
  upadateRecommendation: (
    id: number,
    requestBody: RecommendationRequestBodyDto
  ) => Observable<ResponseMaster<'data', RecommendationDto>>;
  // [RCM003]
  deleteRecommendation: (id: number) => Observable<any>;
  // [RCM004]
  getRecommendations: (
    params: object
  ) => Observable<PaginationDto<RecommendationDto>>;
  // [RCM005]
  getRecommendationById: (
    id: number
  ) => Observable<ObjectDetailDto<RecommendationDto>>;
  // [RCM006]
  getRecommendationNameById: (
    id: number
  ) => Observable<ObjectDetailDto<string>>;
}

export const IRecommendationProvider =
  new InjectionToken<RecommendationProvider>('RecommendationProvider');
