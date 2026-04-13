import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AspectState } from '../reducers/aspect.reducer';

export const selectAspectState = createFeatureSelector<AspectState>('aspect');

export const selectAspectData = createSelector(
  selectAspectState,
  (state: AspectState) => (state ? state.data : [])
);

export const selectAspectInfo = createSelector(
  selectAspectState,
  (state: AspectState) =>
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
  selectAspectState,
  (state: AspectState) => state.loading || false
);

export const selectAspect = createSelector(
  selectAspectState,
  (state: AspectState) => state.aspect
);
