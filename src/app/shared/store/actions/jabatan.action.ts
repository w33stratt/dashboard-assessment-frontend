import { createAction, props } from '@ngrx/store';
import {
  CREATE_JABATAN,
  CREATE_JABATAN_FAILURE,
  CREATE_JABATAN_SUCCESS,
  DELETE_JABATAN,
  DELETE_JABATAN_FAILURE,
  DELETE_JABATAN_SUCCESS,
  GET_JABATAN_BY_ID,
  GET_JABATAN_BY_ID_FAILURE,
  GET_JABATAN_BY_ID_SUCCESS,
  LOAD_JABATAN,
  LOAD_JABATAN_FAILURE,
  LOAD_JABATAN_SUCCESS,
  SET_LOADING,
  UPDATE_JABATAN,
  UPDATE_JABATAN_FAILURE,
  UPDATE_JABATAN_SUCCESS,
} from '../action.types/jabatan.action.type';
import { JabatanDto } from '../../../pages/master-data/jabatan/dtos/jabatan.dto';
import { PaginationDto } from '../../../core/dtos/pagination.dto';
import { JabatanDetailDto } from '../../../pages/master-data/jabatan/dtos/jabatan-detail.dto';
import { JabatanInsertBodyDto } from '../../../pages/master-data/jabatan/dtos/jabatan-insert-body.dto';
import { JabatanUpdateBodyDto } from '../../../pages/master-data/jabatan/dtos/jabatan-update-body.dto';

// SET LOADING
export const setLoading = createAction(
  SET_LOADING,
  props<{ loading: boolean }>()
);

// LOAD JABATAN ACTION
export const loadJabatanData = createAction(
  LOAD_JABATAN,
  props<{ params: object }>()
);

export const loadJabatanDataSuccess = createAction(
  LOAD_JABATAN_SUCCESS,
  props<{ JabatanData: PaginationDto<JabatanDto> }>()
);

export const loadJabatanDataFailure = createAction(
  LOAD_JABATAN_FAILURE,
  props<{ error: string }>()
);

// CREATE JABATAN ACTION
export const createJabatan = createAction(
  CREATE_JABATAN,
  props<{ requestBody: JabatanInsertBodyDto }>()
);

export const createJabatanSuccess = createAction(
  CREATE_JABATAN_SUCCESS,
  props<{ jabatan: JabatanDto }>()
);

export const createJabatanFailure = createAction(
  CREATE_JABATAN_FAILURE,
  props<{ error: string }>()
);

// UPDATE JABATAN ACTION
export const updateJabatan = createAction(
  UPDATE_JABATAN,
  props<{ id: number; requestBody: JabatanUpdateBodyDto }>()
);
export const updateJabatansuccess = createAction(
  UPDATE_JABATAN_SUCCESS,
  props<{ jabatan: JabatanDto }>()
);
export const updateJabatanFailure = createAction(
  UPDATE_JABATAN_FAILURE,
  props<{ error: string }>()
);

// DELETE JABATAN ACTION
export const deleteJabatan = createAction(
  DELETE_JABATAN,
  props<{ id: number }>()
);
export const deleteJabatansuccess = createAction(
  DELETE_JABATAN_SUCCESS,
  props<{ id: number }>()
);
export const deleteJabatanFailure = createAction(
  DELETE_JABATAN_FAILURE,
  props<{ error: string }>()
);

// GET JABATAN BY ID
export const getJabatanById = createAction(
  GET_JABATAN_BY_ID,
  props<{ id: number }>()
);
export const getJabatanByIdSuccess = createAction(
  GET_JABATAN_BY_ID_SUCCESS,
  props<{ jabatan: JabatanDetailDto }>()
);
export const getJabatanByIdFailure = createAction(
  GET_JABATAN_BY_ID_FAILURE,
  props<{ error: string }>()
);
