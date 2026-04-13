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
import { CapitalizeFirstLetterPipe } from '../../../shared/pipes/capitalize-first-letter.pipe';
import { MinMaxScoreDto } from './dtos/min-max-score.dto';
import { Store, select } from '@ngrx/store';
import { Observable, Subject, takeUntil } from 'rxjs';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import {
  selectScore,
  selectScoreData,
  selectScoreInfo,
} from '../../../shared/store/selectors/score.selector';
import { selectLoading } from '../../../shared/store/selectors/score.selector';
import {
  createScore,
  deleteScore,
  loadScoreData,
  updateScore,
} from '../../../shared/store/actions/score.action';
import { CommonModule } from '@angular/common';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MinMaxScoreRequestBodyDto } from './dtos/min-max-score-request-body.dto';
import { AspectDto } from '../aspect/dtos/aspect.dto';
import { selectAspectData } from '../../../shared/store/selectors/aspect.selector';
import { loadAspectData } from '../../../shared/store/actions/aspect.action';
import { selectRecommendationData } from '../../../shared/store/selectors/recomendation.selector';
import { RecommendationDto } from '../recommendation/dtos/recommendation.dto';
import { loadRecommendations } from '../../../shared/store/actions/recomendation.action';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { InputNumberComponent } from '../../../shared/components/input/input-number/input-number.component';
import { DropdownDto } from '../../../core/dtos/dropdown.dto';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';

@Component({
  selector: 'app-min-max-score',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    HeaderbarComponent,
    ButtonComponent,
    FontAwesomeModule,
    InputTextComponent,
    InputNumberComponent,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    InputSelectComponent,
    CapitalizeFirstLetterPipe,
    CommonModule,
    LoadingSpinnerComponent,
    PaginationComponent
  ],
  templateUrl: './min-max-score.component.html',
  styleUrl: './min-max-score.component.css',
})
export class MinMaxScoreComponent implements OnInit, OnDestroy {
  //#region ------------- Font -------------------
  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  //#endregion

  //#region ------------- Data -------------------
  scoreData$: Observable<Array<MinMaxScoreDto>>;
  score$: Observable<MinMaxScoreDto | null>;
  scoreInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;
  aspectData$: Observable<AspectDto[]>;
  recommendationData$: Observable<Array<RecommendationDto>>;
  userInfo: UserSoeDto = <UserSoeDto>{};
  //#endregion

  //#region ------------- Init -------------------
  private unsubscribe$: Subject<void> = new Subject<void>();
  aspectData: Array<DropdownDto> = [];

  recommendationData: Array<DropdownDto> = [];
  actionType: keyof typeof ActionTypeEnum | undefined;
  isScoreModalActive = false;
  scoreToEdit: MinMaxScoreDto | undefined;
  formScore : FormGroup = <FormGroup>{};
  //#endregion

  constructor(
    private readonly store: Store, 
    private readonly fb: FormBuilder,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.aspectData$ = this.store.select(selectAspectData);
    this.recommendationData$ = this.store.select(selectRecommendationData);
    this.scoreData$ = this.store.select(selectScoreData);
    this.score$ = this.store.pipe(select(selectScore));
    this.scoreInfo$ = this.store.select(selectScoreInfo);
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
    const params = {
      page: 1,
      size: 10,
    };
    this.fetchDataScore(params);
    this.fetchDataAspect(params);
    this.fetchDataRecommendation(params);
    
    this.aspectData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data) => {
      this.aspectData = data.map((item) => ({
        key: item.id,
        value: item.aspect,
      }));
    });
    this.recommendationData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data) => {
      this.recommendationData = data.map((item) => ({
        key: item.id,
        value: item.recommendation,
      }));
    });
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  fetchDataRecommendation(params: PaginationParamsDto): void {
    this.store.dispatch(loadRecommendations({ params }));
  }

  fetchDataScore(params: PaginationParamsDto): void {
    this.store.dispatch(loadScoreData({ params }));
  }

  fetchDataAspect(params: PaginationParamsDto): void {
    this.store.dispatch(loadAspectData({ params }));
  }

  showScoreModal(action: keyof typeof ActionTypeEnum, score?: MinMaxScoreDto): void {
    this.formScore.reset();

    this.isScoreModalActive = true;
    this.actionType = action;

    if (this.actionType === 'EDIT' && score) {
      this.scoreToEdit = score;
      this.formScore.patchValue({
        aspectId: this.scoreToEdit.aspectId,
        minimum: this.scoreToEdit.minimum,
        maximum: this.scoreToEdit.maximum,
        recommendationId: this.scoreToEdit.recommendationId,
      });
    }
  }

  closeScoreModal(): void {
    this.actionType = undefined;
    this.isScoreModalActive = false;
  }

  initForm(): void {
    this.formScore = this.fb.group({
      aspectId: new FormControl<number | null>(null, [Validators.required]),
      minimum: new FormControl<number>(0, [Validators.required, Validators.pattern('^-?[0-9]+(.[0-9]*)?$')]),
      maximum: new FormControl<number>(0, [Validators.required, Validators.pattern('^-?[0-9]+(.[0-9]*)?$')]),
      recommendationId: new FormControl<number | null>(null, [Validators.required]),
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    let requestBody: MinMaxScoreRequestBodyDto = {
      ...this.formScore.value
    };
    if (this.actionType === 'CREATE') {
      requestBody = {
        ...requestBody,
        createdBy: this.userInfo.personalNumber
      };
      this.store.dispatch(createScore({ requestBody }));
    } else if (this.actionType === 'EDIT' && this.scoreToEdit) {
      const aspectId = this.scoreToEdit.id;
      requestBody = {
        ...requestBody,
        updatedBy: this.userInfo.personalNumber
      };
      
      this.store.dispatch(updateScore({ id: aspectId, requestBody }));
    }

    this.closeScoreModal();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data ?',
    icon: 'question',
  })
  deleteScore(id: number): void {
    this.store.dispatch(deleteScore({ id }));
  }
}
