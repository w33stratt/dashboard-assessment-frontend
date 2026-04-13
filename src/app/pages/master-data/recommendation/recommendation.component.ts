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
import { RecommendationDto } from './dtos/recommendation.dto';
import { CapitalizeFirstLetterPipe } from '../../../shared/pipes/capitalize-first-letter.pipe';
import { Store, select } from '@ngrx/store';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Observable, Subject } from 'rxjs';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import {
  selectLoading,
  selectRecommendationData,
  selectRecommendationInfo,
} from '../../../shared/store/selectors/recomendation.selector';
import {
  createRecommendation,
  deleteRecommendation,
  loadRecommendations,
  updateRecommendation,
} from '../../../shared/store/actions/recomendation.action';
import { RecommendationRequestBodyDto } from './dtos/recommendation-request-body.dto';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';

@Component({
  selector: 'app-recommendation',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    HeaderbarComponent,
    ButtonComponent,
    FontAwesomeModule,
    InputTextComponent,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    CapitalizeFirstLetterPipe,
    CommonModule,
    LoadingSpinnerComponent,
    PaginationComponent
  ],
  templateUrl: './recommendation.component.html',
  styleUrl: './recommendation.component.css',
})
export class RecommendationComponent implements OnInit, OnDestroy {
  //#region ------------- Font -------------------
  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  //#endregion

  //#region ------------- Data -------------------
  recommendationData$: Observable<Array<RecommendationDto>>;
  recommendationInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;
  //#endregion

  //#region ------------- Init -------------------
  private unsubscribe$: Subject<void> = new Subject<void>();
  actionType: keyof typeof ActionTypeEnum | undefined;
  isRecommendationModalActive = false;
  recommendationToEdit: RecommendationDto | undefined;    
  formRecommendation : FormGroup = <FormGroup>{};
  userInfo: UserSoeDto = <UserSoeDto>{};
  //#endregion

  constructor(
    private readonly store: Store, 
    private readonly fb: FormBuilder,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.recommendationData$ = this.store.select(selectRecommendationData);
    this.recommendationInfo$ = this.store.select(selectRecommendationInfo);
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
    this.fetchDataRecommendation(params);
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

  showRecommendationModal(action: keyof typeof ActionTypeEnum, recommendation?: RecommendationDto): void {
    this.formRecommendation.reset();

    this.isRecommendationModalActive = true;
    this.actionType = action;

    if (this.actionType === 'EDIT' && recommendation) {
      this.recommendationToEdit = recommendation;
      this.formRecommendation.patchValue({
        recommendation: this.recommendationToEdit.recommendation
      });
    }
  }

  closeRecommendationModal(): void {
    this.actionType = undefined;
    this.isRecommendationModalActive = false;
  }

  initForm(): void {
    this.formRecommendation = this.fb.group({
      recommendation: new FormControl<string>('', [Validators.required, Validators.maxLength(50)]),
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    let requestBody: RecommendationRequestBodyDto = {
      ...this.formRecommendation.value
    };
    if (this.actionType === 'CREATE') {
      requestBody = {
        ...requestBody,
        createdBy: this.userInfo.personalNumber
      };
      this.store.dispatch(createRecommendation({ requestBody }));
    } else if (this.actionType === 'EDIT' && this.recommendationToEdit) {
      const recommendationId = this.recommendationToEdit.id;
      requestBody = {
        ...requestBody,
        updatedBy: this.userInfo.personalNumber
      };
      this.store.dispatch(updateRecommendation({ id: recommendationId, requestBody }));
    }

    this.closeRecommendationModal();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteRecommendation(id: number): void {
    this.store.dispatch(deleteRecommendation({ id }));
  }
}
