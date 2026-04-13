import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import * as GuidanceActions from '../actions/guidance.action';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { ResponseMaster } from '../../../core/services/http.service';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { MessageUtil } from '../../../core/utils/message.util';
import { Store } from '@ngrx/store';
import { GuidanceService } from '../../../pages/guidance/services/guidance.service';
import { GuidanceDto } from '../../../pages/guidance/dtos/guidance.dto';

@Injectable()
export class GuidanceEffects {
  constructor(
    private actions$: Actions,
    private readonly guidanceService: GuidanceService,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadGuidanceData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GuidanceActions.loadGuidanceData),
      mergeMap((action) =>
        this.guidanceService.getGuidances(action.params).pipe(
          map((guidanceData: PaginationDto<GuidanceDto>) =>
            GuidanceActions.loadGuidanceDataSuccess({ guidanceData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to load guidance data', 'error');
            return of(GuidanceActions.loadGuidanceDataFailure({ error }));
          })
        )
      )
    )
  );

  createGuidance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GuidanceActions.createGuidance),
      mergeMap((action) =>
        this.guidanceService.createGuidance(action.requestBody).pipe(
          map((response: ResponseMaster<'data', GuidanceDto>) => {
            this.messageUtil.swalMessage('Create guidance successfully', 'success');
            this.store.dispatch(
              GuidanceActions.loadGuidanceData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return GuidanceActions.createGuidanceSuccess({ guidance: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to create guidance!', 'error');
            return of(GuidanceActions.createGuidanceFailure({ error }));
          })
        )
      )
    )
  );

  updateGuidance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GuidanceActions.updateGuidance),
      mergeMap((action) =>
        this.guidanceService.upadateGuidance(action.id, action.requestBody).pipe(
          map((response) => {
            this.messageUtil.swalMessage('Edit guidance successfully', 'success');
            this.store.dispatch(
              GuidanceActions.loadGuidanceData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return GuidanceActions.updateGuidancesuccess({ guidance: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to update guidance!', 'error');
            return of(GuidanceActions.updateGuidanceFailure({ error }));
          })
        )
      )
    )
  );

  deleteGuidance$ = createEffect(() =>
    this.actions$.pipe(
      ofType(GuidanceActions.deleteGuidance),
      mergeMap((action) =>
        this.guidanceService.deleteGuidance(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete guidance successfully', 'success');
            this.store.dispatch(
              GuidanceActions.loadGuidanceData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return GuidanceActions.deleteGuidancesuccess({ id: action.id });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to delete guidance!', 'error');
            return of(GuidanceActions.deleteGuidanceFailure({ error }));
          })
        )
      )
    )
  );
}
