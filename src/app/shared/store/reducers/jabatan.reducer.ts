import { createReducer, on } from '@ngrx/store';
import { JabatanDto } from '../../../pages/master-data/jabatan/dtos/jabatan.dto';
import * as JabatanActions from '../actions/jabatan.action';
import { JabatanDetailDto } from '../../../pages/master-data/jabatan/dtos/jabatan-detail.dto';

export interface JabatanState {
  data: Array<JabatanDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  jabatan: JabatanDetailDto | null;
  error: string | null;
  loading: boolean;
}

export const initialState: JabatanState = {
  data: [],
  pagination: {
    currentPage: 0,
    perPage: 0,
    totalItems: 0,
    totalPage: 0,
  },
  jabatan: null,
  error: null,
  loading: false,
};

export const jabatanReducer = createReducer(
  initialState,

  // Set loading
  on(JabatanActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD JABATAN
  on(JabatanActions.loadJabatanData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(JabatanActions.loadJabatanDataSuccess, (state, { JabatanData }) => ({
    ...state,
    data: JabatanData.data,
    pagination: {
      ...state.pagination,
      currentPage: JabatanData.pagination.currentPage,
      perPage: JabatanData.pagination.perPage,
      totalItems: JabatanData.pagination.totalItems,
      totalPage: JabatanData.pagination.totalPage,
    },
    loading: false,
    error: null,
  })),
  on(JabatanActions.loadJabatanDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE JABATAN
  on(JabatanActions.createJabatan, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(JabatanActions.createJabatanSuccess, (state, { jabatan }) => ({
    ...state,
    data: [jabatan, ...state.data],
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
  on(JabatanActions.createJabatanFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE JABATAN
  on(JabatanActions.updateJabatan, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(JabatanActions.updateJabatansuccess, (state, { jabatan }) => ({
    ...state,
    data: state.data.map((item) => (item.id === jabatan.id ? jabatan : item)),
    loading: false,
    error: null,
  })),
  on(JabatanActions.updateJabatanFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE JABATAN
  on(JabatanActions.deleteJabatan, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(JabatanActions.deleteJabatansuccess, (state, { id }) => ({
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
  on(JabatanActions.deleteJabatanFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET JABATAN BY ID
  on(JabatanActions.getJabatanById, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(JabatanActions.getJabatanByIdSuccess, (state, { jabatan }) => ({
    ...state,
    jabatan,
    loading: false,
    error: null,
  })),
  on(JabatanActions.getJabatanByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
