import { createReducer, on } from "@ngrx/store";
import * as FeedbackActions from '../actions/feedback.action';
import { FeedbackDto } from "../../../pages/feedback/dtos/feedback.dto";

export interface FeedbackState {
    data: Array<FeedbackDto>;
    pagination: {
      currentPage: number;
      perPage: number;
      totalItems: number;
      totalPage: number;
    };
    error: string | null;
    loading: boolean;
}
  
export const initialState: FeedbackState = {
    data: [],
    pagination: {
      currentPage: 0,
      perPage: 0,
      totalItems: 0,
      totalPage: 0,
    },
    error: null,
    loading: false,
};

export const feedbackReducer = createReducer(
    initialState,
  
    // Set loading
    on(FeedbackActions.setLoading, (state, { loading }) => ({
      ...state,
      loading,
    })),
  
    // LOAD ASPECT
    on(FeedbackActions.loadFeedbackData, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(FeedbackActions.loadFeedbackDataSuccess, (state, { feedbackData }) => ({
      ...state,
      data: feedbackData.data,
      pagination: {
        ...state.pagination,
        currentPage: feedbackData.meta.page as number,
        perPage: feedbackData.totalSelected,
        totalItems: feedbackData.totalAll,
        totalPage: feedbackData.totalPage,
      },
      loading: false,
      error: null,
    })),
    on(FeedbackActions.loadFeedbackDataFailure, (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })),
  
    // CREATE ASPECT
    on(FeedbackActions.createFeedback, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(FeedbackActions.createFeedbackSuccess, (state, { feedback }) => ({
      ...state,
      data: [feedback, ...state.data],
      pagination: {
        ...state.pagination,
        totalItems: state.pagination.totalItems + 1,
        totalPage: Math.ceil(
          (state.pagination.totalItems + 1) / state.pagination.perPage
        ),
      },
      loading: false,
      error: null,
    })),
    on(FeedbackActions.createFeedbackFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    }))
);