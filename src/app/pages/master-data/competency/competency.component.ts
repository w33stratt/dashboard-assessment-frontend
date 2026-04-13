import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  faPlusCircle,
  faPencil,
  faTrash,
  faArrowLeft,
  faArrowRight,
  faSadTear,
} from '@fortawesome/free-solid-svg-icons';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { InputTextComponent } from '../../../shared/components/input/input-text/input-text.component';
import { ModalComponent } from '../../../shared/components/modal/modal.component';
import { ModalBodyComponent } from '../../../shared/components/modal/components/modal-body/modal-body.component';
import { ModalFooterComponent } from '../../../shared/components/modal/components/modal-footer/modal-footer.component';
import { InputSelectComponent } from '../../../shared/components/input/input-select/input-select.component';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { ActionTypeEnum } from '../../../core/enums/action-type.enum';
import { CompetencyDto } from './dtos/competency.dto';
import { CapitalizeFirstLetterPipe } from '../../../shared/pipes/capitalize-first-letter.pipe';
import { Store, select } from '@ngrx/store';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Observable, Subject, takeUntil } from 'rxjs';
import {
  selectCompetencyData,
  selectCompetencyInfo,
  selectLoading,
} from '../../../shared/store/selectors/competency.selector';
import { selectClusterData } from '../../../shared/store/selectors/cluster.selector';
import { ClusterCompetencyDto } from '../cluster-competency/dtos/cluster-competency.dto';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import {
  createCompetency,
  deleteCompetency,
  loadCompetencyData,
  updateCompetency,
} from '../../../shared/store/actions/competency.action';
import {
  getAspectById,
  loadAspectData,
} from '../../../shared/store/actions/aspect.action';
import { loadClusterData } from '../../../shared/store/actions/cluster.action';
import { CompetencyRequestBodyDto } from './dtos/competency-request-body.dto';
import { CommonModule } from '@angular/common';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { selectAspectData } from '../../../shared/store/selectors/aspect.selector';
import { AspectDto } from '../aspect/dtos/aspect.dto';
import { DropdownDto } from '../../../core/dtos/dropdown.dto';

@Component({
  selector: 'app-competency',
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
  templateUrl: './competency.component.html',
  styleUrl: './competency.component.css',
})
export class CompetencyComponent implements OnInit, OnDestroy {
  //#region ------------- Font -------------------
  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  //#endregion

  //#region ------------- Init -------------------
  private unsubscribe$: Subject<void> = new Subject<void>();
  formCompetency : FormGroup = <FormGroup>{};
  competencyToEdit: CompetencyDto | undefined;
  isCompetencyModalActive: boolean = false;
  actionType: keyof typeof ActionTypeEnum | undefined = undefined;

  aspectData: Array<DropdownDto> = [];
  clusterDataByAspect: Array<DropdownDto> = [];
  clusterData: Array<ClusterCompetencyDto> = [];
  //#endregion

  //#region ------------- Data -------------------
  competencyData$: Observable<Array<CompetencyDto>>;
  competencyInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;
  aspectData$: Observable<Array<AspectDto>>;
  clusterData$: Observable<Array<ClusterCompetencyDto>>;
  userInfo: UserSoeDto = <UserSoeDto>{};
  //#endregion

  constructor(
    private readonly store: Store, 
    private readonly fb: FormBuilder,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.competencyData$ = this.store.select(selectCompetencyData);
    this.competencyInfo$ = this.store.select(selectCompetencyInfo);
    this.loading$ = this.store.pipe(select(selectLoading));

    this.aspectData$ = this.store.select(selectAspectData);
    this.clusterData$ = this.store.select(selectClusterData);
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
    const params = {
      page: 1,
      size: 10,
    };
    this.fetchDataCompetency(params);
    this.fetchDataAspect(params);
    this.fetchDataCluster(params);

    this.formCompetency.controls['aspectId'].valueChanges.subscribe((val: number) => {
      if (val) {
        this.clusterDataByAspect = this.clusterData.filter((item: ClusterCompetencyDto) => item.aspectId === val).map((item: ClusterCompetencyDto) => ({
          key: item.id,
          value: item.clusterCompetency,
        }));
      } else {
        this.clusterDataByAspect = [];
        this.formCompetency.patchValue({
          clusterCompetencyId: null
        });
      }
    });
    
    this.aspectData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<AspectDto>) => {
        this.aspectData = data.map((item: AspectDto) => ({
          key: item.id,
          value: item.aspect,
        }));
    });
    this.clusterData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<ClusterCompetencyDto>) => {
        this.clusterData = data;
    });
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  loadAspectById(id: number): void {
    this.store.dispatch(getAspectById({ id }));
  }

  fetchDataCompetency(params: PaginationParamsDto): void {
    this.store.dispatch(loadCompetencyData({ params }));
  }

  fetchDataAspect(params: PaginationParamsDto): void {
    this.store.dispatch(loadAspectData({ params }));
  }

  fetchDataCluster(params: PaginationParamsDto): void {
    this.store.dispatch(loadClusterData({ params }));
  }

  initForm(): void {
    this.formCompetency = this.fb.group({
      aspectId: new FormControl<number | null>(null, [Validators.required]),
      clusterCompetencyId: new FormControl<number | null>(null, [Validators.required]),
      competency: new FormControl<string>('', [Validators.required, Validators.maxLength(50)]),
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    let requestBody: CompetencyRequestBodyDto = {
      clusterCompetencyId: this.formCompetency.value.clusterCompetencyId,
      competency: this.formCompetency.value.competency
    };
    if (this.actionType === 'CREATE') {
      requestBody = {
        ...requestBody,
        createdBy: this.userInfo.personalNumber
      };
      this.store.dispatch(createCompetency({ requestBody }));
    } else if (this.actionType === 'EDIT' && this.competencyToEdit) {
      const competencyId = this.competencyToEdit.id;
      requestBody = {
        ...requestBody,
        updatedBy: this.userInfo.personalNumber
      };
      this.store.dispatch(updateCompetency({ id: competencyId, requestBody }));
    }

    this.closeCompetencyModal();
  }

  showCompetencyModal(action: keyof typeof ActionTypeEnum, competency?: CompetencyDto): void {
    this.formCompetency.reset();

    this.isCompetencyModalActive = true;
    this.actionType = action;

    if (this.actionType === 'EDIT' && competency) {
      this.competencyToEdit = competency;
      this.formCompetency.patchValue({
        aspectId: this.competencyToEdit.clusterCompetency.aspect.id,
        clusterCompetencyId: this.competencyToEdit.clusterCompetencyId,
        competency: this.competencyToEdit.competency
      });
    }
  }

  closeCompetencyModal(): void {
    this.actionType = undefined;
    this.isCompetencyModalActive = false;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data ?',
    icon: 'question',
  })
  deleteCompetency(id: number): void {
    this.store.dispatch(deleteCompetency({ id }));
  }
}
