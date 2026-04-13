import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as ScoreActions from '../actions/score.action';
import { MessageUtil } from '../../../core/utils/message.util';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { MinMaxScoreDto } from '../../../pages/master-data/min-max-score/dtos/min-max-score.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import {
  IScoreProvider,
  MinMaxScoreProvider,
} from '../../../pages/master-data/min-max-score/min-max-score.interface';
import { Store } from '@ngrx/store';

@Injectable()
export class ScoreEffects {
  constructor(
    private actions$: Actions,
    @Inject(IScoreProvider) private readonly scoreService: MinMaxScoreProvider,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadScoreData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ScoreActions.loadScoreData),
      mergeMap((action) =>
        this.scoreService.getScores(action.params).pipe(
          map((ScoreData: PaginationDto<MinMaxScoreDto>) =>
            ScoreActions.loadScoreDataSuccess({ ScoreData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to load score data', 'error');
            return of(ScoreActions.loadScoreDataFailure({ error }));
          })
        )
      )
    )
  );

  createScore$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ScoreActions.createScore),
      mergeMap((action) =>
        this.scoreService.createScore(action.requestBody).pipe(
          map((response: ResponseMaster<'data', MinMaxScoreDto>) => {
            this.messageUtil.swalMessage('Create score successfully', 'success');
            this.store.dispatch(
              ScoreActions.loadScoreData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return ScoreActions.createScoreSuccess({ score: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to create score!', 'error');
            return of(ScoreActions.createScoreFailure({ error }));
          })
        )
      )
    )
  );

  updateScore$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ScoreActions.updateScore),
      mergeMap((action) =>
        this.scoreService.upadateScore(action.id, action.requestBody).pipe(
          map((response) => {
            this.messageUtil.swalMessage('Edit score successfully', 'success');
            this.store.dispatch(
              ScoreActions.loadScoreData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return ScoreActions.updateScoresuccess({ score: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to update score!', 'error');
            return of(ScoreActions.updateScoreFailure({ error }));
          })
        )
      )
    )
  );

  deleteScore$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ScoreActions.deleteScore),
      mergeMap((action) =>
        this.scoreService.deleteScore(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete score successfully', 'success');
            this.store.dispatch(
              ScoreActions.loadScoreData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return ScoreActions.deleteScoresuccess({ id: action.id })
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to delete score!', 'error');
            return of(ScoreActions.deleteScoreFailure({ error }));
          })
        )
      )
    )
  );

  getScoreById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ScoreActions.getScoreById),
      switchMap(({ id }) =>
        this.scoreService.getScoreById(id).pipe(
          map((result) =>
            ScoreActions.getScoreByIdSuccess({ score: result.data })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to get score by id!', 'error');
            return of(ScoreActions.getScoreyIdFailure({ error }));
          })
        )
      )
    )
  );
}
