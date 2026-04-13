import { createReducer, on } from '@ngrx/store';
import { ClusterCompetencyDto } from '../../../pages/master-data/cluster-competency/dtos/cluster-competency.dto';
import * as ClusterActions from '../actions/cluster.action';

export interface ClusterState {
  data: Array<ClusterCompetencyDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  cluster: ClusterCompetencyDto | null;
  error: string | null;
  loading: boolean;
}

export const initialState: ClusterState = {
  data: [],
  pagination: {
    currentPage: 0,
    perPage: 0,
    totalItems: 0,
    totalPage: 0,
  },
  cluster: null,
  error: null,
  loading: false,
};

export const clusterReducer = createReducer(
  initialState,

  // Set loading
  on(ClusterActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD CLUSTER
  on(ClusterActions.loadClusterData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ClusterActions.loadClusterDataSuccess, (state, { ClusterData }) => ({
    ...state,
    data: ClusterData.data,
    pagination: {
      ...state.pagination,
      currentPage: ClusterData.pagination.currentPage,
      perPage: ClusterData.pagination.perPage,
      totalItems: ClusterData.pagination.totalItems,
      totalPage: ClusterData.pagination.totalPage,
    },
    loading: false,
    error: null,
  })),
  on(ClusterActions.loadClusterDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE CLUSTER
  on(ClusterActions.createCluster, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ClusterActions.createClusterSuccess, (state, { cluster }) => ({
    ...state,
    data: [cluster, ...state.data],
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
  on(ClusterActions.createClusterFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE CLUSTER
  on(ClusterActions.updateCluster, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ClusterActions.updateClustersuccess, (state, { cluster }) => ({
    ...state,
    data: state.data.map((item) => (item.id === cluster.id ? cluster : item)),
    loading: false,
    error: null,
  })),
  on(ClusterActions.updateClusterFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE CLUSTER
  on(ClusterActions.deleteCluster, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(ClusterActions.deleteClustersuccess, (state, { id }) => ({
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
  on(ClusterActions.deleteClusterFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET CLUSTER BY ID
  on(ClusterActions.getClusterByAspectId, (state) => ({
    ...state,
    loading: false,
    error: null,
  })),
  on(ClusterActions.getClusterByAspectIdSuccess, (state, { cluster }) => ({
    ...state,
    cluster,
    loading: false,
    error: null,
  })),
  on(ClusterActions.getClusterByAspectIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
