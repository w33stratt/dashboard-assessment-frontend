import { Inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ClusterCompetencyService } from '../../../pages/master-data/cluster-competency/services/cluster-competency.service';
import { MessageUtil } from '../../../core/utils/message.util';
import * as ClusterActions from '../actions/cluster.action';
import { catchError, map, mergeMap, of, switchMap } from 'rxjs';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ClusterCompetencyDto } from '../../../pages/master-data/cluster-competency/dtos/cluster-competency.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { IClusterCompetencyProvider } from '../../../pages/master-data/cluster-competency/cluster-competency.interface';
import { Store } from '@ngrx/store';

@Injectable()
export class ClusterEffects {
  constructor(
    private actions$: Actions,
    @Inject(IClusterCompetencyProvider)
    private readonly clusterService: ClusterCompetencyService,
    public messageUtil: MessageUtil,
    private readonly store: Store
  ) {}

  loadClusterData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClusterActions.loadClusterData),
      mergeMap((action) =>
        this.clusterService.getClusters(action.params).pipe(
          map((ClusterData: PaginationDto<ClusterCompetencyDto>) =>
            ClusterActions.loadClusterDataSuccess({ ClusterData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to load cluster data',
              'error'
            );
            return of(ClusterActions.loadClusterDataFailure({ error }));
          })
        )
      )
    )
  );

  createCluster$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClusterActions.createCluster),
      mergeMap((action) =>
        this.clusterService.createCluster(action.requestBody).pipe(
          map((response: ResponseMaster<'data', ClusterCompetencyDto>) => {
            this.messageUtil.swalMessage('Create cluster competency successfully', 'success');
            this.store.dispatch(
              ClusterActions.loadClusterData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return ClusterActions.createClusterSuccess({ cluster: response.data })
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to create cluster!', 'error');
            return of(ClusterActions.createClusterFailure({ error }));
          })
        )
      )
    )
  );

  updateCluster$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClusterActions.updateCluster),
      mergeMap((action) =>
        this.clusterService.upadateCluster(action.id, action.requestBody).pipe(
          map((response) => {
            this.messageUtil.swalMessage('Edit cluster competency successfully', 'success');
            this.store.dispatch(
              ClusterActions.loadClusterData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return ClusterActions.updateClustersuccess({ cluster: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to update cluster!', 'error');
            return of(ClusterActions.updateClusterFailure({ error }));
          })
        )
      )
    )
  );

  deleteCluster$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClusterActions.deleteCluster),
      mergeMap((action) =>
        this.clusterService.deleteCluster(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete cluster competency successfully', 'success');
            this.store.dispatch(
              ClusterActions.loadClusterData({
                params: {
                  page: 1,
                  size: 10,
                },
              })
            );
            return ClusterActions.deleteClustersuccess({ id: action.id });
        }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to delete cluster!', 'error');
            return of(ClusterActions.deleteClusterFailure({ error }));
          })
        )
      )
    )
  );

  getClusterByAspectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ClusterActions.getClusterByAspectId),
      switchMap(({ aspectId }) =>
        this.clusterService.getClusterById(aspectId).pipe(
          map((result) =>
            ClusterActions.getClusterByAspectIdSuccess({ cluster: result.data })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get cluster by id!',
              'error'
            );
            return of(ClusterActions.getClusterByAspectIdFailure({ error }));
          })
        )
      )
    )
  );
}
