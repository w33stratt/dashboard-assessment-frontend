import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CompetencyState } from '../reducers/competency.reducer';

export const selectCompetencyState =
  createFeatureSelector<CompetencyState>('competency');

export const selectCompetencyData = createSelector(
  selectCompetencyState,
  (state: CompetencyState) => (state ? state.data : [])
);

export const selectCompetencyInfo = createSelector(
  selectCompetencyState,
  (state: CompetencyState) =>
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
  selectCompetencyState,
  (state: CompetencyState) => state.loading || false
);

export const selectCompetency = createSelector(
  selectCompetencyState,
  (state: CompetencyState) => state.competency
);
