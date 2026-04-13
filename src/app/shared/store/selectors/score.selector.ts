import { createFeatureSelector, createSelector } from '@ngrx/store';
import { ScoreState } from '../reducers/score.reducer';

export const selectScoreState = createFeatureSelector<ScoreState>('score');

export const selectScoreData = createSelector(
  selectScoreState,
  (state: ScoreState) => (state ? state.data : [])
);

export const selectScoreInfo = createSelector(
  selectScoreState,
  (state: ScoreState) =>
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
  selectScoreState,
  (state: ScoreState) => state.loading || false
);

export const selectScore = createSelector(
  selectScoreState,
  (state: ScoreState) => state.score
);
