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
import { AspectDto } from './dtos/aspect.dto';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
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
import {
  selectAspect,
  selectAspectData,
  selectAspectInfo,
  selectLoading,
} from '../../../shared/store/selectors/aspect.selector';
import {
  createAspect,
  deleteAspect,
  getAspectById,
  loadAspectData,
  updateAspect,
} from '../../../shared/store/actions/aspect.action';
import { AspectRequestBodyDto } from './dtos/aspect-request-body.dto';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';

@Component({
  selector: 'app-aspect',
  standalone: true,
  imports: [
    FormsModule,
    PaginationComponent,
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
  ],
  templateUrl: './aspect.component.html',
  styleUrl: './aspect.component.css',
})
export class AspectComponent implements OnInit, OnDestroy {
  //#region ------------- Font -------------------
  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faArrowLeft = faArrowLeft;
  faArrowRight = faArrowRight;
  //#endregion

  //#region ------------- Data -------------------
  aspectData$: Observable<Array<AspectDto>>;
  aspect$: Observable<AspectDto | null>;
  aspectInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;
  //#endregion

  //#region ------------- Init -------------------
  private unsubscribe$: Subject<void> = new Subject<void>();
  actionType: keyof typeof ActionTypeEnum | undefined;
  isAspectModalActive: boolean = false;
  aspectToEdit: AspectDto | undefined;
  formAspect : FormGroup = <FormGroup>{};
  userInfo: UserSoeDto = <UserSoeDto>{};
  //#endregion

  constructor(
    private readonly store: Store, 
    private readonly fb: FormBuilder,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.aspectData$ = this.store.select(selectAspectData);
    this.aspect$ = this.store.pipe(select(selectAspect));
    this.aspectInfo$ = this.store.select(selectAspectInfo);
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
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  fetchData(params: PaginationParamsDto): void {
    this.store.dispatch(loadAspectData({ params }));
  }

  loadAspectById(id: number): void {
    this.store.dispatch(getAspectById({ id }));
  }

  showAspectModal(action: keyof typeof ActionTypeEnum, aspect?: AspectDto): void {
    this.formAspect.reset();

    this.isAspectModalActive = true;
    this.actionType = action;

    if (this.actionType === 'EDIT' && aspect) {
      this.aspectToEdit = aspect;
      this.formAspect.patchValue({
        aspect: this.aspectToEdit.aspect
      });
    }
  }

  closeAspectModal(): void {
    this.actionType = undefined;
    this.isAspectModalActive = false;
  }

  initForm(): void {
    this.formAspect = this.fb.group({
      aspect: new FormControl<string>('', [Validators.required, Validators.maxLength(50)]),
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    let requestBody: AspectRequestBodyDto = {
      ...this.formAspect.value
    };
    if (this.actionType === 'CREATE') {
      requestBody = {
        ...requestBody,
        createdBy: this.userInfo.personalNumber
      };
      this.store.dispatch(createAspect({ requestBody }));
    } else if (this.actionType === 'EDIT' && this.aspectToEdit) {
      const aspectId = this.aspectToEdit.id;
      requestBody = {
        ...requestBody,
        updatedBy: this.userInfo.personalNumber
      };
      this.store.dispatch(updateAspect({ id: aspectId, requestBody }));
    }

    this.closeAspectModal();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteAspect(id: number): void {
    this.store.dispatch(deleteAspect({ id }));
  }
}
