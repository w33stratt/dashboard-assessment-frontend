import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from '../services/http.service';
import { MangaCategoryProvider } from '../../domain/ports/manga-category.interface';
import { MangaCategoryRequestBodyDto } from '../../pages/master-data/manga-category/dtos/manga-category-request-body.dto';
import { MangaCategoryDTO } from '../../pages/master-data/manga-category/dtos/manga-category.dto';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PaginationDto2 } from '../dtos/pagination.dto';
import { ObjectDetailDto } from '../dtos/object-detail.dto';

@Injectable({
  providedIn: 'root',
})
export class MangaCategoryService
  extends HttpService
  implements MangaCategoryProvider
{
  constructor() {
    super();
  }

  createMangaCategory(
    requestBody: MangaCategoryRequestBodyDto
  ): Observable<ResponseMaster<'data', MangaCategoryDTO>> {
    return this.post<
      ResponseMaster<'data', MangaCategoryDTO>,
      MangaCategoryRequestBodyDto
    >(environment.BASE_API_URL + '/v1/api/manga-category', requestBody);
  }

  upadateMangaCategory(
    id: number,
    requestBody: MangaCategoryRequestBodyDto
  ): Observable<ResponseMaster<'data', MangaCategoryDTO>> {
    return this.put<
      ResponseMaster<'data', MangaCategoryDTO>,
      MangaCategoryRequestBodyDto
    >(environment.BASE_API_URL + '/v1/api/manga-category', id, requestBody);
  }

  deleteMangaCategory(id: number): Observable<any> {
    return this.delete(environment.BASE_API_URL + '/v1/api/manga-category', id);
  }

  getMangaCategorys(
    params: object
  ): Observable<PaginationDto2<MangaCategoryDTO>> {
    return this.get<PaginationDto2<MangaCategoryDTO>>(
      environment.BASE_API_URL + '/v1/api/manga-category',
      params
    );
  }

  getMangaCategoryById(
    id: number
  ): Observable<ObjectDetailDto<MangaCategoryDTO>> {
    return this.get<ObjectDetailDto<MangaCategoryDTO>>(
      environment.BASE_API_URL + '/v1/api/manga-category/' + id
    );
  }

  getMangaCategoryNameById(id: number): Observable<ObjectDetailDto<string>> {
    return this.show<ObjectDetailDto<string>>(environment.BASE_API_URL + id);
  }
}
