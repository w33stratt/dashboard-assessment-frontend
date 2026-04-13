import { Observable } from 'rxjs';
import { MangaCategoryRequestBodyDto } from '../../pages/master-data/manga-category/dtos/manga-category-request-body.dto';
import { MangaCategoryDTO } from '../../pages/master-data/manga-category/dtos/manga-category.dto';
import { ResponseMaster } from '../../core/services/http.service';
import { PaginationDto2 } from '../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../core/dtos/object-detail.dto';
import { InjectionToken } from '@angular/core';

export interface MangaCategoryProvider {
  // [ASP001]
  createMangaCategory: (
    requestBody: MangaCategoryRequestBodyDto
  ) => Observable<ResponseMaster<'data', MangaCategoryDTO>>;
  // [ASP002]
  upadateMangaCategory: (
    id: number,
    requestBody: MangaCategoryRequestBodyDto
  ) => Observable<ResponseMaster<'data', MangaCategoryDTO>>;
  // [ASP003]
  deleteMangaCategory: (id: number) => Observable<any>;
  // [ASP004]
  getMangaCategorys: (
    params: object
  ) => Observable<PaginationDto2<MangaCategoryDTO>>;
  // [ASP005]
  getMangaCategoryById: (
    id: number
  ) => Observable<ObjectDetailDto<MangaCategoryDTO>>;
  // [ASP006]
  getMangaCategoryNameById: (id: number) => Observable<ObjectDetailDto<string>>;
}
export const IMangaCategoryProvider = new InjectionToken<MangaCategoryProvider>(
  'MangaCategoryProvider'
);
