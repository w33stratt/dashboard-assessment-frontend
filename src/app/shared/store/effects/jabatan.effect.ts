import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  IJabatanProvider,
  JabatanProvider,
} from '../../../pages/master-data/jabatan/jabatan.interface';
import { MessageUtil } from '../../../core/utils/message.util';
import { JabatanDto } from '../../../pages/master-data/jabatan/dtos/jabatan.dto';
import * as JabatanActions from '../actions/jabatan.action';
import { mergeMap, map, catchError, of, switchMap } from 'rxjs';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';

@Injectable()
export class JabatanEffects {
  constructor(
    private actions$: Actions,
    @Inject(IJabatanProvider) private readonly jabatanService: JabatanProvider,
    public messageUtil: MessageUtil,
    private readonly router: Router,
    private readonly store: Store
  ) {}

  loadJabatanData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JabatanActions.loadJabatanData),
      mergeMap((action) =>
        this.jabatanService.getAllJabatan(action.params).pipe(
          map((JabatanData: PaginationDto<JabatanDto>) => 
            JabatanActions.loadJabatanDataSuccess({ JabatanData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to load jabatan data',
              'error'
            );
            return of(JabatanActions.loadJabatanDataFailure({ error }));
          })
        )
      )
    )
  );

  createJabatan$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JabatanActions.createJabatan),
      mergeMap((action) =>
        this.jabatanService.createJabatan(action.requestBody).pipe(
          map((response: ResponseMaster<'data', JabatanDto>) => {
            this.messageUtil.swalMessage('Create jabatan successfully', 'success');
            this.router.navigate(['jabatan']);
            return JabatanActions.createJabatanSuccess({ jabatan: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to create jabatan!', 'error');
            return of(JabatanActions.createJabatanFailure({ error }));
          })
        )
      )
    )
  );

  updateJabatan$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JabatanActions.updateJabatan),
      mergeMap((action) =>
        this.jabatanService
          .upadateJabatan(action.id, action.requestBody).pipe(
            map((response) => {
              this.messageUtil.swalMessage('Edit jabatan successfully', 'success');
              this.router.navigate(['jabatan']);
              return JabatanActions.updateJabatansuccess({ jabatan: response.data });
            }),
            catchError((error) => {
              this.messageUtil.swalMessage(
                'Failed to update competency!',
                'error'
              );
              return of(JabatanActions.updateJabatanFailure({ error }));
            })
          )
      )
    )
  );

  deleteCompetency$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JabatanActions.deleteJabatan),
      mergeMap((action) =>
        this.jabatanService.deleteJabatan(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete jabatan successfully', 'success');
            this.store.dispatch(
              JabatanActions.loadJabatanData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return JabatanActions.deleteJabatansuccess({ id: action.id });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to delete jabatan!',
              'error'
            );
            return of(JabatanActions.deleteJabatanFailure({ error }));
          })
        )
      )
    )
  );

  getJabatanById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(JabatanActions.getJabatanById),
      switchMap(({ id }) =>
        this.jabatanService.getJabatanById(id).pipe(
          map((result) =>
            JabatanActions.getJabatanByIdSuccess({ jabatan: result.data })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get jabatan by id!',
              'error'
            );
            return of(JabatanActions.getJabatanByIdFailure({ error }));
          })
        )
      )
    )
  );
}
