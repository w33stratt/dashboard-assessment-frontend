import { createAction, props } from '@ngrx/store';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { ClusterCompetencyDto } from '../../../pages/master-data/cluster-competency/dtos/cluster-competency.dto';
import { SET_LOADING } from '../action.types/aspect.action.type';
import {
  CREATE_CLUSTER,
  CREATE_CLUSTER_FAILURE,
  CREATE_CLUSTER_SUCCESS,
  DELETE_CLUSTER,
  DELETE_CLUSTER_FAILURE,
  DELETE_CLUSTER_SUCCESS,
  GET_CLUSTER_BY_ASPECT_ID,
  GET_CLUSTER_BY_ASPECT_ID_FAILURE,
  GET_CLUSTER_BY_ASPECT_ID_SUCCESS,
  LOAD_CLUSTER,
  LOAD_CLUSTER_FAILURE,
  LOAD_CLUSTER_SUCCESS,
  UPDATE_CLUSTER,
  UPDATE_CLUSTER_FAILURE,
  UPDATE_CLUSTER_SUCCESS,
} from '../action.types/cluster.action.type';
import { ClusterCompetencyRequestBodyDto } from '../../../pages/master-data/cluster-competency/dtos/cluster-competency-request-body.dto';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD CLUSTER ACTION
export const loadClusterData = createAction(
  LOAD_CLUSTER,
  props<{ params: object }>()
);

export const loadClusterDataSuccess = createAction(
  LOAD_CLUSTER_SUCCESS,
  props<{ ClusterData: PaginationDto<ClusterCompetencyDto> }>()
);

export const loadClusterDataFailure = createAction(
  LOAD_CLUSTER_FAILURE,
  props<{ error: string }>()
);

// CREATE CLUSTER ACTION
export const createCluster = createAction(
  CREATE_CLUSTER,
  props<{ requestBody: ClusterCompetencyRequestBodyDto }>()
);

export const createClusterSuccess = createAction(
  CREATE_CLUSTER_SUCCESS,
  props<{ cluster: ClusterCompetencyDto }>()
);

export const createClusterFailure = createAction(
  CREATE_CLUSTER_FAILURE,
  props<{ error: string }>()
);

// UPDATE CLUSTER ACTION
export const updateCluster = createAction(
  UPDATE_CLUSTER,
  props<{ id: number; requestBody: ClusterCompetencyRequestBodyDto }>()
);
export const updateClustersuccess = createAction(
  UPDATE_CLUSTER_SUCCESS,
  props<{ cluster: ClusterCompetencyDto }>()
);
export const updateClusterFailure = createAction(
  UPDATE_CLUSTER_FAILURE,
  props<{ error: string }>()
);

// DELETE CLUSTER ACTION
export const deleteCluster = createAction(
  DELETE_CLUSTER,
  props<{ id: number }>()
);
export const deleteClustersuccess = createAction(
  DELETE_CLUSTER_SUCCESS,
  props<{ id: number }>()
);
export const deleteClusterFailure = createAction(
  DELETE_CLUSTER_FAILURE,
  props<{ error: string }>()
);

// GET CLUSTER BY ASPECT ID
export const getClusterByAspectId = createAction(
  GET_CLUSTER_BY_ASPECT_ID,
  props<{ aspectId: number }>()
);
export const getClusterByAspectIdSuccess = createAction(
  GET_CLUSTER_BY_ASPECT_ID_SUCCESS,
  props<{ cluster: ClusterCompetencyDto }>()
);
export const getClusterByAspectIdFailure = createAction(
  GET_CLUSTER_BY_ASPECT_ID_FAILURE,
  props<{ error: string }>()
);
