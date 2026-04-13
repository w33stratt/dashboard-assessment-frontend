import { Observable } from 'rxjs';
import { ResponseMaster } from '../../../core/services/http.service';
import { JabatanDto } from './dtos/jabatan.dto';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import { InjectionToken } from '@angular/core';
import { JabatanDetailDto } from './dtos/jabatan-detail.dto';
import { JabatanInsertBodyDto } from './dtos/jabatan-insert-body.dto';
import { JabatanUpdateBodyDto } from './dtos/jabatan-update-body.dto';

export interface JabatanProvider {
  // [JBT001]
  createJabatan: (
    requestBody: JabatanInsertBodyDto
  ) => Observable<ResponseMaster<'data', JabatanDto>>;
  // [JBT002]
  upadateJabatan: (
    id: number,
    requestBody: JabatanUpdateBodyDto
  ) => Observable<ResponseMaster<'data', JabatanDto>>;
  // [JBT003]
  deleteJabatan: (id: number) => Observable<any>;
  // [JBT004]
  getAllJabatan: (params: object) => Observable<PaginationDto<JabatanDto>>;
  // [JBT005]
  getJabatanById: (id: number) => Observable<ObjectDetailDto<JabatanDetailDto>>;
  // [JBT006]
  getJabatanIdByName: (name: string) => Observable<ObjectDetailDto<number>>;
  // [JBT007]
  getDetailJabatan: () => Observable<ObjectDetailDto<JabatanDto>>;
}

export const IJabatanProvider = new InjectionToken<JabatanProvider>(
  'JabatanProvider'
);
