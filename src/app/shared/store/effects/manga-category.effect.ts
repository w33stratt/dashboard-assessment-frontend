import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {
  IMangaCategoryProvider,
  MangaCategoryProvider,
} from '../../../domain/ports/manga-category.interface';
import { MessageUtil } from '../../../core/utils/message.util';
import { Store } from '@ngrx/store';
import * as MangaCategoryActions from '../actions/manga-category.action';
import { catchError, map, mergeMap, of } from 'rxjs';
import { PaginationDto2 } from '../../../core/dtos/pagination.dto';
import { MangaCategoryDTO } from '../../../pages/master-data/manga-category/dtos/manga-category.dto';

@Injectable()
export class MangaCategoryEffects {
  constructor(
    private actions$: Actions,
    @Inject(IMangaCategoryProvider)
    private readonly mangaCategoryService: MangaCategoryProvider,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadMangaCategoryData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MangaCategoryActions.loadMangaCategoryData),
      mergeMap((action) =>
        this.mangaCategoryService.getMangaCategorys(action.params).pipe(
          map((mangaCategoryData: PaginationDto2<MangaCategoryDTO>) =>
            MangaCategoryActions.loadMangaCategoryDataSuccess({
              mangaCategoryData,
            })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to load manga category data',
              'error'
            );
            return of(
              MangaCategoryActions.loadMangaCategoryDataFailure({ error })
            );
          })
        )
      )
    )
  );
}
