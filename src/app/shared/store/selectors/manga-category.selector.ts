import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MangaCategoryState } from '../reducers/manga-category.reducer';

export const selectMangaCategoryState =
  createFeatureSelector<MangaCategoryState>('manga-category');

export const selectMangaCategoryData = createSelector(
  selectMangaCategoryState,
  (state: MangaCategoryState) => (state ? state.data : [])
);

export const selectMangaCategoryInfo = createSelector(
  selectMangaCategoryState,
  (state: MangaCategoryState) =>
    state
      ? {
          page: state.page,
          limit: state.limit,
          totalItems: state.totalItems,
          totalPages: state.totalPage,
        }
      : {
          page: 0,
          limit: 0,
          totalItems: 0,
          totalPages: 0,
        }
);

export const selectLoading = createSelector(
  selectMangaCategoryState,
  (state: MangaCategoryState) => state.loading || false
);

export const selectMangaCategory = createSelector(
  selectMangaCategoryState,
  (state: MangaCategoryState) => state.mangaCategory
);
