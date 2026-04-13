import { Injectable } from '@angular/core';
import { HttpService, ResponseMaster } from './http.service';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';
import { CompetencyScoreRequestBodyDto } from '../dtos/competency-score-request-body.dto';
import { CompetencyScoreDto } from '../dtos/competency-score.dto';
import { Score } from '../interfaces/score.interface';

@Injectable({
  providedIn: 'root'
})
export class ScoreService extends HttpService implements Score {

  constructor() {
    super();
  }

  upadateCompetencyScore(requestBody: Array<CompetencyScoreRequestBodyDto>): Observable<ResponseMaster<'data', Array<CompetencyScoreDto>>> {
    return this.putCustomWithoutId<ResponseMaster<'data', Array<CompetencyScoreDto>>, Array<CompetencyScoreRequestBodyDto>>(
      environment.BASE_API_URL + '/v1/competency-score',
      requestBody
    );
  }
}
