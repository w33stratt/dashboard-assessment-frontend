import { createReducer, on } from '@ngrx/store';
import { MinMaxScoreDto } from '../../../pages/master-data/min-max-score/dtos/min-max-score.dto';
import * as ScoreActions from '../actions/score.action';

export interface ScoreState {
  data: Array<MinMaxScoreDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  score: MinMaxScoreDto | null;
  error: string | null;
  loading: boolean;
}

export const initialState: ScoreState = {
  data: [],
  pagination: {
    currentPage: 0,
    perPage: 0,
    totalItems: 0,
    totalPage: 0,
  },
  score: null,
  error: null,
  loading: false,
};

export const scoreReducer = createReducer(
  initialState,

  // Set loading
  on(ScoreActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD SCORE
  on(ScoreActions.loadScoreData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ScoreActions.loadScoreDataSuccess, (state, { ScoreData }) => ({
    ...state,
    data: ScoreData.data,
    pagination: {
      ...state.pagination,
      currentPage: ScoreData.pagination.currentPage,
      perPage: ScoreData.pagination.perPage,
      totalItems: ScoreData.pagination.totalItems,
      totalPage: ScoreData.pagination.totalPage,
    },
    loading: false,
    error: null,
  })),
  on(ScoreActions.loadScoreDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE ASPECT
  on(ScoreActions.createScore, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ScoreActions.createScoreSuccess, (state, { score }) => ({
    ...state,
    data: [score, ...state.data],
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
  on(ScoreActions.createScoreFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE SCORE
  on(ScoreActions.updateScore, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ScoreActions.updateScoresuccess, (state, { score }) => ({
    ...state,
    data: state.data.map((item) => (item.id === score.id ? score : item)),
    loading: false,
    error: null,
  })),
  on(ScoreActions.updateScoreFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE SCORE
  on(ScoreActions.deleteScore, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ScoreActions.deleteScoresuccess, (state, { id }) => ({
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
  on(ScoreActions.deleteScoreFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET SCORE BY ID
  on(ScoreActions.getScoreById, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ScoreActions.getScoreByIdSuccess, (state, { score }) => ({
    ...state,
    score,
    loading: false,
    error: null,
  })),
  on(ScoreActions.getScoreyIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
