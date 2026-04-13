import { createFeatureSelector, createSelector } from "@ngrx/store";
import { FeedbackState } from "../reducers/feedback.reducer";

export const selectFeedbackState = createFeatureSelector<FeedbackState>('feedback');

export const selectFeedbackData = createSelector(
  selectFeedbackState,
  (state: FeedbackState) => (state ? state.data : [])
);

export const selectFeedbackInfo = createSelector(
  selectFeedbackState,
  (state: FeedbackState) =>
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
  selectFeedbackState,
  (state: FeedbackState) => state.loading || false
);