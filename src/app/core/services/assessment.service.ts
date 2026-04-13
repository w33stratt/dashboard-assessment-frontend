import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { Assessment } from '../interfaces/assessment.interface';
import { AssessmentRequestBodyDto } from '../dtos/assessment-request-body';
import { AssessmentDto } from '../dtos/assessment.dto';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PaginationDto } from '../dtos/pagination.dto';
import { ObjectDetailDto } from '../dtos/object-detail.dto';
import { ObjectResultDto } from '../dtos/object-result.dto';
import { AssessmentDetailDto } from '../dtos/assessment-detail.dto';
import { AssessmentUpdateBodyDto } from '../dtos/assessment-update-body.dto';
import { AssessmentRejectRequestBodyDto } from '../dtos/assessment-reject-request-body.dto';

@Injectable({
  providedIn: 'root'
})
export class AssessmentService extends HttpService implements Assessment {

  constructor() {
    super();
  }

  createAssessment(requestBody: AssessmentRequestBodyDto): Observable<ResponseMaster<'data', AssessmentDto>> {
    return this.post<ResponseMaster<'data', AssessmentDto>, AssessmentRequestBodyDto>(
      environment.BASE_API_URL + '/v1/assessment',
      requestBody
    );
  }

  upadateAssessment(id: number, requestBody: AssessmentUpdateBodyDto): Observable<ResponseMaster<'data', AssessmentDto>> {
    return this.put<ResponseMaster<'data', AssessmentDto>, AssessmentUpdateBodyDto>(
      environment.BASE_API_URL + '/v1/assessment',
      id,
      requestBody
    );
  }

  rejectAssessment(id: number, requestBody: AssessmentRejectRequestBodyDto): Observable<ResponseMaster<'data', AssessmentDto>> {
    return this.put<ResponseMaster<'data', AssessmentDto>, AssessmentRejectRequestBodyDto>(
      environment.BASE_API_URL + '/v1/assessment/reject',
      id,
      requestBody
    );
  }

  deleteAssessment(id: number): Observable<any> {
    return this.delete(
      environment.BASE_API_URL + '/v1/assessment',
      id
    );
  }

  getAllAssessment(params: object): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment',
      params
    );
  }

  getAssessmentById(id: number): Observable<ObjectDetailDto<AssessmentDetailDto>> {
    return this.show<ObjectDetailDto<AssessmentDetailDto>>(
      environment.BASE_API_URL + '/v1/assessment/' + id
    );
  }

  getAssessmentByDinas(params: object, dinas: string): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/dinas/' + dinas,
      params
    );
  }

  getAssessmentByPersonalNumber(params: object, personalNumber: string): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/personnel-number/' + personalNumber,
      params
    );
  }

  getAssessmentByUsernameAssessor(params: object, username: string): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/assessor-uname/' + username,
      params
    );
  }

  getAssessmentByPersonalNumberAssessorQC(params: object, personalNumber: string): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/personnel-number-asessorqc/' + personalNumber,
      params
    );
  }

  searchAssessmentByFilters(filter: object): Observable<ObjectResultDto<AssessmentDto>> {
    return this.show<ObjectResultDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment'
    );
  }

  getDraftLaunchAssessment(params: object): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/status/draft',
      params
    );
  }

  getDraftCorrectionByUsernameAssessor(params: object, username: string): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/draft-correction-by-uname-assessor/' + username,
      params
    );
  }

  getDraftCorrectionByPersonalNumberAssessorQC(params: object, personalNumber: string): Observable<PaginationDto<AssessmentDto>> {
    return this.get<PaginationDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/draft-correction-by-personnelnumber-assessorqc/' + personalNumber,
      params
    );
  }

  getAssessmentDetail(id: number): Observable<ObjectDetailDto<AssessmentDto>> {
    return this.show<ObjectDetailDto<AssessmentDto>>(
      environment.BASE_API_URL + '/v1/assessment/' + id
    );
  }
}
