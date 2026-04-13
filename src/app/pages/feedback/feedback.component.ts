import { Component, OnDestroy, OnInit } from '@angular/core';
import { 
  faSadTear,
  faAngleRight,
  faXmark,
  faPlusCircle
} from '@fortawesome/free-solid-svg-icons';
import { HeaderbarComponent } from '../../shared/components/headerbar/headerbar.component';
import { select, Store } from '@ngrx/store';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { Observable, Subject } from 'rxjs';
import { FeedbackDto } from './dtos/feedback.dto';
import { MetaDto } from '../../core/dtos/pagination.dto';
import { selectFeedbackData, selectFeedbackInfo, selectLoading } from '../../shared/store/selectors/feedback.selector';
import { LocalStorageDto } from '../../core/dtos/local-storage.dto';
import { LocalServiceConst } from '../../shared/consts/local-storage.const';
import { PaginationParamsDto } from '../../core/dtos/pagination-params.dto';
import { createFeedback, loadFeedbackData } from '../../shared/store/actions/feedback.action';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { FeedbackRequestBodyDto } from './dtos/feedback-request-body.dto';
import { Confirmable } from '../../core/decorators/confirmable.decorator';
import { UserSoeDto } from '../../core/dtos/user-soe.dto';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ModalFooterComponent } from '../../shared/components/modal/components/modal-footer/modal-footer.component';
import { InputTextareaComponent } from '../../shared/components/input/input-textarea/input-textarea.component';
import { ModalBodyComponent } from '../../shared/components/modal/components/modal-body/modal-body.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { ButtonComponent } from '../../shared/components/button/button.component';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [
    HeaderbarComponent,
    FontAwesomeModule,
    ModalFooterComponent,
    InputTextareaComponent,
    ModalBodyComponent,
    ModalComponent,
    LoadingSpinnerComponent,
    CommonModule,
    PaginationComponent,
    ButtonComponent
  ],
  templateUrl: './feedback.component.html',
  styleUrl: './feedback.component.css'
})
export class FeedbackComponent implements OnInit, OnDestroy {

  faSadTear = faSadTear;
  faAngleRight = faAngleRight;
  faXmark = faXmark;
  faPlusCircle = faPlusCircle;

  private unsubscribe$: Subject<void> = new Subject<void>();

  feedbackData$: Observable<Array<FeedbackDto>>;
  feedbackInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;

  role: string = '';
  isFeedbackModalActive: boolean = false;
  isLoading: boolean = false;
  formFeedback: FormGroup = <FormGroup>{};
  userInfo: UserSoeDto = <UserSoeDto>{};
  stars: Array<number> = [1, 2, 3, 4, 5];

  constructor(
    private readonly store: Store,
    private readonly localStorageService: LocalStorageService,
    private readonly formBuilder: FormBuilder,
  ) {
    this.feedbackData$ = this.store.select(selectFeedbackData);
    this.feedbackInfo$ = this.store.select(selectFeedbackInfo);
    this.loading$ = this.store.pipe(select(selectLoading));
  }

  ngOnInit(): void {
    this.initData();
    this.createForm();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getUserInfoFromLocalStorage();
    const params = {
      page: 1,
      size: 10,
    };
    this.fetchFeedbackData(params);
  }

  createForm(): void {
    this.formFeedback = this.formBuilder.group({
      rating: new FormControl<number | null>(null, [Validators.required]),
      review: new FormControl<string>('', [Validators.required]),
    });
  }

  getRoleFromLocalStorage(): void {
    const roleResult = {
      ...this.localStorageService.getData(LocalServiceConst.ROLE),
    } as unknown as LocalStorageDto;
    if (roleResult.result) this.role = roleResult.result.toUpperCase();
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  fetchFeedbackData(params: PaginationParamsDto): void {
    this.store.dispatch(loadFeedbackData({ params }));
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send this feedback?',
    icon: 'question',
  })
  submitFeedback() {
    this.isFeedbackModalActive = false;
    
    const requestBody: FeedbackRequestBodyDto = {
      app: "dashboard-assessment-center",
      personal_number: this.userInfo.personalNumber,
      review_text: this.formFeedback.value.review,
      scope: ['project'],
      rating: this.formFeedback.value.rating
    };
    this.store.dispatch(createFeedback({ requestBody }));
  }

  showFeedbackModal(): void {
    this.isFeedbackModalActive = true;
  }

  closeFeedbackModal(): void {
    this.isFeedbackModalActive = false;
    this.formFeedback.reset();
  }

  setRating(rating: number): void {
    this.formFeedback.patchValue({
      rating: rating,
    })
  }
}
