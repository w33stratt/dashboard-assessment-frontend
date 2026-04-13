import { createReducer, on } from "@ngrx/store";
import { GuidanceDto } from "../../../pages/guidance/dtos/guidance.dto";
import * as GuidanceActions from '../actions/guidance.action';

export interface GuidanceState {
    data: Array<GuidanceDto>;
    pagination: {
      currentPage: number;
      perPage: number;
      totalItems: number;
      totalPage: number;
    };
    error: string | null;
    loading: boolean;
}

export const initialState: GuidanceState = {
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

export const guidanceReducer = createReducer(
    initialState,
  
    // Set loading
    on(GuidanceActions.setLoading, (state, { loading }) => ({
      ...state,
      loading,
    })),
  
    // LOAD ASPECT
    on(GuidanceActions.loadGuidanceData, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(GuidanceActions.loadGuidanceDataSuccess, (state, { guidanceData }) => ({
      ...state,
      data: guidanceData.data,
      pagination: {
        ...state.pagination,
        currentPage: guidanceData.pagination.currentPage,
        perPage: guidanceData.pagination.perPage,
        totalItems: guidanceData.pagination.totalItems,
        totalPage: guidanceData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })),
    on(GuidanceActions.loadGuidanceDataFailure, (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })),
  
    // CREATE ASPECT
    on(GuidanceActions.createGuidance, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(GuidanceActions.createGuidanceSuccess, (state, { guidance }) => ({
      ...state,
      data: [guidance, ...state.data],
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
    on(GuidanceActions.createGuidanceFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    })),
  
    // UPDATE ASPECT
    on(GuidanceActions.updateGuidance, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(GuidanceActions.updateGuidancesuccess, (state, { guidance }) => ({
      ...state,
      data: state.data.map((item) => (item.id === guidance.id ? guidance : item)),
      loading: false,
      error: null,
    })),
    on(GuidanceActions.updateGuidanceFailure, (state, { error }) => ({
      ...state,
      error,
    })),
  
    // DELETE ASPECT
    on(GuidanceActions.deleteGuidance, (state) => ({
      ...state,
      loading: true,
      error: null,
    })),
    on(GuidanceActions.deleteGuidancesuccess, (state, { id }) => ({
      ...state,
      data: state.data.filter((item: GuidanceDto) => item.id !== id),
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
    on(GuidanceActions.deleteGuidanceFailure, (state, { error }) => ({
      ...state,
      loading: false,
      error,
    }))
  );
  