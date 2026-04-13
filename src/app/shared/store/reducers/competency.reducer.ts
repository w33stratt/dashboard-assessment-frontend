import { createReducer, on } from '@ngrx/store';
import { CompetencyDto } from '../../../pages/master-data/competency/dtos/competency.dto';
import * as CompetencyActions from '../actions/competency.action';

export interface CompetencyState {
  data: Array<CompetencyDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  competency: CompetencyDto | null;
  error: string | null;
  loading: boolean;
}

export const initialState: CompetencyState = {
  data: [],
  pagination: {
    currentPage: 0,
    perPage: 0,
    totalItems: 0,
    totalPage: 0,
  },
  competency: null,
  error: null,
  loading: false,
};

export const competencyReducer = createReducer(
  initialState,

  // Set loading
  on(CompetencyActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD COMPETENCY
  on(CompetencyActions.loadCompetencyData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    CompetencyActions.loadCompetencyDataSuccess,
    (state, { CompetencyData }) => ({
      ...state,
      data: CompetencyData.data,
      pagination: {
        ...state.pagination,
        currentPage: CompetencyData.pagination.currentPage,
        perPage: CompetencyData.pagination.perPage,
        totalItems: CompetencyData.pagination.totalItems,
        totalPage: CompetencyData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(CompetencyActions.loadCompetencyDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE COMPETENCY
  on(CompetencyActions.createCompetency, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(CompetencyActions.createCompetencySuccess, (state, { competency }) => ({
    ...state,
    data: [competency, ...state.data],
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
  on(CompetencyActions.createCompetencyFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE COMPETENCY
  on(CompetencyActions.updateCompetency, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(CompetencyActions.updateCompetencysuccess, (state, { competency }) => ({
    ...state,
    data: state.data.map((item) =>
      item.id === competency.id ? competency : item
    ),
    loading: false,
    error: null,
  })),
  on(CompetencyActions.updateCompetencyFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE COMPETENCY
  on(CompetencyActions.deleteCompetency, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(CompetencyActions.deleteCompetencysuccess, (state, { id }) => ({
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
  on(CompetencyActions.deleteCompetencyFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET COMPETENCY BY ID
  on(CompetencyActions.getCompetencyById, (state) => ({
    ...state,
    loading: false,
    error: null,
  })),
  on(CompetencyActions.getCompetencyByIdSuccess, (state, { competency }) => ({
    ...state,
    competency,
    loading: false,
    error: null,
  })),
  on(CompetencyActions.getCompetencyByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
