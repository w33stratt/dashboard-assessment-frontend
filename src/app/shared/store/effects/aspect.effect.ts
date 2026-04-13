import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import * as AspectActions from '../actions/aspect.action';
import { AspectDto } from '../../../pages/master-data/aspect/dtos/aspect.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { MessageUtil } from '../../../core/utils/message.util';
import {
  AspectProvider,
  IAspectProvider,
} from '../../../domain/ports/aspect.interface';
import { Store } from '@ngrx/store';

@Injectable()
export class AspectEffects {
  constructor(
    private actions$: Actions,
    @Inject(IAspectProvider) private readonly aspectService: AspectProvider,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadAspectData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AspectActions.loadAspectData),
      mergeMap((action) =>
        this.aspectService.getAspects(action.params).pipe(
          map((aspectData: PaginationDto<AspectDto>) =>
            AspectActions.loadAspectDataSuccess({ aspectData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to load aspect data', 'error');
            return of(AspectActions.loadAspectDataFailure({ error }));
          })
        )
      )
    )
  );

  createAspect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AspectActions.createAspect),
      mergeMap((action) =>
        this.aspectService.createAspect(action.requestBody).pipe(
          map((response: ResponseMaster<'data', AspectDto>) => {
            this.messageUtil.swalMessage('Create aspect successfully', 'success');
            this.store.dispatch(
              AspectActions.loadAspectData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return AspectActions.createAspectSuccess({ aspect: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to create aspect!', 'error');
            return of(AspectActions.createAspectFailure({ error }));
          })
        )
      )
    )
  );

  updateAspect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AspectActions.updateAspect),
      mergeMap((action) =>
        this.aspectService.upadateAspect(action.id, action.requestBody).pipe(
          map((response) => {
            this.messageUtil.swalMessage('Edit aspect successfully', 'success');
            this.store.dispatch(
              AspectActions.loadAspectData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return AspectActions.updateAspectsuccess({ aspect: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to update aspect!', 'error');
            return of(AspectActions.updateAspectFailure({ error }));
          })
        )
      )
    )
  );

  deleteAspect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AspectActions.deleteAspect),
      mergeMap((action) =>
        this.aspectService.deleteAspect(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete aspect successfully', 'success');
            this.store.dispatch(
              AspectActions.loadAspectData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return AspectActions.deleteAspectsuccess({ id: action.id });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to delete aspect!', 'error');
            return of(AspectActions.deleteAspectFailure({ error }));
          })
        )
      )
    )
  );

  getAspectById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AspectActions.getAspectById),
      switchMap(({ id }) =>
        this.aspectService.getAspectById(id).pipe(
          map((result) =>
            AspectActions.getAspectByIdSuccess({ aspect: result.data })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get aspect by id!',
              'error'
            );
            return of(AspectActions.getAspectByIdFailure({ error }));
          })
        )
      )
    )
  );
}
