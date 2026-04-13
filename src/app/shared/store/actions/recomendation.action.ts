import { createAction, props } from '@ngrx/store';
import { PaginationDto } from '../../../core/dtos/pagination.dto';

import { RecommendationDto } from '../../../pages/master-data/recommendation/dtos/recommendation.dto';
import { RecommendationRequestBodyDto } from '../../../pages/master-data/recommendation/dtos/recommendation-request-body.dto';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import {
  CREATE_RECOMMENDATION,
  CREATE_RECOMMENDATION_FAILURE,
  CREATE_RECOMMENDATION_SUCCESS,
  DELETE_RECOMMENDATION,
  DELETE_RECOMMENDATION_FAILURE,
  DELETE_RECOMMENDATION_SUCCESS,
  GET_RECOMMENDATION_BY_ID,
  GET_RECOMMENDATION_BY_ID_FAILURE,
  GET_RECOMMENDATION_BY_ID_SUCCESS,
  LOAD_RECOMMENDATION,
  LOAD_RECOMMENDATION_FAILURE,
  LOAD_RECOMMENDATION_SUCCESS,
  UPDATE_RECOMMENDATION,
  UPDATE_RECOMMENDATION_FAILURE,
  UPDATE_RECOMMENDATION_SUCCESS,
} from '../action.types/recomendation.action.type';
import { SET_LOADING } from '../action.types/aspect.action.type';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD RECOMMENDATION ACTION
export const loadRecommendations = createAction(
  LOAD_RECOMMENDATION,
  props<{ params: object }>()
);
export const loadRecommendationsSuccess = createAction(
  LOAD_RECOMMENDATION_SUCCESS,
  props<{ Recommendations: PaginationDto<RecommendationDto> }>()
);
export const loadRecommendationsFailure = createAction(
  LOAD_RECOMMENDATION_FAILURE,
  props<{ error: string }>()
);

// CREATE RECOMMENDATION ACTION
export const createRecommendation = createAction(
  CREATE_RECOMMENDATION,
  props<{ requestBody: RecommendationRequestBodyDto }>()
);
export const createRecommendationsuccess = createAction(
  CREATE_RECOMMENDATION_SUCCESS,
  props<{ recommendation: RecommendationDto }>()
);
export const createRecommendationFailure = createAction(
  CREATE_RECOMMENDATION_FAILURE,
  props<{ error: string }>()
);

// UPDATE RECOMMENDATION ACTION
export const updateRecommendation = createAction(
  UPDATE_RECOMMENDATION,
  props<{ id: number; requestBody: RecommendationRequestBodyDto }>()
);
export const updateRecommendationsuccess = createAction(
  UPDATE_RECOMMENDATION_SUCCESS,
  props<{ recommendation: RecommendationDto }>()
);
export const updateRecommendationFailure = createAction(
  UPDATE_RECOMMENDATION_FAILURE,
  props<{ error: string }>()
);

// DELETE RECOMMENDATION ACTION
export const deleteRecommendation = createAction(
  DELETE_RECOMMENDATION,
  props<{ id: number }>()
);
export const deleteRecommendationsuccess = createAction(
  DELETE_RECOMMENDATION_SUCCESS,
  props<{ id: number }>()
);
export const deleteRecommendationFailure = createAction(
  DELETE_RECOMMENDATION_FAILURE,
  props<{ error: string }>()
);

// GET RECOMMENDATION BY ID
export const getRecommendationById = createAction(
  GET_RECOMMENDATION_BY_ID,
  props<{ id: number }>()
);
export const getRecommendationByIdSuccess = createAction(
  GET_RECOMMENDATION_BY_ID_SUCCESS,
  props<{ recommendation: ObjectDetailDto<RecommendationDto> }>()
);
export const getRecommendationByIdFailure = createAction(
  GET_RECOMMENDATION_BY_ID_FAILURE,
  props<{ error: string }>()
);
