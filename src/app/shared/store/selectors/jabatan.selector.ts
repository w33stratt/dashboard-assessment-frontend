import { createFeatureSelector, createSelector } from '@ngrx/store';
import { JabatanState } from '../reducers/jabatan.reducer';

export const selectJabatanState =
  createFeatureSelector<JabatanState>('jabatan');

export const selectJabatanData = createSelector(
  selectJabatanState,
  (state: JabatanState) => (state ? state.data : [])
);

export const selectJabatanInfo = createSelector(
  selectJabatanState,
  (state: JabatanState) =>
    state
      ? {
          currentPage: state.pagination.currentPage,
          perPage: state.pagination.perPage,
          totalItems: state.pagination.totalItems,
          totalPage: state.pagination.totalPage,
        }
      : {
          currentPage: 0,
          perPage: 0,
          totalItems: 0,
          totalPage: 0,
        }
);

export const selectLoading = createSelector(
  selectJabatanState,
  (state: JabatanState) => state.loading || false
);

export const selectJabatan = createSelector(
  selectJabatanState,
  (state: JabatanState) => state.jabatan
);
