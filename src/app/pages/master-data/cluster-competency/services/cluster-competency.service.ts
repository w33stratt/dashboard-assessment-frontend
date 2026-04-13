import { Injectable } from '@angular/core';
import {
  HttpService,
  ResponseMaster,
} from '../../../../core/services/http.service';
import { ClusterCompetencyRequestBodyDto } from '../dtos/cluster-competency-request-body.dto';
import { Observable } from 'rxjs';
import { ClusterCompetencyDto } from '../dtos/cluster-competency.dto';
import { environment } from '../../../../../environments/environment';
import { PaginationDto } from '../../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../../core/dtos/object-detail.dto';
import { ClusterCompetencyProvider } from '../cluster-competency.interface';

@Injectable({
  providedIn: 'root',
})
export class ClusterCompetencyService
  extends HttpService
  implements ClusterCompetencyProvider
{
  constructor() {
    super();
  }

  createCluster(
    requestBody: ClusterCompetencyRequestBodyDto
  ): Observable<ResponseMaster<'data', ClusterCompetencyDto>> {
    return this.post<
      ResponseMaster<'data', ClusterCompetencyDto>,
      ClusterCompetencyRequestBodyDto
    >(
      environment.BASE_API_URL + '/v1/cluster-competency',
      requestBody
    );
  }

  upadateCluster(
    id: number,
    requestBody: ClusterCompetencyRequestBodyDto
  ): Observable<ResponseMaster<'data', ClusterCompetencyDto>> {
    return this.put<
      ResponseMaster<'data', ClusterCompetencyDto>,
      ClusterCompetencyRequestBodyDto
    >(
      environment.BASE_API_URL + '/v1/cluster-competency',
      id,
      requestBody
    );
  }

  deleteCluster(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL + '/v1/cluster-competency',
      id
    );
  }

  getClusters(params: object): Observable<PaginationDto<ClusterCompetencyDto>> {
    return this.get<PaginationDto<ClusterCompetencyDto>>(
      environment.BASE_API_URL + '/v1/cluster-competency',
      params
    );
  }

  getClusterById(
    id: number
  ): Observable<ObjectDetailDto<ClusterCompetencyDto>> {
    return this.show<ObjectDetailDto<ClusterCompetencyDto>>(
      environment.BASE_API_URL + '/v1/cluster-competency/aspect/' + id
    );
  }

  getClusterNameByIdAspect(id: number): Observable<ObjectDetailDto<string>> {
    return this.show<ObjectDetailDto<string>>(
      environment.BASE_API_URL + '/v1/cluster-competency/aspect/' + id
    );
  }
}
