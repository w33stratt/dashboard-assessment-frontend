import { createReducer, on } from '@ngrx/store';
import { RecommendationDto } from '../../../pages/master-data/recommendation/dtos/recommendation.dto';
import * as RecommendationActions from '../actions/recomendation.action';

export interface RecommendationsState {
  data: Array<RecommendationDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  error: string | null;
  loading: boolean;
}

export const initialState: RecommendationsState = {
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

export const recommendationReducer = createReducer(
  initialState,

  // Set loading
  on(RecommendationActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD RECOMMENDATIONS
  on(RecommendationActions.loadRecommendations, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    RecommendationActions.loadRecommendationsSuccess,
    (state, { Recommendations }) => ({
      ...state,
      data: Recommendations.data,
      pagination: {
        ...state.pagination,
        currentPage: Recommendations.pagination.currentPage,
        perPage: Recommendations.pagination.perPage,
        totalItems: Recommendations.pagination.totalItems,
        totalPage: Recommendations.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(RecommendationActions.loadRecommendationsFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE RECOMMENDATIONS
  on(RecommendationActions.createRecommendation, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    RecommendationActions.createRecommendationsuccess,
    (state, { recommendation }) => ({
      ...state,
      data: [recommendation, ...state.data],
      pagination: {
        ...state.pagination,
        totalItems: state.pagination.totalItems + 1,
        totalPage: Math.ceil(
          (state.pagination.totalItems + 1) / state.pagination.perPage
        ),
      },
      loading: false,
      error: null,
    })
  ),
  on(RecommendationActions.createRecommendationFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE RECOMMENDATIONS
  on(RecommendationActions.updateRecommendation, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    RecommendationActions.updateRecommendationsuccess,
    (state, { recommendation }) => ({
      ...state,
      data: state.data.map((item) =>
        item.id === recommendation.id ? recommendation : item
      ),
      loading: false,
      error: null,
    })
  ),
  on(RecommendationActions.updateRecommendationFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE RECOMMENDATIONS
  on(RecommendationActions.deleteRecommendation, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(RecommendationActions.deleteRecommendationsuccess, (state, { id }) => ({
    ...state,
    data: state.data.filter((item) => item.id !== id),
    pagination: {
      ...state.pagination,
      totalItems: state.pagination.totalItems - 1,
      totalPage: Math.ceil(
        (state.pagination.totalItems - 1) / state.pagination.perPage
      ),
    },
    loading: false,
    error: null,
  })),
  on(RecommendationActions.deleteRecommendationFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET RECOMMENDATIONS BY ID
  on(RecommendationActions.getRecommendationById, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    RecommendationActions.getRecommendationByIdSuccess,
    (state, { recommendation }) => ({
      ...state,
      recommendation: recommendation.data,
      loading: false,
      error: null,
    })
  ),
  on(
    RecommendationActions.getRecommendationByIdFailure,
    (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })
  )
);
