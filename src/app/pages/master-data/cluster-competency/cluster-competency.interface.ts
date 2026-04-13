import { Observable } from 'rxjs';
import { ClusterCompetencyRequestBodyDto } from './dtos/cluster-competency-request-body.dto';
import { ClusterCompetencyDto } from './dtos/cluster-competency.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import { InjectionToken } from '@angular/core';

export interface ClusterCompetencyProvider {
  // [CLC001]
  createCluster: (
    requestBody: ClusterCompetencyRequestBodyDto
  ) => Observable<ResponseMaster<'data', ClusterCompetencyDto>>;
  // [CLC002]
  upadateCluster: (
    id: number,
    requestBody: ClusterCompetencyRequestBodyDto
  ) => Observable<ResponseMaster<'data', ClusterCompetencyDto>>;
  // [CLC003]
  deleteCluster: (id: number) => Observable<any>;
  // [CLC004]
  getClusters: (
    params: object
  ) => Observable<PaginationDto<ClusterCompetencyDto>>;
  // [CLC005]
  getClusterById: (
    id: number
  ) => Observable<ObjectDetailDto<ClusterCompetencyDto>>;
  // [CLC006]
  getClusterNameByIdAspect: (id: number) => Observable<ObjectDetailDto<string>>;
}

export const IClusterCompetencyProvider =
  new InjectionToken<ClusterCompetencyProvider>('ClusterCompetencyProvider');
