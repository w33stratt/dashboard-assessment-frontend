import { createFeatureSelector, createSelector } from "@ngrx/store";
import { AssessmentState } from "../reducers/assessment.reducer";

export const selectAssessmentState = createFeatureSelector<AssessmentState>('assessment');

export const selectAssessmentData = createSelector(
  selectAssessmentState,
  (state: AssessmentState) => (state ? state.data : [])
);

export const selectAssessmentInfo = createSelector(
  selectAssessmentState,
  (state: AssessmentState) =>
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
  selectAssessmentState,
  (state: AssessmentState) => state.loading || false
);

export const selectAssessment = createSelector(
  selectAssessmentState,
  (state: AssessmentState) => state.assessment
);