import { Pipe, PipeTransform } from '@angular/core';
import { Observable, Subject, takeUntil } from 'rxjs';
import { RecommendationDto } from '../../pages/master-data/recommendation/dtos/recommendation.dto';
import { Store } from '@ngrx/store';
import { PaginationParamsDto } from '../../core/dtos/pagination-params.dto';
import { loadScoreData } from '../store/actions/score.action';
import { selectScoreData } from '../store/selectors/score.selector';
import { MinMaxScoreDto } from '../../pages/master-data/min-max-score/dtos/min-max-score.dto';

@Pipe({
  name: 'recommendation',
  standalone: true
})
export class RecommendationPipe implements PipeTransform {

  private unsubscribe$: Subject<void> = new Subject<void>();
  scoreData$: Observable<Array<MinMaxScoreDto>>;
  scoreData: Array<MinMaxScoreDto> = [];

  constructor(
    private readonly store: Store, 
  ) {
    this.scoreData$ = this.store.select(selectScoreData);

    this.scoreData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<MinMaxScoreDto>) => {
        this.scoreData = data;
    });
  }

  fetchDataScore(params: PaginationParamsDto): void {
    this.store.dispatch(loadScoreData({ params }));
  }

  transform(value: number, ...args: string[]): string | undefined {
    const recommendations = this.scoreData.filter((item: MinMaxScoreDto) => item.aspect.aspect === args[0]);
    const selectedRecomendation = recommendations.find((item: MinMaxScoreDto) => item.minimum <= value && item.maximum >= value);
    
    return selectedRecomendation?.reccomendation.recommendation;
  }

}
