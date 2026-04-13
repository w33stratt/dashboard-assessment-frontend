import { Component, OnDestroy, OnInit } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { MangaCategoryDTO } from './dtos/manga-category.dto';
import { MetaDTO2 } from '../../../core/dtos/pagination.dto';
import { Store, select } from '@ngrx/store';
import {
  selectLoading,
  selectMangaCategory,
  selectMangaCategoryData,
  selectMangaCategoryInfo,
} from '../../../shared/store/selectors/manga-category.selector';
import { PaginationParamsDto, PaginationParamsDto2 } from '../../../core/dtos/pagination-params.dto';
import { loadMangaCategoryData } from '../../../shared/store/actions/manga-category.action';

@Component({
  selector: 'app-manga-category',
  standalone: true,
  imports: [],
  templateUrl: './manga-category.component.html',
  styleUrl: './manga-category.component.css',
})
export class MangaCategoryComponent implements OnInit, OnDestroy {
  //#region ------------- Data -------------------
  mangaCategoryData$: Observable<Array<MangaCategoryDTO>>;
  mangaCategory$: Observable<MangaCategoryDTO | null>;
  mangaCategoryInfo$: Observable<MetaDTO2>;
  loading$: Observable<boolean>;
  //#endregion

  private unsubscribe$: Subject<void> = new Subject<void>();

  constructor(private readonly store: Store) {
    this.mangaCategoryData$ = this.store.select(selectMangaCategoryData);
    this.mangaCategory$ = this.store.pipe(select(selectMangaCategory));
    this.mangaCategoryInfo$ = this.store.select(selectMangaCategoryInfo);
    this.loading$ = this.store.pipe(select(selectLoading));
  }

  ngOnInit(): void {
    this.initData();
  }

  initData(): void {
    const params: PaginationParamsDto2 = {
      page: 1,
      limit: 10,
      // sort_by: 'popular',
    };
    this.fetchData(params);
  }

  fetchData(params: PaginationParamsDto2): void {
    this.store.dispatch(loadMangaCategoryData({ params }));
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }
}
