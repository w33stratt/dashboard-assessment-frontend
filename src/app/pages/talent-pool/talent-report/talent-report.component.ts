import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  faEye,
  faEyeSlash,
  faChevronUp,
  faChevronDown,
  faSadTear,
} from '@fortawesome/free-solid-svg-icons';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { InputSelectComponent } from '../../../shared/components/input/input-select/input-select.component';
import { InputTextComponent } from '../../../shared/components/input/input-text/input-text.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { ActivatedRoute, Router } from '@angular/router';
import { TrackingAssessmentComponent } from '../../../shared/components/tracking-assessment/tracking-assessment.component';
import { DocumentUploadedComponent } from '../../../shared/components/document-uploaded/document-uploaded.component';
import { FormArray, FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { DropdownDto } from '../../../core/dtos/dropdown.dto';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { loadRecommendations } from '../../../shared/store/actions/recomendation.action';
import { select, Store } from '@ngrx/store';
import { selectRecommendationData } from '../../../shared/store/selectors/recomendation.selector';
import { RecommendationDto } from '../../master-data/recommendation/dtos/recommendation.dto';
import { Observable, Subject, takeUntil, tap } from 'rxjs';
import { getAssessmentByDinas, getAssessmentById, loadAssesmentData } from '../../../shared/store/actions/assessment.action';
import { AssessmentDto } from '../../../core/dtos/assessment.dto';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import { selectAssessment, selectAssessmentData, selectAssessmentInfo, selectLoading } from '../../../shared/store/selectors/assessment.selector';
import { LoadingSpinnerComponent } from '../../../shared/components/loading-spinner/loading-spinner.component';
import { CommonModule } from '@angular/common';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';
import { EmployeeResponse, UnitResponse, UserSoeService } from '../../../core/services/user-soe.service';
import { MessageUtil } from '../../../core/utils/message.util';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { JabatanDto } from '../../master-data/jabatan/dtos/jabatan.dto';
import { selectJabatanData } from '../../../shared/store/selectors/jabatan.selector';
import { loadJabatanData } from '../../../shared/store/actions/jabatan.action';
import { AssessmentDetailDto, CompetencyScoresDto } from '../../../core/dtos/assessment-detail.dto';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { AssessmentTrackDto } from '../../../core/dtos/assessment-track.dto';
import { ResponseMaster } from '../../../core/services/http.service';
import { AssessmentTrackService } from '../../../core/services/assessment-track.service';
import { dinasData } from '../../../shared/consts/dinas.const';
import { DocumentService } from '../../../core/services/document.service';
import { HttpErrorResponse } from '@angular/common/http';
import { DocumentDto } from '../../../core/dtos/document.dto';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { GetTimeRemainingPipe } from '../../../shared/pipes/get-time-remaining.pipe';
import { RecommendationPipe } from '../../../shared/pipes/recommendation.pipe';
import { loadScoreData } from '../../../shared/store/actions/score.action';

interface GroupedCompetencyItem {
  competencyId: number;
  competencyRequirementId: number;
  competency: string;
  min: number;
  score: number;
}

interface GroupedCluster {
  clusterId: number;
  cluster: string;
  bobot: number;
  competencies: Array<GroupedCompetencyItem>;
}

interface GroupedCompetency {
  aspectId: number;
  aspect: string;
  clusters: Array<GroupedCluster>;
}

@Component({
  selector: 'app-talent-report',
  standalone: true,
  imports: [
    DocumentUploadedComponent,
    TrackingAssessmentComponent,
    HeaderbarComponent,
    InputSelectComponent,
    InputTextComponent,
    FontAwesomeModule,
    ButtonComponent,
    LoadingSpinnerComponent,
    CommonModule,
    PaginationComponent,
    GetTimeRemainingPipe,
    RecommendationPipe
  ],
  templateUrl: './talent-report.component.html',
  styleUrl: './talent-report.component.css',
})
export class TalentReportComponent implements OnInit, OnDestroy {
  faEyeSlash = faEyeSlash;
  faEye = faEye;
  faChevronUp = faChevronUp;
  faChevronDown = faChevronDown;
  faSadTear = faSadTear;

  private unsubscribe$: Subject<void> = new Subject<void>();

  objectKeys = Object.keys;
  isFilterActive: boolean = true;
  messageUtil: MessageUtil = new MessageUtil;
  document: DocumentDto = <DocumentDto>{};
  isCollapseActive: Array<boolean> = [];

  assessmentData$: Observable<Array<AssessmentDto>>;
  assessment$: Observable<AssessmentDetailDto | null>;
  assessmentInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;

  formFilter: FormGroup = <FormGroup>{};
  dinasData: Array<DropdownDto> = dinasData;
  unitData: Array<DropdownDto> = [];
  masterDataJabatan: Array<DropdownDto> = [];
  finalRecommendationData: Array<DropdownDto> = [];
  empoloyeePerUnit: Array<UserSoeDto> = [];
  assessmentTrackData: AssessmentTrackDto = <AssessmentTrackDto>{};
  assessmentDetail: AssessmentDetailDto = <AssessmentDetailDto>{};

  recommendationData$: Observable<Array<RecommendationDto>>;
  jabatanData$: Observable<Array<JabatanDto>>;
  competencies: GroupedCompetency = <GroupedCompetency>{};

  expandRowIndex: number | null = null;
  role: string = '';
  fieldNameActive: string = '';
  totalBobot: number = 0;
  formScores: FormGroup = <FormGroup>{};
  percentagePerCluster: Array<number> = [];
  percentagePerAspect: Array<number> = [];
  userInfo: UserSoeDto = <UserSoeDto>{};

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly store: Store,
    private readonly fb: FormBuilder,
    private readonly userSoeService: UserSoeService,
    private readonly assessmentTrackService: AssessmentTrackService,
    private readonly documentService: DocumentService,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.assessmentData$ = this.store.select(selectAssessmentData);
    this.assessment$ = this.store.pipe(select(selectAssessment));
    this.assessmentInfo$ = this.store.select(selectAssessmentInfo);
    this.loading$ = this.store.pipe(select(selectLoading));

    this.recommendationData$ = this.store.select(selectRecommendationData);
    this.jabatanData$ = this.store.select(selectJabatanData);
  }

  ngOnInit(): void {
    this.initForm();
    this.initData();

    if (['ADMIN', 'DIREKSI', 'HCBP'].includes(this.role)) {
      this.formFilter.controls['dinas'].valueChanges.subscribe((val: string) => {
        if (val) {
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
  }

  initData(): void {
    this.getRoleFromLocalStorage();
    this.getUserInfoFromLocalStorage();
    const params = {
      page: 1,
      size: 10,
    };
    this.fetchRecommendationData(params);
    this.fetchAssessmentData(params);
    this.fetchDataScore(params);
    this.fetchJabatanData(params);

    this.jabatanData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<JabatanDto>) => {
        this.masterDataJabatan = this.role === 'HCBP' ? data
          .filter((item: JabatanDto) => item.jenisJabatan === 'Non_Struktural' || item.jabatan === 'Manager')
          .map((item: JabatanDto) => ({
            key: item.jabatan,
            value: item.jabatan,
          })) : data.map((item: JabatanDto) => ({
            key: item.jabatan,
            value: item.jabatan,
          }));
      });
    this.assessment$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: AssessmentDetailDto | null) => {
        if (data) {
          this.assessmentDetail = data;

          const groupData = this.groupData(data.competencyScores).sort((a, b) => a.aspectId - b.aspectId);
          this.mappingScoresToForm(groupData);
        }
      });
    this.recommendationData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<RecommendationDto>) => {
        this.finalRecommendationData = data.map((item: RecommendationDto) => ({
          key: item.recommendation,
          value: item.recommendation,
        }));
      });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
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
    if (this.role === 'ADMIN' || this.role === 'DIREKSI' || this.role === 'HCBP') {
      this.store.dispatch(loadAssesmentData({ params }));
    } else if (this.role === 'MANAGER' || this.role === 'SM' || this.role === 'PDCA' || this.role === 'VP') {
      let dinas: string = '';
      let unit: string = '';
      if (this.role === 'PDCA' || this.role === 'MANAGER' || this.role === 'SM' || this.role === 'VP') {
        if (this.userInfo.personalNumber === '850361') {
          dinas = this.userInfo.personalUnit.slice(3, 5);
          if (this.role === 'MANAGER') {
            unit = this.userInfo.personalUnit.slice(3);
          } else if (this.role === 'SM') {
            unit = this.userInfo.personalUnit.slice(3, 6);
          }
        } else {
          dinas = this.userInfo.personalUnit.slice(0, 2);
          if (this.role === 'MANAGER') {
            unit = this.userInfo.personalUnit.slice(0);
          } else if (this.role === 'SM') {
            unit = this.userInfo.personalUnit.slice(0, 3);
          }
        }
      }
      this.getUnitByDinas(dinas);
      if (this.role === 'MANAGER' || this.role === 'SM') {
        this.formFilter.patchValue({ dinas, unit });
      } else {
        this.formFilter.patchValue({ dinas });
      }
      this.fetchAssessmentDataByDinas(this.role === 'MANAGER' ? { ...params, unit } : params, dinas);
    }
  }

  fetchAssessmentDataByDinas(params: PaginationParamsDto, dinas: string): void {
    this.store.dispatch(getAssessmentByDinas({ params, dinas }));
  }

  getAssessmentById(id: number): void {
    this.store.dispatch(getAssessmentById({ id }));
  }

  initForm(): void {
    this.formFilter = this.fb.group({
      dinas: new FormControl<string | null>(null),
      unit: new FormControl<string | null>(null),
      jabatanDituju: new FormControl<string | null>(null),
      finalRecommendation: new FormControl<string | null>(null),
      personnelName: new FormControl<string | null>(null),
      personnelNumber: new FormControl<string | null>(null),
      currentJabatan: new FormControl<string | null>(null),
    });
    this.formScores = this.fb.group({
      aspects: this.fb.array([]),
    });
  }

  get aspects(): FormArray {
    return this.formScores.get('aspects') as FormArray;
  }

  fetchRecommendationData(params: PaginationParamsDto): void {
    this.store.dispatch(loadRecommendations({ params }));
  }

  fetchDataScore(params: PaginationParamsDto): void {
    this.store.dispatch(loadScoreData({ params }));
  }

  fetchJabatanData(params: PaginationParamsDto): void {
    this.store.dispatch(loadJabatanData({ params }));
  }

  groupData(data: Array<CompetencyScoresDto>): Array<GroupedCompetency> {
    const aspectMap = new Map<number, GroupedCompetency>();

    data.forEach((competency: CompetencyScoresDto) => {
      const aspect = competency.competencyRequirement.clusterRequirement.clusterCompetency.aspect;
      const clusterCompetency = competency.competencyRequirement.clusterRequirement;
      const competencyRequirement = competency.competencyRequirement;

      if (!aspectMap.has(aspect.id)) {
        aspectMap.set(aspect.id, {
          aspectId: aspect.id,
          aspect: aspect.aspect,
          clusters: []
        });
      }

      const aspectEntry = aspectMap.get(aspect.id);
      const clusterEntry = aspectEntry!.clusters.find(cluster => cluster.clusterId === clusterCompetency.id);

      if (!clusterEntry) {
        aspectEntry!.clusters.push({
          clusterId: clusterCompetency.id,
          cluster: clusterCompetency.clusterCompetency.clusterCompetency,
          bobot: clusterCompetency.bobot,
          competencies: [{
            competencyId: competency.id,
            competencyRequirementId: competencyRequirement.id,
            competency: competencyRequirement.competency.competency,
            min: competencyRequirement.score,
            score: competency.score
          }]
        });
      } else {
        clusterEntry.competencies.push({
          competencyId: competency.id,
          competencyRequirementId: competencyRequirement.id,
          competency: competencyRequirement.competency.competency,
          min: competencyRequirement.score,
          score: competency.score
        });
      }
    });

    return Array.from(aspectMap.values());
  }

  mappingScoresToForm(groupData: Array<GroupedCompetency>): void {
    this.aspects.clear();
    this.percentagePerAspect = [];
    this.percentagePerCluster = [];

    let bobot: number = 0;

    groupData.map((itemAspect: GroupedCompetency) => {
      this.isCollapseActive.push(false);

      let sumOfAspectPercentage: number = 0;

      const formAspect = this.fb.group({
        aspect: itemAspect.aspect,
        aspectId: itemAspect.aspectId,
        clusters: this.fb.array([]),
      });
      this.aspects.push(formAspect);
      const clusters = formAspect.get('clusters') as FormArray;

      let total: number = 0;

      itemAspect.clusters.map((itemCluster: GroupedCluster) => {
        bobot += itemCluster.bobot;
        const formCluster = this.fb.group({
          bobot: itemCluster.bobot,
          cluster: itemCluster.cluster,
          clusterId: itemCluster.clusterId,
          competencies: this.fb.array([]),
        });
        clusters.push(formCluster);
        const competencies = formCluster.get('competencies') as FormArray;

        let sumOfClusterPercentage: number = 0;

        itemCluster.competencies.map((itemCompetency: GroupedCompetencyItem) => {
          total += 1;
          let competencyBobot: number = 0;

          if (itemCompetency.min <= itemCompetency.score) {
            if (itemAspect.aspect === 'Kompetensi' && this.assessmentDetail.jabatan.jenisJabatan === 'Struktural') {
              competencyBobot = 100;
            } else {
              competencyBobot = 1;
            }
          } else {
            if (itemAspect.aspect === 'Kompetensi' && this.assessmentDetail.jabatan.jenisJabatan === 'Struktural') {
              competencyBobot = (itemCompetency.score / itemCompetency.min) * 100;
            } else {
              competencyBobot = 0;
            }
          }

          if (itemAspect.aspect === 'Kompetensi' && this.assessmentDetail.jabatan.jenisJabatan === 'Struktural') {
            sumOfClusterPercentage += competencyBobot / (itemCluster.competencies.length * 100);
          } else {
            sumOfClusterPercentage += competencyBobot;
          }

          const formCompetency = this.fb.group({
            competency: itemCompetency.competency,
            competencyId: itemCompetency.competencyId,
            competencyRequirementId: itemCompetency.competencyRequirementId,
            min: itemCompetency.min,
            score: itemCompetency.score,
          });
          competencies.push(formCompetency);
        });

        if (itemAspect.aspect === 'Kompetensi' && this.assessmentDetail.jabatan.jenisJabatan === 'Struktural') {
          const resultOfBobot: number = parseFloat((sumOfClusterPercentage * itemCluster.bobot).toFixed(1));
          this.percentagePerCluster.push(resultOfBobot);
          sumOfAspectPercentage += resultOfBobot;
        } else {
          sumOfAspectPercentage += sumOfClusterPercentage;
        }
      });
      if (itemAspect.aspect === 'Kompetensi' && this.assessmentDetail.jabatan.jenisJabatan === 'Struktural') {
        this.percentagePerAspect.push(sumOfAspectPercentage);
      } else {
        const resultOfBobot: number = parseFloat(((sumOfAspectPercentage / total) * 100).toFixed(1));
        this.percentagePerAspect.push(resultOfBobot);
      }

      this.totalBobot = bobot;
    });
  }

  getUnitByDinas(dinas: string): void {
    this.userSoeService
      .getUnitByDinas(dinas)
      .pipe(
        tap({
          next: (res: UnitResponse) => {
            if (this.role === 'MANAGER') {
              this.unitData = [
                ...res.body
                  .map((item: { unit: string }) => {
                    return {
                      key: item.unit.slice(3),
                      value: item.unit.slice(3)
                    };
                  })
              ];
            } else {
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
            }
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get unit data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  getTrackByIdAssessment(id: number): void {
    const params = {
      page: 1,
      size: 10,
    };
    this.assessmentTrackService
      .getTrackByIdAssessment(params, id)
      .pipe(
        tap({
          next: (res: ResponseMaster<'data', Array<AssessmentTrackDto>>) => {
            this.assessmentTrackData = res.data[0];
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get unit data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  getDocumentByAssessmentId(id: number): void {
    this.documentService
      .getDocumentByIdAssessment(id)
      .pipe(
        tap({
          next: (val: ResponseMaster<'data', DocumentDto>) => {
            this.document = val.data;
          },
          error: (error: HttpErrorResponse) => {
            if (error.status !== 404) {
              this.messageUtil.swalMessage('Get document by assessment failed', 'error');
            }
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  toggleFilter(): void {
    this.isFilterActive = !this.isFilterActive;
  }

  toggleRowExtend(row: number | null, id: number): void {
    if (this.expandRowIndex === row) {
      this.expandRowIndex = null;
    } else {
      if (this.role === 'ADMIN' || this.role === 'DIREKSI') this.getDocumentByAssessmentId(id);
      this.getAssessmentById(id);
      this.getTrackByIdAssessment(id);
      this.expandRowIndex = row;
    }
  }

  toggleCollapse(idx: number): void {
    this.isCollapseActive[idx] = !this.isCollapseActive[idx];
  }

  detailReport(id: number): void {
    this.router.navigate(['detail', id], { relativeTo: this.route });
  }

  onConfirmFilter(): void {
    const params = {
      page: 1,
      size: 10,
    };
    const obj = {
      ...this.formFilter.value
    }
    for (let key in obj) {
      if (obj[key] === null) {
        delete obj[key];
      }
    }
    if (this.role === 'PDCA' || this.role === 'MANAGER') {
      delete obj.dinas;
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
