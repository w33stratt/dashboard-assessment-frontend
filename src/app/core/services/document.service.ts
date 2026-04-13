import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { Document } from '../interfaces/document.interface';
import { DocumentRequestBodyDto } from '../dtos/document-request-body.dto';
import { DocumentDto } from '../dtos/document.dto';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DocumentService extends HttpService implements Document {

  constructor() {
    super();
  }

  createDocument(requestBody: FormData): Observable<ResponseMaster<'data', DocumentDto>> {
    return this.post<ResponseMaster<'data', DocumentDto>, FormData>(
      environment.BASE_API_URL + '/v1/document',
      requestBody
    );
  }

  upadateDocument(id: number, requestBody: DocumentRequestBodyDto): Observable<ResponseMaster<'data', DocumentDto>> {
    return this.put<ResponseMaster<'data', DocumentDto>, DocumentRequestBodyDto>(
      environment.BASE_API_URL,
      id,
      requestBody
    );
  }

  getDocumentByIdAssessment(id: number): Observable<ResponseMaster<'data', DocumentDto>> {
    return this.show<ResponseMaster<'data', DocumentDto>>(
      environment.BASE_API_URL + '/v1/document/assessment/' + id
    );
  }
}
