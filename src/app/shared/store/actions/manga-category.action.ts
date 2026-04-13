import { createAction, props } from '@ngrx/store';
import {
  CREATE_MANGA_CATEGORY,
  CREATE_MANGA_CATEGORY_FAILURE,
  CREATE_MANGA_CATEGORY_SUCCESS,
  DELETE_MANGA_CATEGORY,
  DELETE_MANGA_CATEGORY_FAILURE,
  DELETE_MANGA_CATEGORY_SUCCESS,
  GET_MANGA_CATEGORY_BY_ID,
  GET_MANGA_CATEGORY_BY_ID_FAILURE,
  GET_MANGA_CATEGORY_BY_ID_SUCCESS,
  LOAD_MANGA_CATEGORY,
  LOAD_MANGA_CATEGORY_FAILURE,
  LOAD_MANGA_CATEGORY_SUCCESS,
  SET_LOADING,
  UPDATE_MANGA_CATEGORY,
  UPDATE_MANGA_CATEGORY_FAILURE,
  UPDATE_MANGA_CATEGORY_SUCCESS,
} from '../action.types/manga-category.type';
import {
  PaginationDto,
  PaginationDto2,
} from '../../../core/dtos/pagination.dto';
import { MangaCategoryDTO } from '../../../pages/master-data/manga-category/dtos/manga-category.dto';
import { MangaCategoryRequestBodyDto } from '../../../pages/master-data/manga-category/dtos/manga-category-request-body.dto';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

export const loadMangaCategoryData = createAction(
  LOAD_MANGA_CATEGORY,
  props<{ params: object }>()
);

export const loadMangaCategoryDataSuccess = createAction(
  LOAD_MANGA_CATEGORY_SUCCESS,
  props<{ mangaCategoryData: PaginationDto2<MangaCategoryDTO> }>()
);
export const loadMangaCategoryDataFailure = createAction(
  LOAD_MANGA_CATEGORY_FAILURE,
  props<{ error: string }>()
);

// CREATE MangaCategory ACTION
export const createMangaCategory = createAction(
  CREATE_MANGA_CATEGORY,
  props<{ requestBody: MangaCategoryRequestBodyDto }>()
);
export const createMangaCategorySuccess = createAction(
  CREATE_MANGA_CATEGORY_SUCCESS,
  props<{ MangaCategory: MangaCategoryDTO }>()
);
export const createMangaCategoryFailure = createAction(
  CREATE_MANGA_CATEGORY_FAILURE,
  props<{ error: string }>()
);

// UPDATE MangaCategory ACTION
export const updateMangaCategory = createAction(
  UPDATE_MANGA_CATEGORY,
  props<{ id: number; requestBody: MangaCategoryRequestBodyDto }>()
);
export const updateMangaCategorysuccess = createAction(
  UPDATE_MANGA_CATEGORY_SUCCESS,
  props<{ MangaCategory: MangaCategoryDTO }>()
);
export const updateMangaCategoryFailure = createAction(
  UPDATE_MANGA_CATEGORY_FAILURE,
  props<{ error: string }>()
);

// DELETE MangaCategory ACTION
export const deleteMangaCategory = createAction(
  DELETE_MANGA_CATEGORY,
  props<{ id: number }>()
);
export const deleteMangaCategorysuccess = createAction(
  DELETE_MANGA_CATEGORY_SUCCESS,
  props<{ id: number }>()
);
export const deleteMangaCategoryFailure = createAction(
  DELETE_MANGA_CATEGORY_FAILURE,
  props<{ error: string }>()
);

// GET MangaCategory BY ID
export const getMangaCategoryById = createAction(
  GET_MANGA_CATEGORY_BY_ID,
  props<{ id: number }>()
);
export const getMangaCategoryByIdSuccess = createAction(
  GET_MANGA_CATEGORY_BY_ID_SUCCESS,
  props<{ MangaCategory: MangaCategoryDTO }>()
);
export const getMangaCategoryByIdFailure = createAction(
  GET_MANGA_CATEGORY_BY_ID_FAILURE,
  props<{ error: string }>()
);
