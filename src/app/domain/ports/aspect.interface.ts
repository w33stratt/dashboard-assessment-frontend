import { Observable } from 'rxjs';
import { PaginationDto } from '../../core/dtos/pagination.dto';
import { AspectDto } from '../../pages/master-data/aspect/dtos/aspect.dto';
import { ObjectDetailDto } from '../../core/dtos/object-detail.dto';
import { AspectRequestBodyDto } from '../../pages/master-data/aspect/dtos/aspect-request-body.dto';
import { ResponseMaster } from '../../core/services/http.service';
import { InjectionToken } from '@angular/core';

export interface AspectProvider {
  // [ASP001]
  createAspect: (
    requestBody: AspectRequestBodyDto
  ) => Observable<ResponseMaster<'data', AspectDto>>;
  // [ASP002]
  upadateAspect: (
    id: number,
    requestBody: AspectRequestBodyDto
  ) => Observable<ResponseMaster<'data', AspectDto>>;
  // [ASP003]
  deleteAspect: (id: number) => Observable<any>;
  // [ASP004]
  getAspects: (params: object) => Observable<PaginationDto<AspectDto>>;
  // [ASP005]
  getAspectById: (id: number) => Observable<ObjectDetailDto<AspectDto>>;
  // [ASP006]
  getAspectNameById: (id: number) => Observable<ObjectDetailDto<string>>;
}
export const IAspectProvider = new InjectionToken<AspectProvider>(
  'AspectProvider'
);
