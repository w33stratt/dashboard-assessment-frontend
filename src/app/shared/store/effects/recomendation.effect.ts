import { Inject, Injectable } from '@angular/core';
import { RecommendationService } from '../../../pages/master-data/recommendation/services/recommendation.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as RecommendationActions from '../actions/recomendation.action';
import { catchError, map, mergeMap, of } from 'rxjs';
import { MessageUtil } from '../../../core/utils/message.util';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { RecommendationDto } from '../../../pages/master-data/recommendation/dtos/recommendation.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { IRecommendationProvider } from '../../../pages/master-data/recommendation/recommendation.interface';
import { Store } from '@ngrx/store';

@Injectable()
export class RecomendationEffects {
  constructor(
    private actions$: Actions,
    @Inject(IRecommendationProvider)
    private readonly recommendationService: RecommendationService,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadRecommendationsData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecommendationActions.loadRecommendations),
      mergeMap((action) =>
        this.recommendationService.getRecommendations(action.params).pipe(
          map((Recommendations: PaginationDto<RecommendationDto>) =>
            RecommendationActions.loadRecommendationsSuccess({ Recommendations })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to load recommendation data',
              'error'
            );
            return of(
              RecommendationActions.loadRecommendationsFailure({ error })
            );
          })
        )
      )
    )
  );

  createRecommendation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecommendationActions.createRecommendation),
      mergeMap((action) =>
        this.recommendationService
          .createRecommendation(action.requestBody).pipe(
            map((response: ResponseMaster<'data', RecommendationDto>) => {
              this.messageUtil.swalMessage('Create recommendation successfully', 'success');
              this.store.dispatch(
                RecommendationActions.loadRecommendations({
                  params: {
                    page: 1,
                    size: 10,
                  },
                })
              );
              return RecommendationActions.createRecommendationsuccess({ recommendation: response.data });
            }),
            catchError((error) => {
              this.messageUtil.swalMessage(
                'Failed to create recommendation!',
                'error'
              );
              return of(
                RecommendationActions.createRecommendationFailure({ error })
              );
            })
          )
      )
    )
  );

  updateRecommendation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecommendationActions.updateRecommendation),
      mergeMap((action) =>
        this.recommendationService
          .upadateRecommendation(action.id, action.requestBody).pipe(
            map((response) => {
              this.messageUtil.swalMessage('Edit recommendation successfully', 'success');
              this.store.dispatch(
                RecommendationActions.loadRecommendations({
                  params: {
                    page: 1,
                    size: 10,
                  },
                })
              );
              return RecommendationActions.updateRecommendationsuccess({ recommendation: response.data });
            }),
            catchError((error) => {
              this.messageUtil.swalMessage(
                'Failed to update recommendation!',
                'error'
              );
              return of(
                RecommendationActions.updateRecommendationFailure({ error })
              );
            })
          )
      )
    )
  );

  deleteRecommendation$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecommendationActions.deleteRecommendation),
      mergeMap((action) =>
        this.recommendationService.deleteRecommendation(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete recommendation successfully', 'success');
            this.store.dispatch(
              RecommendationActions.loadRecommendations({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return RecommendationActions.deleteRecommendationsuccess({ id: action.id })
          }),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to delete recommendation!',
              'error'
            );
            return of(
              RecommendationActions.deleteRecommendationFailure({ error })
            );
          })
        )
      )
    )
  );

  getRecommendationById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(RecommendationActions.getRecommendationById),
      mergeMap((action) =>
        this.recommendationService.getRecommendationById(action.id).pipe(
          map((recommendation) =>
            RecommendationActions.getRecommendationByIdSuccess({
              recommendation,
            })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get recommendation by id!',
              'error'
            );
            return of(
              RecommendationActions.getRecommendationByIdFailure({ error })
            );
          })
        )
      )
    )
  );
}
