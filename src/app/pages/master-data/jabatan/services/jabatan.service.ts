import { Injectable } from '@angular/core';
import {
  HttpService,
  ResponseMaster,
} from '../../../../core/services/http.service';
import { JabatanDto } from '../dtos/jabatan.dto';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment';
import { PaginationDto } from '../../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../../core/dtos/object-detail.dto';
import { JabatanProvider } from '../jabatan.interface';
import { JabatanDetailDto } from '../dtos/jabatan-detail.dto';
import { JabatanInsertBodyDto } from '../dtos/jabatan-insert-body.dto';
import { JabatanUpdateBodyDto } from '../dtos/jabatan-update-body.dto';

@Injectable({
  providedIn: 'root',
})
export class JabatanService extends HttpService implements JabatanProvider {
  constructor() {
    super();
  }

  createJabatan(
    requestBody: JabatanInsertBodyDto
  ): Observable<ResponseMaster<'data', JabatanDto>> {
    return this.post<ResponseMaster<'data', JabatanDto>, JabatanInsertBodyDto>(
      environment.BASE_API_URL + '/v1/jabatan',
      requestBody
    );
  }

  upadateJabatan(
    id: number,
    requestBody: JabatanUpdateBodyDto
  ): Observable<ResponseMaster<'data', JabatanDto>> {
    return this.put<ResponseMaster<'data', JabatanDto>, JabatanUpdateBodyDto>(
      environment.BASE_API_URL + '/v1/jabatan',
      id,
      requestBody
    );
  }

  deleteJabatan(id: number): Observable<any> {
    return this.delete(environment.BASE_API_URL + '/v1/jabatan', id);
  }

  getAllJabatan(params: object): Observable<PaginationDto<JabatanDto>> {
    return this.get<PaginationDto<JabatanDto>>(
      environment.BASE_API_URL + '/v1/jabatan',
      params
    );
  }

  getJabatanById(id: number): Observable<ObjectDetailDto<JabatanDetailDto>> {
    return this.show<ObjectDetailDto<JabatanDetailDto>>(
      environment.BASE_API_URL + '/v1/jabatan/' + id
    );
  }

  getJabatanIdByName(name: string): Observable<ObjectDetailDto<number>> {
    return this.show<ObjectDetailDto<number>>(
      environment.BASE_API_URL
    );
  }

  getDetailJabatan(): Observable<ObjectDetailDto<JabatanDto>> {
    return this.show<ObjectDetailDto<JabatanDto>>(
      environment.BASE_API_URL
    );
  }
}
