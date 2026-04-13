import { Component, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import {
  faPlusCircle,
  faPencil,
  faTrash,
  faArrowLeft,
  faArrowRight,
  faSadTear,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { JabatanDto } from './dtos/jabatan.dto';
import { ButtonLinkComponent } from '../../../shared/components/button-link/button-link.component';
import { Router, RouterModule } from '@angular/router';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Store, select } from '@ngrx/store';
import { Observable } from 'rxjs';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import {
  selectJabatan,
  selectJabatanData,
  selectJabatanInfo,
  selectLoading,
} from '../../../shared/store/selectors/jabatan.selector';
import {
  deleteJabatan,
  getJabatanById,
  loadJabatanData,
} from '../../../shared/store/actions/jabatan.action';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { CommonModule } from '@angular/common';
import { ActionTypeEnum } from '../../../core/enums/action-type.enum';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { JabatanDetailDto } from './dtos/jabatan-detail.dto';
import { RemoveSpecialCharacterPipe } from '../../../shared/pipes/remove-special-character.pipe';

@Component({
  selector: 'app-jabatan',
  standalone: true,
  imports: [
    HeaderbarComponent,
    ButtonComponent,
    ButtonLinkComponent,
    FontAwesomeModule,
    RouterModule,
    ReactiveFormsModule,
    LoadingSpinnerComponent,
    CommonModule,
    PaginationComponent,
    RemoveSpecialCharacterPipe
  ],
  templateUrl: './jabatan.component.html',
  styleUrl: './jabatan.component.css',
})
export class JabatanComponent implements OnInit {
  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;

  meta: {
    lastpage: number;
    totalItemsPerPage: number;
    totalItems: number;
    currentPage: number;
  } = {
    lastpage: 0,
    totalItemsPerPage: 0,
    totalItems: 0,
    currentPage: 0,
  };

  jabatanData$: Observable<Array<JabatanDto>>;
  jabatan$: Observable<JabatanDetailDto | null>;
  jabatanInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;

  actionType: keyof typeof ActionTypeEnum | undefined;
  isJabatanModalActive = false;
  jabatanToEdit: JabatanDto | undefined;
  form: FormGroup = <FormGroup>{};

  constructor(
    private readonly router: Router,
    private readonly store: Store
  ) {
    this.jabatanData$ = this.store.select(selectJabatanData);
    this.jabatan$ = this.store.pipe(select(selectJabatan));
    this.jabatanInfo$ = this.store.select(selectJabatanInfo);
    this.loading$ = this.store.pipe(select(selectLoading));
  }

  ngOnInit(): void {
    const params = {
      page: 1,
      size: 10,
    };
    this.fetchDataJabatan(params);
  }

  fetchDataJabatan(params: PaginationParamsDto): void {
    this.store.dispatch(loadJabatanData({ params }));
  }

  fetchJabatanData(id: number): void {
    this.store.dispatch(getJabatanById({ id }));
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data ?',
    icon: 'question',
  })
  deleteJabatan(id: number): void {
    this.store.dispatch(deleteJabatan({ id }));
  }

  editJabatan(id: number): void {
    this.router.navigate(['jabatan/edit', id]);
  }
}
