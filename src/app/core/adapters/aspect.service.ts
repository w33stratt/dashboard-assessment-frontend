import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from '../services/http.service';
import { Observable } from 'rxjs';
import { AspectDto } from '../../pages/master-data/aspect/dtos/aspect.dto';
import { PaginationDto } from '../dtos/pagination.dto';
import { environment } from '../../../environments/environment';
import { ObjectDetailDto } from '../dtos/object-detail.dto';
import { AspectRequestBodyDto } from '../../pages/master-data/aspect/dtos/aspect-request-body.dto';
import { AspectProvider } from '../../domain/ports/aspect.interface';

@Injectable()
export class AspectService extends HttpService implements AspectProvider {
  constructor() {
    super();
  }

  createAspect(
    requestBody: AspectRequestBodyDto
  ): Observable<ResponseMaster<'data', AspectDto>> {
    return this.post<ResponseMaster<'data', AspectDto>, AspectRequestBodyDto>(
      environment.BASE_API_URL + '/v1/aspect',
      requestBody
    );
  }

  upadateAspect(
    id: number,
    requestBody: AspectRequestBodyDto
  ): Observable<ResponseMaster<'data', AspectDto>> {
    return this.put<ResponseMaster<'data', AspectDto>, AspectRequestBodyDto>(
      environment.BASE_API_URL + '/v1/aspect',
      id,
      requestBody
    );
  }

  deleteAspect(id: number): Observable<any> {
    return this.delete(environment.BASE_API_URL + '/v1/aspect', id);
  }

  getAspects(params: object): Observable<PaginationDto<AspectDto>> {
    return this.get<PaginationDto<AspectDto>>(
      environment.BASE_API_URL + '/v1/aspect',
      params
    );
  }

  getAspectById(id: number): Observable<ObjectDetailDto<AspectDto>> {
    return this.get<ObjectDetailDto<AspectDto>>(
      environment.BASE_API_URL + '/v1/aspect/' + id
    );
  }

  getAspectNameById(id: number): Observable<ObjectDetailDto<string>> {
    return this.show<ObjectDetailDto<string>>(
      environment.BASE_API_URL + id
    );
  }
}
