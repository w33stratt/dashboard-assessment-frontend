import { createAction, props } from '@ngrx/store';
import {
  CREATE_SCORE,
  CREATE_SCORE_FAILURE,
  CREATE_SCORE_SUCCESS,
  DELETE_SCORE,
  DELETE_SCORE_FAILURE,
  DELETE_SCORE_SUCCESS,
  GET_SCORE_BY_ID,
  GET_SCORE_BY_ID_FAILURE,
  GET_SCORE_BY_ID_SUCCESS,
  LOAD_SCORE,
  LOAD_SCORE_FAILURE,
  LOAD_SCORE_SUCCESS,
  SET_LOADING,
  UPDATE_SCORE,
  UPDATE_SCORE_FAILURE,
  UPDATE_SCORE_SUCCESS,
} from '../action.types/score.action.type';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { MinMaxScoreDto } from '../../../pages/master-data/min-max-score/dtos/min-max-score.dto';
import { MinMaxScoreRequestBodyDto } from '../../../pages/master-data/min-max-score/dtos/min-max-score-request-body.dto';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD SCORE ACTION
export const loadScoreData = createAction(
  LOAD_SCORE,
  props<{ params: object }>()
);

export const loadScoreDataSuccess = createAction(
  LOAD_SCORE_SUCCESS,
  props<{ ScoreData: PaginationDto<MinMaxScoreDto> }>()
);

export const loadScoreDataFailure = createAction(
  LOAD_SCORE_FAILURE,
  props<{ error: string }>()
);

// CREATE SCORE ACTION
export const createScore = createAction(
  CREATE_SCORE,
  props<{ requestBody: MinMaxScoreRequestBodyDto }>()
);

export const createScoreSuccess = createAction(
  CREATE_SCORE_SUCCESS,
  props<{ score: MinMaxScoreDto }>()
);

export const createScoreFailure = createAction(
  CREATE_SCORE_FAILURE,
  props<{ error: string }>()
);

// UPDATE SCORE ACTION
export const updateScore = createAction(
  UPDATE_SCORE,
  props<{ id: number; requestBody: MinMaxScoreRequestBodyDto }>()
);
export const updateScoresuccess = createAction(
  UPDATE_SCORE_SUCCESS,
  props<{ score: MinMaxScoreDto }>()
);
export const updateScoreFailure = createAction(
  UPDATE_SCORE_FAILURE,
  props<{ error: string }>()
);

// DELETE SCORE ACTION
export const deleteScore = createAction(DELETE_SCORE, props<{ id: number }>());
export const deleteScoresuccess = createAction(
  DELETE_SCORE_SUCCESS,
  props<{ id: number }>()
);
export const deleteScoreFailure = createAction(
  DELETE_SCORE_FAILURE,
  props<{ error: string }>()
);

// GET SCORE BY ID
export const getScoreById = createAction(
  GET_SCORE_BY_ID,
  props<{ id: number }>()
);
export const getScoreByIdSuccess = createAction(
  GET_SCORE_BY_ID_SUCCESS,
  props<{ score: MinMaxScoreDto }>()
);
export const getScoreyIdFailure = createAction(
  GET_SCORE_BY_ID_FAILURE,
  props<{ error: string }>()
);
