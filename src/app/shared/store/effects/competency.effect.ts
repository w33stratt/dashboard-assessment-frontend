import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import * as CompetencyActions from '../actions/competency.action';
import { MessageUtil } from '../../../core/utils/message.util';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { CompetencyDto } from '../../../pages/master-data/competency/dtos/competency.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import {
  CompetencyProvider,
  ICompetencyProvider,
} from '../../../pages/master-data/competency/competency.interface';
import { Store } from '@ngrx/store';

@Injectable()
export class CompetencyEffects {
  constructor(
    private actions$: Actions,
    @Inject(ICompetencyProvider)
    private readonly competencyService: CompetencyProvider,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadCompetencyData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CompetencyActions.loadCompetencyData),
      mergeMap((action) =>
        this.competencyService.getCompetencies(action.params).pipe(
          map((CompetencyData: PaginationDto<CompetencyDto>) => 
            CompetencyActions.loadCompetencyDataSuccess({ CompetencyData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to load competency data',
              'error'
            );
            return of(CompetencyActions.loadCompetencyDataFailure({ error }));
          })
        )
      )
    )
  );

  createCompetency$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CompetencyActions.createCompetency),
      mergeMap((action) =>
        this.competencyService.createCompetency(action.requestBody).pipe(
          map((response: ResponseMaster<'data', CompetencyDto>) => {
            this.messageUtil.swalMessage('Create cluster successfully', 'success');
            this.store.dispatch(
              CompetencyActions.loadCompetencyData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return CompetencyActions.createCompetencySuccess({ competency: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to create competency!',
              'error'
            );
            return of(CompetencyActions.createCompetencyFailure({ error }));
          })
        )
      )
    )
  );

  updateCompetency$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CompetencyActions.updateCompetency),
      mergeMap((action) =>
        this.competencyService
          .upadateCompetency(action.id, action.requestBody).pipe(
            map((response) => {
              this.messageUtil.swalMessage('Edit cluster successfully', 'success');
              this.store.dispatch(
                CompetencyActions.loadCompetencyData({
                  params: {
                    page: 1,
                    size: 10,
                  },
                })
              );
              return CompetencyActions.updateCompetencysuccess({ competency: response.data });
            }),
            catchError((error) => {
              this.messageUtil.swalMessage(
                'Failed to update competency!',
                'error'
              );
              return of(CompetencyActions.updateCompetencyFailure({ error }));
            })
          )
      )
    )
  );

  deleteCompetency$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CompetencyActions.deleteCompetency),
      mergeMap((action) =>
        this.competencyService.deleteCompetency(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete cluster successfully', 'success');
            this.store.dispatch(
              CompetencyActions.loadCompetencyData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return CompetencyActions.deleteCompetencysuccess({ id: action.id });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to delete competency!',
              'error'
            );
            return of(CompetencyActions.deleteCompetencyFailure({ error }));
          })
        )
      )
    )
  );

  getCompetencyById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CompetencyActions.getCompetencyById),
      switchMap(({ id }) =>
        this.competencyService.getCompetencyById(id).pipe(
          map((result) =>
            CompetencyActions.getCompetencyByIdSuccess({
              competency: result.data,
            })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get competency by id!',
              'error'
            );
            return of(CompetencyActions.getCompetencyByIdFailure({ error }));
          })
        )
      )
    )
  );
}
