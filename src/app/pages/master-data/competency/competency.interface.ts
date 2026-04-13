import { Observable } from 'rxjs';
import { ResponseMaster } from '../../../core/services/http.service';
import { CompetencyDto } from './dtos/competency.dto';
import { CompetencyRequestBodyDto } from './dtos/competency-request-body.dto';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import { InjectionToken } from '@angular/core';

export interface CompetencyProvider {
  // [CMP001]
  createCompetency: (
    requestBody: CompetencyRequestBodyDto
  ) => Observable<ResponseMaster<'data', CompetencyDto>>;
  // [CMP002]
  upadateCompetency: (
    id: number,
    requestBody: CompetencyRequestBodyDto
  ) => Observable<ResponseMaster<'data', CompetencyDto>>;
  // [CMP003]
  deleteCompetency: (id: number) => Observable<any>;
  // [CMP004]
  getCompetencies: (params: object) => Observable<PaginationDto<CompetencyDto>>;
  // [CMP005]
  getCompetencyById: (id: number) => Observable<ObjectDetailDto<CompetencyDto>>;
  // [CMP006]
  getCompetencyByIdCluster: (
    id: number
  ) => Observable<ObjectDetailDto<CompetencyDto>>;
}

export const ICompetencyProvider = new InjectionToken<CompetencyProvider>(
  'CompetencyProvider'
);
