import { createAction, props } from '@ngrx/store';
import { AspectDto } from '../../../pages/master-data/aspect/dtos/aspect.dto';
import { AspectRequestBodyDto } from '../../../pages/master-data/aspect/dtos/aspect-request-body.dto';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import {
  CREATE_ASPECT,
  CREATE_ASPECT_FAILURE,
  CREATE_ASPECT_SUCCESS,
  DELETE_ASPECT,
  DELETE_ASPECT_FAILURE,
  DELETE_ASPECT_SUCCESS,
  GET_ASPECT_BY_ID,
  GET_ASPECT_BY_ID_FAILURE,
  GET_ASPECT_BY_ID_SUCCESS,
  LOAD_ASPECT,
  LOAD_ASPECT_FAILURE,
  LOAD_ASPECT_SUCCESS,
  SET_LOADING,
  UPDATE_ASPECT,
  UPDATE_ASPECT_FAILURE,
  UPDATE_ASPECT_SUCCESS,
} from '../action.types/aspect.action.type';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD ASPECT ACTION
export const loadAspectData = createAction(
  LOAD_ASPECT,
  props<{ params: object }>()
);
export const loadAspectDataSuccess = createAction(
  LOAD_ASPECT_SUCCESS,
  props<{ aspectData: PaginationDto<AspectDto> }>()
);
export const loadAspectDataFailure = createAction(
  LOAD_ASPECT_FAILURE,
  props<{ error: string }>()
);

// CREATE ASPECT ACTION
export const createAspect = createAction(
  CREATE_ASPECT,
  props<{ requestBody: AspectRequestBodyDto }>()
);
export const createAspectSuccess = createAction(
  CREATE_ASPECT_SUCCESS,
  props<{ aspect: AspectDto }>()
);
export const createAspectFailure = createAction(
  CREATE_ASPECT_FAILURE,
  props<{ error: string }>()
);

// UPDATE ASPECT ACTION
export const updateAspect = createAction(
  UPDATE_ASPECT,
  props<{ id: number; requestBody: AspectRequestBodyDto }>()
);
export const updateAspectsuccess = createAction(
  UPDATE_ASPECT_SUCCESS,
  props<{ aspect: AspectDto }>()
);
export const updateAspectFailure = createAction(
  UPDATE_ASPECT_FAILURE,
  props<{ error: string }>()
);

// DELETE ASPECT ACTION
export const deleteAspect = createAction(
  DELETE_ASPECT,
  props<{ id: number }>()
);
export const deleteAspectsuccess = createAction(
  DELETE_ASPECT_SUCCESS,
  props<{ id: number }>()
);
export const deleteAspectFailure = createAction(
  DELETE_ASPECT_FAILURE,
  props<{ error: string }>()
);

// GET ASPECT BY ID
export const getAspectById = createAction(
  GET_ASPECT_BY_ID,
  props<{ id: number }>()
);
export const getAspectByIdSuccess = createAction(
  GET_ASPECT_BY_ID_SUCCESS,
  props<{ aspect: AspectDto }>()
);
export const getAspectByIdFailure = createAction(
  GET_ASPECT_BY_ID_FAILURE,
  props<{ error: string }>()
);
