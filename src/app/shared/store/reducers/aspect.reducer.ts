import { createReducer, on } from '@ngrx/store';
import * as AspectActions from '../actions/aspect.action';
import { AspectDto } from '../../../pages/master-data/aspect/dtos/aspect.dto';

export interface AspectState {
  data: Array<AspectDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  aspect: AspectDto | null;
  error: string | null;
  loading: boolean;
}

export const initialState: AspectState = {
  data: [],
  pagination: {
    currentPage: 0,
    perPage: 0,
    totalItems: 0,
    totalPage: 0,
  },
  aspect: null,
  error: null,
  loading: false,
};

export const aspectReducer = createReducer(
  initialState,

  // Set loading
  on(AspectActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD ASPECT
  on(AspectActions.loadAspectData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AspectActions.loadAspectDataSuccess, (state, { aspectData }) => ({
    ...state,
    data: aspectData.data,
    pagination: {
      ...state.pagination,
      currentPage: aspectData.pagination.currentPage,
      perPage: aspectData.pagination.perPage,
      totalItems: aspectData.pagination.totalItems,
      totalPage: aspectData.pagination.totalPage,
    },
    loading: false,
    error: null,
  })),
  on(AspectActions.loadAspectDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE ASPECT
  on(AspectActions.createAspect, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AspectActions.createAspectSuccess, (state, { aspect }) => ({
    ...state,
    data: [aspect, ...state.data],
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
  on(AspectActions.createAspectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE ASPECT
  on(AspectActions.updateAspect, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AspectActions.updateAspectsuccess, (state, { aspect }) => ({
    ...state,
    data: state.data.map((item) => (item.id === aspect.id ? aspect : item)),
    loading: false,
    error: null,
  })),
  on(AspectActions.updateAspectFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE ASPECT
  on(AspectActions.deleteAspect, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AspectActions.deleteAspectsuccess, (state, { id }) => ({
    ...state,
    data: state.data.filter((item: AspectDto) => item.id !== id),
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
  on(AspectActions.deleteAspectFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET ASPECT BY ID
  on(AspectActions.getAspectById, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AspectActions.getAspectByIdSuccess, (state, { aspect }) => ({
    ...state,
    aspect,
    loading: false,
    error: null,
  })),
  on(AspectActions.getAspectByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
