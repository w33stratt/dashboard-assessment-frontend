import { Component, OnDestroy, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { CapitalizeFirstLetterPipe } from '../../../shared/pipes/capitalize-first-letter.pipe';
import {
  faChevronDown,
  faChevronUp,
  faPencil,
  faSadTear
} from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { Observable, Subject } from 'rxjs';
import { getDraftCorrectionAssessmentByAssessorUsername, getDraftCorrectionAssessmentByPersonalNumberAssessorQc } from '../../../shared/store/actions/assessment.action';
import { select, Store } from '@ngrx/store';
import { selectAssessmentData, selectAssessmentInfo, selectLoading } from '../../../shared/store/selectors/assessment.selector';
import { AssessmentDto } from '../../../core/dtos/assessment.dto';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { CommonModule } from '@angular/common';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-draft-correction',
  standalone: true,
  imports: [
    HeaderbarComponent,
    ButtonComponent,
    CapitalizeFirstLetterPipe,
    FontAwesomeModule,
    LoadingSpinnerComponent,
    CommonModule,
    PaginationComponent
  ],
  templateUrl: './draft-correction.component.html',
  styleUrl: './draft-correction.component.css'
})
export class DraftCorrectionComponent implements OnInit, OnDestroy {

  faPencil = faPencil;
  faChevronUp = faChevronUp;
  faChevronDown = faChevronDown;
  faSadTear = faSadTear;

  private unsubscribe$: Subject<void> = new Subject<void>();

  assessmentData$: Observable<Array<AssessmentDto>>;
  assessmentInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;

  role: string = '';
  userInfo: UserSoeDto = <UserSoeDto>{};

  constructor(
    private readonly router: Router,
    private readonly store: Store,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.assessmentData$ = this.store.select(selectAssessmentData);
    this.assessmentInfo$ = this.store.select(selectAssessmentInfo);
    this.loading$ = this.store.pipe(select(selectLoading));
  }

  ngOnInit(): void {
    this.initData();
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
    this.fetchAssessmentData(params);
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

  fetchAssessmentData(params: PaginationParamsDto): void {
    if (this.role === 'ASSESSOR') {
      const username: string = this.userInfo.personalNumber;
      this.store.dispatch(getDraftCorrectionAssessmentByAssessorUsername({ params, username }));
    } else if (this.role === 'ASSESSOR_QC') {
      const personalNumber = this.userInfo.personalNumber;
      this.store.dispatch(getDraftCorrectionAssessmentByPersonalNumberAssessorQc({ params, personalNumber }));
    }
  }

  detailCorrection(id: number): void {
    this.router.navigate(['need-correction/detail', id]);
  }
}