import { Observable } from 'rxjs';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import { MinMaxScoreDto } from './dtos/min-max-score.dto';
import { MinMaxScoreRequestBodyDto } from './dtos/min-max-score-request-body.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { InjectionToken } from '@angular/core';

export interface MinMaxScoreProvider {
  // [SCR001]
  createScore: (
    requestBody: MinMaxScoreRequestBodyDto
  ) => Observable<ResponseMaster<'data', MinMaxScoreDto>>;
  // [SCR002]
  upadateScore: (
    id: number,
    requestBody: MinMaxScoreRequestBodyDto
  ) => Observable<ResponseMaster<'data', MinMaxScoreDto>>;
  // [SCR003]
  getScores: (params: object) => Observable<PaginationDto<MinMaxScoreDto>>;
  // [SCR004]
  getScoreById: (id: number) => Observable<ObjectDetailDto<MinMaxScoreDto>>;
  // [SCR005]
  deleteScore: (id: number) => Observable<any>;
}

export const IScoreProvider = new InjectionToken<MinMaxScoreProvider>(
  'MinMaxScoreProvider'
);
