import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ClusterState } from '../reducers/cluster.reducer';

export const selectClusterState =
  createFeatureSelector<ClusterState>('cluster');

export const selectClusterData = createSelector(
  selectClusterState,
  (state: ClusterState) => (state ? state.data : [])
);

export const selectClusterInfo = createSelector(
  selectClusterState,
  (state: ClusterState) =>
    state
      ? {
          currentPage: state.pagination.currentPage,
          perPage: state.pagination.perPage,
          totalItems: state.pagination.totalItems,
          totalPage: state.pagination.totalPage,
        }
      : {
          currentPage: 0,
          perPage: 0,
          totalItems: 0,
          totalPage: 0,
        }
);

export const selectLoading = createSelector(
  selectClusterState,
  (state: ClusterState) => state.loading || false
);

export const selectCluster = createSelector(
  selectClusterState,
  (state: ClusterState) => state.cluster
);
