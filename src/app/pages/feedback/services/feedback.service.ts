import { Injectable } from '@angular/core';
import { HttpService } from '../../../core/services/http.service';
import { FeedbackResultDto } from '../dtos/feedback-result.dto';
import { FeedbackDto } from '../dtos/feedback.dto';
import { Observable } from 'rxjs';
import { FeedbackRequestBodyDto } from '../dtos/feedback-request-body.dto';
import { environment } from '../../../../environments/environment';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService extends HttpService {

  constructor() {
    super();
  }

  getFeedbackData(params: PaginationParamsDto): Observable<FeedbackResultDto<FeedbackDto>> {
    return this.get<FeedbackResultDto<FeedbackDto>>(
      environment.FEEDBACK_API_URL + '/review?app=dashboard-assessment-center',
      params
    );
  }

  createFeedback(requestBody: FeedbackRequestBodyDto): Observable<FeedbackDto> {
    return this.post(
      environment.FEEDBACK_API_URL + '/review',
      requestBody
    );
  }
}
