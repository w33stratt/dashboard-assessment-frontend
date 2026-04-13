import { createAction, props } from '@ngrx/store';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { 
    CREATE_GUIDANCE, 
    CREATE_GUIDANCE_FAILURE, 
    CREATE_GUIDANCE_SUCCESS, 
    DELETE_GUIDANCE, 
    DELETE_GUIDANCE_FAILURE, 
    DELETE_GUIDANCE_SUCCESS, 
    LOAD_GUIDANCE, 
    LOAD_GUIDANCE_FAILURE, 
    LOAD_GUIDANCE_SUCCESS, 
    SET_LOADING, 
    UPDATE_GUIDANCE, 
    UPDATE_GUIDANCE_FAILURE, 
    UPDATE_GUIDANCE_SUCCESS 
} from '../action.types/guidance.action.type';
import { GuidanceDto } from '../../../pages/guidance/dtos/guidance.dto';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD GUIDANCE ACTION
export const loadGuidanceData = createAction(
  LOAD_GUIDANCE,
  props<{ params: object }>()
);
export const loadGuidanceDataSuccess = createAction(
  LOAD_GUIDANCE_SUCCESS,
  props<{ guidanceData: PaginationDto<GuidanceDto> }>()
);
export const loadGuidanceDataFailure = createAction(
  LOAD_GUIDANCE_FAILURE,
  props<{ error: string }>()
);

// CREATE GUIDANCE ACTION
export const createGuidance = createAction(
  CREATE_GUIDANCE,
  props<{ requestBody: FormData }>()
);
export const createGuidanceSuccess = createAction(
  CREATE_GUIDANCE_SUCCESS,
  props<{ guidance: GuidanceDto }>()
);
export const createGuidanceFailure = createAction(
  CREATE_GUIDANCE_FAILURE,
  props<{ error: string }>()
);

// UPDATE GUIDANCE ACTION
export const updateGuidance = createAction(
  UPDATE_GUIDANCE,
  props<{ id: number; requestBody: FormData }>()
);
export const updateGuidancesuccess = createAction(
  UPDATE_GUIDANCE_SUCCESS,
  props<{ guidance: GuidanceDto }>()
);
export const updateGuidanceFailure = createAction(
  UPDATE_GUIDANCE_FAILURE,
  props<{ error: string }>()
);

// DELETE GUIDANCE ACTION
export const deleteGuidance = createAction(
  DELETE_GUIDANCE,
  props<{ id: number }>()
);
export const deleteGuidancesuccess = createAction(
  DELETE_GUIDANCE_SUCCESS,
  props<{ id: number }>()
);
export const deleteGuidanceFailure = createAction(
  DELETE_GUIDANCE_FAILURE,
  props<{ error: string }>()
);
