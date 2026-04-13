import { createReducer, on } from '@ngrx/store';
import { MangaCategoryDTO } from '../../../pages/master-data/manga-category/dtos/manga-category.dto';
import * as MangaCategoryActions from '../actions/manga-category.action';

export interface MangaCategoryState {
  data: Array<MangaCategoryDTO>;
  page: number;
  limit: number;
  totalItems: number;
  totalPage: number;
  mangaCategory: MangaCategoryDTO | null;
  error: string | null;
  loading: boolean;
}

export const initialState: MangaCategoryState = {
  data: [],
  page: 0,
  limit: 0,
  totalItems: 0,
  totalPage: 0,
  mangaCategory: null,
  error: null,
  loading: false,
};

export const mangaCategoryReducer = createReducer(
  initialState,
  on(MangaCategoryActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  on(MangaCategoryActions.loadMangaCategoryData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    MangaCategoryActions.loadMangaCategoryDataSuccess,
    (state, { mangaCategoryData }) => ({
      ...state,
      data: mangaCategoryData.data,
      page: mangaCategoryData.pagination.page,
      limit: mangaCategoryData.pagination.limit,
      totalItems: mangaCategoryData.pagination.totalItems,
      totalPages: mangaCategoryData.pagination.totalPages,
      loading: false,
      error: null,
    })
  ),
  on(MangaCategoryActions.loadMangaCategoryDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE MANGA CATEGORY
  on(MangaCategoryActions.createMangaCategory, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    MangaCategoryActions.createMangaCategorySuccess,
    (state, { MangaCategory }) => ({
      ...state,
      data: [MangaCategory, ...state.data],

      pagination: {
        ...state,
        totalItems: state.totalItems + 1,
        totalPage: Math.ceil((state.totalItems + 1) / state.limit),
      },
      loading: false,
      error: null,
    })
  ),
  on(MangaCategoryActions.createMangaCategoryFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE MANGA CATEGORY
  on(MangaCategoryActions.updateMangaCategory, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    MangaCategoryActions.updateMangaCategorysuccess,
    (state, { MangaCategory }) => ({
      ...state,
      data: state.data.map((item) =>
        item.id === MangaCategory.id ? MangaCategory : item
      ),
      loading: false,
      error: null,
    })
  ),
  on(MangaCategoryActions.updateMangaCategoryFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // DELETE MANGA CATEGORY
  on(MangaCategoryActions.deleteMangaCategory, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(MangaCategoryActions.deleteMangaCategorysuccess, (state, { id }) => ({
    ...state,
    data: state.data.filter((item: MangaCategoryDTO) => item.id !== id),
    pagination: {
      ...state,
      totalItems: state.totalItems - 1,
      totalPage: Math.ceil((state.totalItems - 1) / state.limit),
    },
    loading: false,
    error: null,
  })),
  on(MangaCategoryActions.deleteMangaCategoryFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET MANGA CATEGORY BY ID
  on(MangaCategoryActions.getMangaCategoryById, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    MangaCategoryActions.getMangaCategoryByIdSuccess,
    (state, { MangaCategory }) => ({
      ...state,
      MangaCategory,
      loading: false,
      error: null,
    })
  ),
  on(MangaCategoryActions.getMangaCategoryByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  }))
);
