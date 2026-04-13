import { Component, OnDestroy, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import {
  faPlusCircle,
  faPencil,
  faTrash,
  faSadTear,
  faArrowLeft,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { InputTextComponent } from '../../../shared/components/input/input-text/input-text.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { ModalBodyComponent } from '../../../shared/components/modal/components/modal-body/modal-body.component';
import { ModalFooterComponent } from '../../../shared/components/modal/components/modal-footer/modal-footer.component';
import { ActionTypeEnum } from '../../../core/enums/action-type.enum';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { ClusterCompetencyDto } from './dtos/cluster-competency.dto';
import { InputSelectComponent } from '../../../shared/components/input/input-select/input-select.component';
import { CapitalizeFirstLetterPipe } from '../../../shared/pipes/capitalize-first-letter.pipe';
import { Store, select } from '@ngrx/store';
import { loadAspectData } from '../../../shared/store/actions/aspect.action';
import { Observable, Subject, takeUntil } from 'rxjs';
import { AspectDto } from '../aspect/dtos/aspect.dto';
import { selectAspectData } from '../../../shared/store/selectors/aspect.selector';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  selectCluster,
  selectClusterData,
  selectClusterInfo,
  selectLoading,
} from '../../../shared/store/selectors/cluster.selector';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import {
  createCluster,
  deleteCluster,
  loadClusterData,
  updateCluster,
} from '../../../shared/store/actions/cluster.action';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { ClusterCompetencyRequestBodyDto } from './dtos/cluster-competency-request-body.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { DropdownDto } from '../../../core/dtos/dropdown.dto';

@Component({
  selector: 'app-cluster-competency',
  standalone: true,
  imports: [
    LoadingSpinnerComponent,
    HeaderbarComponent,
    ButtonComponent,
    FontAwesomeModule,
    InputTextComponent,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    InputSelectComponent,
    CapitalizeFirstLetterPipe,
    CommonModule,
    ReactiveFormsModule,
    PaginationComponent
  ],
  templateUrl: './cluster-competency.component.html',
  styleUrl: './cluster-competency.component.css',
})
export class ClusterCompetencyComponent implements OnInit, OnDestroy {
  //#region ------------- Font -------------------
  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  //#endregion

  //#region ------------- inisialisasi -------------------
  private unsubscribe$: Subject<void> = new Subject<void>();
  formCluster: FormGroup = <FormGroup>{};
  isClusterModalActive: boolean = false;
  clusterToEdit: ClusterCompetencyDto | undefined;
  actionType: keyof typeof ActionTypeEnum | undefined = undefined;
  aspectData: Array<DropdownDto> = [];
  //#endregion

  //#region ------------- Data -------------------
  aspectData$: Observable<Array<AspectDto>>;
  clusterData$: Observable<Array<ClusterCompetencyDto>>;
  clusterInfo$: Observable<MetaDto>;
  cluster$: Observable<ClusterCompetencyDto | null>;
  loading$: Observable<boolean>;
  userInfo: UserSoeDto = <UserSoeDto>{};
  //#endregion

  constructor(
    private readonly store: Store, 
    private readonly fb: FormBuilder,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.aspectData$ = this.store.select(selectAspectData);
    this.cluster$ = this.store.pipe(select(selectCluster));
    this.clusterData$ = this.store.select(selectClusterData);
    this.clusterInfo$ = this.store.select(selectClusterInfo);
    this.loading$ = this.store.pipe(select(selectLoading));
  }

  ngOnInit(): void {
    this.initForm();
    this.initData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    const params: PaginationParamsDto = {
      page: 1, 
      size: 10
    };
    this.fetchData(params);
    this.fetchDataAspect(params);

    this.aspectData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<AspectDto>) => {
        this.aspectData = data.map((item: AspectDto) => ({
          key: item.id,
          value: item.aspect,
        }));
    });
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  fetchData(params: PaginationParamsDto): void {
    this.store.dispatch(loadClusterData({ params }));
  }

  fetchDataAspect(params: PaginationParamsDto): void {
    this.store.dispatch(loadAspectData({ params }));
  }

  initForm(): void {
    this.formCluster = this.fb.group({
      aspectId: new FormControl<number | null>(null, [Validators.required]),
      clusterCompetency: new FormControl<string>('', [Validators.required, Validators.maxLength(50)]),
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    let requestBody: ClusterCompetencyRequestBodyDto = {
      ...this.formCluster.value
    };
    if (this.actionType === 'CREATE') {
      requestBody = {
        ...requestBody,
        createdBy: this.userInfo.personalNumber
      };
      this.store.dispatch(createCluster({ requestBody }));
    } else if (this.actionType === 'EDIT' && this.clusterToEdit) {
      const clusterId = this.clusterToEdit.id;
      requestBody = {
        ...requestBody,
        updatedBy: this.userInfo.personalNumber
      };
      this.store.dispatch(updateCluster({ id: clusterId, requestBody }));
    }

    this.closeClusterModal();
  }

  showClusterModal(action: keyof typeof ActionTypeEnum, cluster?: ClusterCompetencyDto): void {
    this.formCluster.reset();

    this.isClusterModalActive = true;
    this.actionType = action;

    if (this.actionType === 'EDIT' && cluster) {
      this.clusterToEdit = cluster;
      this.formCluster.patchValue({
        aspectId: this.clusterToEdit.aspectId,
        clusterCompetency: this.clusterToEdit.clusterCompetency
      });
    }
  }

  closeClusterModal(): void {
    this.actionType = undefined;
    this.isClusterModalActive = false;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data ?',
    icon: 'question',
  })
  deleteCluster(id: number): void {
    this.store.dispatch(deleteCluster({ id }));
  }
}
