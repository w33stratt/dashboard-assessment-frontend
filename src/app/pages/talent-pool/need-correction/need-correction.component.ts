import { Component, OnDestroy, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { InputSelectComponent } from '../../../shared/components/input/input-select/input-select.component';
import { InputTextComponent } from '../../../shared/components/input/input-text/input-text.component';
import {
  faEyeSlash,
  faEye,
  faChevronUp,
  faChevronDown,
  faSadTear,
  faPencil
} from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DropdownDto } from '../../../core/dtos/dropdown.dto';
import { Observable, Subject, takeUntil, tap } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { JenisJabatanEnum } from '../../master-data/jabatan/enums/jenis-jabatan.enum';
import { getAssessmentByAssessorUsername, getAssessmentByPersonalNumberAssessorQc, getAssessmentByPersonalNumberAssessorQcFailure, loadAssesmentData } from '../../../shared/store/actions/assessment.action';
import { selectAssessmentData, selectAssessmentInfo, selectLoading } from '../../../shared/store/selectors/assessment.selector';
import { AssessmentDto } from '../../../core/dtos/assessment.dto';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { CommonModule } from '@angular/common';
import { selectJabatanData } from '../../../shared/store/selectors/jabatan.selector';
import { JabatanDto } from '../../master-data/jabatan/dtos/jabatan.dto';
import { UnitResponse, UserSoeService } from '../../../core/services/user-soe.service';
import { MessageUtil } from '../../../core/utils/message.util';
import { loadJabatanData } from '../../../shared/store/actions/jabatan.action';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { dinasData } from '../../../shared/consts/dinas.const';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { assessorData } from '../../../shared/consts/assessor.const';
import { assessorQCData } from '../../../shared/consts/assessor-qc.const';
import { loadScoreData } from '../../../shared/store/actions/score.action';

@Component({
  selector: 'app-need-correction',
  standalone: true,
  imports: [
    HeaderbarComponent,
    InputSelectComponent,
    InputTextComponent,
    FontAwesomeModule,
    ButtonComponent,
    LoadingSpinnerComponent,
    CommonModule,
    PaginationComponent
  ],
  templateUrl: './need-correction.component.html',
  styleUrl: './need-correction.component.css',
})
export class NeedCorrectionComponent implements OnInit, OnDestroy {
  faEyeSlash = faEyeSlash;
  faEye = faEye;
  faChevronUp = faChevronUp;
  faChevronDown = faChevronDown;
  faSadTear = faSadTear;
  faPencil = faPencil;

  private unsubscribe$: Subject<void> = new Subject<void>();

  assessmentData$: Observable<Array<AssessmentDto>>;
  assessmentInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;
  jabatanData$: Observable<Array<JabatanDto>>;

  isCollapseCorrectionActive: boolean = false;
  isDetailCorrectionActive: boolean = false;
  expandRowIndex: number | null = null;

  messageUtil: MessageUtil = new MessageUtil;
  formJenisJabatan: FormControl = new FormControl();
  isFilterActive: boolean = true;
  formFilter : FormGroup = <FormGroup>{};
  dinasData: Array<DropdownDto> = dinasData;
  unitData: Array<DropdownDto> = [];
  jabatanData: Array<DropdownDto> = [
    {
      key: 'ICT Engineer',
      value: 'ICT Engineer'
    }
  ];
  assessorData: Array<DropdownDto> = assessorData;
  assessorQCData: Array<DropdownDto> = assessorQCData;
  masterDataJabatan: Array<DropdownDto> = [];

  jenisJabatanData: Array<DropdownDto> = [
    {
      key: 'Struktural',
      value: 'Struktural'
    },
    {
      key: 'Non_Struktural',
      value: 'Non Struktural'
    }
  ];
  role: string = '';
  userInfo: UserSoeDto = <UserSoeDto>{};
  fieldNameActive: string = '';

  constructor(
    private readonly router: Router,
    private readonly store: Store,
    private readonly fb: FormBuilder,
    private readonly userSoeService: UserSoeService,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.assessmentData$ = this.store.select(selectAssessmentData);
    this.assessmentInfo$ = this.store.select(selectAssessmentInfo);
    this.loading$ = this.store.pipe(select(selectLoading));

    this.jabatanData$ = this.store.select(selectJabatanData);
  }

  ngOnInit(): void {
    this.initForm();

    this.initData();

    this.formJenisJabatan.valueChanges.subscribe((val: keyof typeof JenisJabatanEnum | null) => {
      if (val) {
        this.getJabatanByJenisJabatan(val);
      } else {
        this.formFilter.patchValue({
          jabatanDituju: null
        });
      }
    });
    this.formFilter.controls['dinas'].valueChanges.subscribe((val: string) => {
      if(val) {
        this.formFilter.patchValue({
          unit: null
        });
        this.getUnitByDinas(val);
      } else {
        this.unitData = [];
        this.formFilter.patchValue({
          unit: null
        });
      };
    });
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
    this.fetchDataScore(params);

    this.jabatanData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<JabatanDto>) => {
        this.masterDataJabatan = data.map((item: JabatanDto) => ({
          key: item.jabatan,
          value: item.jabatan,
        }));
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

  fetchAssessmentData(requestParams: PaginationParamsDto): void {
    if (this.role === 'ASSESSOR') {
      const params = {
        ...requestParams
      };
      const username: string = this.userInfo.personalNumber;
      this.store.dispatch(getAssessmentByAssessorUsername({ params, username }));
    } else if (this.role === 'ASSESSOR_QC') {
      const params = {
        ...requestParams
      };
      const personalNumber = this.userInfo.personalNumber;
      this.store.dispatch(getAssessmentByPersonalNumberAssessorQc({ params, personalNumber }));
    } else if (this.role === 'ADMIN') {
      const params = {
        ...requestParams,
        isNeedCorrection: true
      };
      this.store.dispatch(loadAssesmentData({ params }));
    }
  }

  fetchDataScore(params: PaginationParamsDto): void {
    this.store.dispatch(loadScoreData({ params }));
  }

  initForm(): void {
    this.formFilter = this.fb.group({
      dinas: new FormControl<string | null>(null),
      unit: new FormControl<string | null>(null),
      jabatanDituju: new FormControl<string | null>(null),
      finalRecommendation: new FormControl<string | null>(null),
      personnelName: new FormControl<string | null>(null),
      currentJabatan: new FormControl<string | null>(null),
      assessorOneName: new FormControl<string | null>(null),
      assessorTwoName: new FormControl<string | null>(null),
      assessorQcName: new FormControl<string | null>(null),
    });
    this.formJenisJabatan = new FormControl<keyof typeof JenisJabatanEnum | null>(null, [Validators.required]);
  }

  getUnitByDinas(dinas: string): void {
    this.userSoeService
      .getUnitByDinas(dinas)
      .pipe(
        tap({
          next: (res: UnitResponse) => {
            this.unitData = [
              ...res.body
                .filter((item: { unit: string }) => (!item.unit.includes('-') && item.unit.length > 5))
                .map((item: { unit: string }) => {
                  
                  return {
                    key: item.unit.slice(3),
                    value: item.unit.slice(3)
                  };
              })
            ];
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get unit data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  getJabatanByJenisJabatan(jenisJabatan: keyof typeof JenisJabatanEnum): void {
    const params = {
      page: 1,
      size: 100,
      search: jenisJabatan,
    } as PaginationParamsDto;
    this.store.dispatch(loadJabatanData({ params }));
  }

  toggleCollapse(row: number | null, id: number): void {
    if (this.expandRowIndex === row) {
      this.expandRowIndex = null;
    } else {
      this.expandRowIndex = row;
    }
  }

  toogleDetail(): void {
    this.isDetailCorrectionActive = !this.isDetailCorrectionActive;
  }

  detailCorrection(id: number): void {
    this.router.navigate(['need-correction/detail', id]);
  }

  toggleFilter(): void {
    this.isFilterActive = !this.isFilterActive;
  }

  onConfirmFilter(): void {
    const params = {
      page: 1,
      size: 10,
    };
    const obj = {
      ...this.formFilter.value
    };
    for (let key in obj) {
      if (obj[key] === null) {
        delete obj[key];
      }
    }
    this.fetchAssessmentData({
      ...params,
      ...obj
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reset this filter?',
    icon: 'question',
  })
  onResetFilter(): void {
    this.formFilter.reset();
    const params = {
      page: 1,
      size: 10,
    };
    this.fetchAssessmentData(params);
  }

  onSorting(field: string, orderBy: 'asc' | 'desc'): void {
    if (this.fieldNameActive === field + '-' + orderBy) {
      this.fieldNameActive = '';
      const params = {
        page: 1,
        size: 10,
      };
      this.fetchAssessmentData({
        ...params
      });
    } else {
      this.fieldNameActive = field + '-' + orderBy;
      const params = {
        page: 1,
        size: 10,
      };
      this.fetchAssessmentData({
        ...params,
        sortBy: field,
        order: orderBy
      });
    }
  }
}
