import { Observable } from "rxjs";
import { DocumentRequestBodyDto } from "../dtos/document-request-body.dto";
import { DocumentDto } from "../dtos/document.dto";
import { ResponseMaster } from "../services/http.service";

export interface Document {
     // [DOC001]
     createDocument: (requestBody: FormData) => Observable<ResponseMaster<'data', DocumentDto>>;
     // [DOC002]
     upadateDocument: (id: number, requestBody: DocumentRequestBodyDto) => Observable<ResponseMaster<'data', DocumentDto>>;
     // [DOC003]
     getDocumentByIdAssessment: (id: number) => Observable<ResponseMaster<'data', DocumentDto>>;
}