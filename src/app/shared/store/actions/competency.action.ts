import { createAction, props } from '@ngrx/store';
import {
  CREATE_COMPETENCY,
  CREATE_COMPETENCY_FAILURE,
  CREATE_COMPETENCY_SUCCESS,
  DELETE_COMPETENCY,
  DELETE_COMPETENCY_FAILURE,
  DELETE_COMPETENCY_SUCCESS,
  GET_COMPETENCY_BY_ID,
  GET_COMPETENCY_BY_ID_FAILURE,
  GET_COMPETENCY_BY_ID_SUCCESS,
  LOAD_COMPETENCY,
  LOAD_COMPETENCY_FAILURE,
  LOAD_COMPETENCY_SUCCESS,
  SET_LOADING,
  UPDATE_COMPETENCY,
  UPDATE_COMPETENCY_FAILURE,
  UPDATE_COMPETENCY_SUCCESS,
} from '../action.types/competency.action.type';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { CompetencyDto } from '../../../pages/master-data/competency/dtos/competency.dto';
import { CompetencyRequestBodyDto } from '../../../pages/master-data/competency/dtos/competency-request-body.dto';
import { DELETE_CLUSTER_SUCCESS } from '../action.types/cluster.action.type';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD COMPETENCY ACTION
export const loadCompetencyData = createAction(
  LOAD_COMPETENCY,
  props<{ params: object }>()
);

export const loadCompetencyDataSuccess = createAction(
  LOAD_COMPETENCY_SUCCESS,
  props<{ CompetencyData: PaginationDto<CompetencyDto> }>()
);

export const loadCompetencyDataFailure = createAction(
  LOAD_COMPETENCY_FAILURE,
  props<{ error: string }>()
);

// CREATE COMPETENCY ACTION
export const createCompetency = createAction(
  CREATE_COMPETENCY,
  props<{ requestBody: CompetencyRequestBodyDto }>()
);

export const createCompetencySuccess = createAction(
  CREATE_COMPETENCY_SUCCESS,
  props<{ competency: CompetencyDto }>()
);

export const createCompetencyFailure = createAction(
  CREATE_COMPETENCY_FAILURE,
  props<{ error: string }>()
);

// UPDATE COMPETENCY ACTION
export const updateCompetency = createAction(
  UPDATE_COMPETENCY,
  props<{ id: number; requestBody: CompetencyRequestBodyDto }>()
);
export const updateCompetencysuccess = createAction(
  UPDATE_COMPETENCY_SUCCESS,
  props<{ competency: CompetencyDto }>()
);
export const updateCompetencyFailure = createAction(
  UPDATE_COMPETENCY_FAILURE,
  props<{ error: string }>()
);

// DELETE COMPETENCY ACTION
export const deleteCompetency = createAction(
  DELETE_COMPETENCY,
  props<{ id: number }>()
);
export const deleteCompetencysuccess = createAction(
  DELETE_COMPETENCY_SUCCESS,
  props<{ id: number }>()
);
export const deleteCompetencyFailure = createAction(
  DELETE_COMPETENCY_FAILURE,
  props<{ error: string }>()
);

// GET COMPETENCY BY ID
export const getCompetencyById = createAction(
  GET_COMPETENCY_BY_ID,
  props<{ id: number }>()
);
export const getCompetencyByIdSuccess = createAction(
  GET_COMPETENCY_BY_ID_SUCCESS,
  props<{ competency: CompetencyDto }>()
);
export const getCompetencyByIdFailure = createAction(
  GET_COMPETENCY_BY_ID_FAILURE,
  props<{ error: string }>()
);
