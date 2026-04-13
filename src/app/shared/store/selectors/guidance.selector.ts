import { createFeatureSelector, createSelector } from '@ngrx/store';
import { GuidanceState } from '../reducers/guidance.reducer';

export const selectGuidanceState = createFeatureSelector<GuidanceState>('guidance');

export const selectGuidanceData = createSelector(
  selectGuidanceState,
  (state: GuidanceState) => (state ? state.data : [])
);

export const selectGuidanceInfo = createSelector(
  selectGuidanceState,
  (state: GuidanceState) =>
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
  selectGuidanceState,
  (state: GuidanceState) => state.loading || false
);
