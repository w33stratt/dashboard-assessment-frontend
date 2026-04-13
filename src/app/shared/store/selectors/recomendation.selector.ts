import { createFeatureSelector, createSelector } from '@ngrx/store';
import { RecommendationsState } from '../reducers/recomendation.reducer';

export const selectRecommendationState =
  createFeatureSelector<RecommendationsState>('recommendations');

export const selectRecommendationData = createSelector(
  selectRecommendationState,
  (state: RecommendationsState) => (state ? state.data : [])
);

export const selectRecommendationInfo = createSelector(
  selectRecommendationState,
  (state: RecommendationsState) =>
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
  selectRecommendationState,
  (state: RecommendationsState) => state.loading || false
);
