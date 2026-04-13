import { Component, OnDestroy, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../../../../shared/components/headerbar/headerbar.component';
import { ActivatedRoute, Router } from '@angular/router';
import {
  faChevronLeft,
  faEye,
  faEyeSlash,
  faPlusCircle,
  faSadTear,
  faTrash,
} from '@fortawesome/free-solid-svg-icons';
import { ButtonComponent } from '../../../../../shared/components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ModalBodyComponent } from '../../../../../shared/components/modal/components/modal-body/modal-body.component';
import { ModalFooterComponent } from '../../../../../shared/components/modal/components/modal-footer/modal-footer.component';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { CapitalizeFirstLetterPipe } from '../../../../../shared/pipes/capitalize-first-letter.pipe';
import { InputSelectComponent } from '../../../../../shared/components/input/input-select/input-select.component';
import { InputDateComponent } from '../../../../../shared/components/input/input-date/input-date.component';
import { Confirmable } from '../../../../../core/decorators/confirmable.decorator';
import { InputSmallSelectComponent } from '../../../../../shared/components/input/input-small-select/input-small-select.component';
import { TrackingAssessmentComponent } from '../../../../../shared/components/tracking-assessment/tracking-assessment.component';
import { DocumentUploadedComponent } from '../../../../../shared/components/document-uploaded/document-uploaded.component';
import { map, Observable, Subject, Subscription, takeUntil, tap } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { getAssessmentById, getAssessmentByPersonalNumber, updateAssessment } from '../../../../../shared/store/actions/assessment.action';
import { AssessmentDetailDto, CompetencyScoresDto } from '../../../../../core/dtos/assessment-detail.dto';
import { selectAssessment, selectAssessmentData, selectLoading } from '../../../../../shared/store/selectors/assessment.selector';
import { ResponseMaster } from '../../../../../core/services/http.service';
import { AssessmentTrackDto } from '../../../../../core/dtos/assessment-track.dto';
import { MessageUtil } from '../../../../../core/utils/message.util';
import { AssessmentTrackService } from '../../../../../core/services/assessment-track.service';
import { CommonModule, DatePipe, Location } from '@angular/common';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { AssessmentDto } from '../../../../../core/dtos/assessment.dto';
import { AssessmentService } from '../../../../../core/services/assessment.service';
import { HttpErrorResponse } from '@angular/common/http';
import { DocumentDto } from '../../../../../core/dtos/document.dto';
import { DocumentService } from '../../../../../core/services/document.service';
import { DropdownDto } from '../../../../../core/dtos/dropdown.dto';
import { JabatanDto } from '../../../../master-data/jabatan/dtos/jabatan.dto';
import { selectJabatanData } from '../../../../../shared/store/selectors/jabatan.selector';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AspectDto } from '../../../../master-data/aspect/dtos/aspect.dto';
import { selectAspectData } from '../../../../../shared/store/selectors/aspect.selector';
import { PaginationParamsDto } from '../../../../../core/dtos/pagination-params.dto';
import { loadAspectData } from '../../../../../shared/store/actions/aspect.action';
import { AssessorQcDto } from '../../../../../core/dtos/assessor-qc.dto';
import { AssessmentUpdateBodyDto } from '../../../../../core/dtos/assessment-update-body.dto';
import { LocalStorageService } from '../../../../../core/services/local-storage.service';
import { LocalServiceConst } from '../../../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../../../core/dtos/local-storage.dto';
import { UserSoeDto } from '../../../../../core/dtos/user-soe.dto';
import { InputTextComponent } from '../../../../../shared/components/input/input-text/input-text.component';
import { assessorData } from '../../../../../shared/consts/assessor.const';
import { assessorQCData } from '../../../../../shared/consts/assessor-qc.const';
import { InputTextareaComponent } from '../../../../../shared/components/input/input-textarea/input-textarea.component';
import { AssessmentRejectRequestBodyDto } from '../../../../../core/dtos/assessment-reject-request-body.dto';
import { GetTimeRemainingPipe } from '../../../../../shared/pipes/get-time-remaining.pipe';
import { loadJabatanData } from '../../../../../shared/store/actions/jabatan.action';
import { RecommendationPipe } from '../../../../../shared/pipes/recommendation.pipe';
import { UserSoeService } from '../../../../../core/services/user-soe.service';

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
  selector: 'app-detail-talent-report',
  standalone: true,
  imports: [
    CommonModule,
    DocumentUploadedComponent,
    TrackingAssessmentComponent,
    HeaderbarComponent,
    InputSelectComponent,
    ButtonComponent,
    FontAwesomeModule,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    InputDateComponent,
    InputSmallSelectComponent,
    CapitalizeFirstLetterPipe,
    LoadingSpinnerComponent,
    InputTextComponent,
    InputTextareaComponent,
    GetTimeRemainingPipe,
    RecommendationPipe
  ],
  templateUrl: './detail-talent-report.component.html',
  styleUrl: './detail-talent-report.component.css',
})
export class DetailTalentReportComponent implements OnInit, OnDestroy {
  faChevronLeft = faChevronLeft;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faPlusCircle = faPlusCircle;
  faTrash = faTrash;
  faSadTear = faSadTear

  private unsubscribe$: Subject<void> = new Subject<void>();
  private controlSubscriptions: Subscription[] = [];

  assessmentData$: Observable<Array<AssessmentDto>>;
  assessment$: Observable<AssessmentDetailDto | null>;
  loading$: Observable<boolean>;
  jabatanData$: Observable<Array<JabatanDto>>;
  aspectData$: Observable<Array<AspectDto>>;

  objectKeys = Object.keys;
  buttonSelected: string = 'assessment';
  isAssessmentModalActive: boolean = false;
  isAccessorModalActive: boolean = false;
  loadingAssessmentDetail: boolean = false;
  isRejectAssessmentModalActive: boolean = false;
  messageUtil: MessageUtil = new MessageUtil;
  assessmentTrack: AssessmentTrackDto = <AssessmentTrackDto>{};
  expandRowIndex: number | null = null;
  competencies: GroupedCompetency = <GroupedCompetency>{};
  assessmentId: number;
  assessmentDetail: AssessmentDetailDto = <AssessmentDetailDto>{};
  assessmentEdit: AssessmentDto = <AssessmentDto>{};
  document: DocumentDto = <DocumentDto>{};
  isCollapseActive: Array<boolean> = [];
  userDetail = <UserSoeDto>{};
  masterDataJabatan: Array<DropdownDto> = [];
  formAssessment: FormGroup = <FormGroup>{};
  formReject: FormGroup = <FormGroup>{};
  assessorQCData: Array<DropdownDto> = assessorQCData;
  assessorData: Array<DropdownDto> = assessorData;
  aspectData: Array<string> = [];
  userInfo: UserSoeDto = <UserSoeDto>{};
  role: string = '';
  percentagePerAspect: Array<number> = [];
  percentagePerCluster: Array<number> = [];
  formScores: FormGroup = <FormGroup>{};
  totalBobot: number = 0;

  constructor(
    private readonly router: Router,
    private readonly store: Store,
    private readonly route: ActivatedRoute,
    private readonly assessmentTrackService: AssessmentTrackService,
    private readonly assessmentService: AssessmentService,
    private readonly documentService: DocumentService,
    private readonly fb: FormBuilder,
    private readonly datePipe: DatePipe,
    private readonly localStorageService: LocalStorageService,
    private readonly location: Location,
    private readonly soeService: UserSoeService
  ) {
    this.assessmentData$ = this.store.select(selectAssessmentData);
    this.assessment$ = this.store.pipe(select(selectAssessment));
    this.loading$ = this.store.pipe(select(selectLoading));

    this.aspectData$ = this.store.select(selectAspectData);
    this.jabatanData$ = this.store.select(selectJabatanData);

    this.assessmentId = Number(this.route.snapshot.paramMap.get('id'));

  }

  ngOnInit(): void {
    this.initForm();
    this.initData();

    this.assessment$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: AssessmentDetailDto | null) => {
        if (data) {
          this.assessmentDetail = data;

          const groupData = this.groupData(data.competencyScores).sort((a, b) => a.aspectId - b.aspectId);
          this.mappingScoresToForm(groupData);

          this.isCollapseActive = Array(Object.keys(this.competencies).length).fill(false);
        }
      });

    this.formAssessment.controls['assessorOneUsername'].valueChanges.subscribe((val: string) => {
      if (val) {
        const selectedAssessor = this.assessorData.find((item: DropdownDto) => item.key === val);
        this.formAssessment.patchValue({
          assessorOneName: selectedAssessor?.value
        });
      } else {
        this.formAssessment.patchValue({
          assessorOneName: ''
        });
      }
    });
    this.formAssessment.controls['assessorTwoUsername'].valueChanges.subscribe((val: string) => {
      if (val) {
        const selectedAssessor = this.assessorData.find((item: DropdownDto) => item.key === val);
        this.formAssessment.patchValue({
          assessorTwoName: selectedAssessor?.value
        });
      } else {
        this.formAssessment.patchValue({
          assessorTwoName: ''
        });
      }
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getRoleFromLocalStorage();

    if (this.role === 'ADMIN') {
      this.fetchJabatanData();
      this.fetchAspectData();

      this.jabatanData$
        .pipe(takeUntil(this.unsubscribe$))
        .subscribe((data: Array<JabatanDto>) => {
          this.masterDataJabatan = data.map((item: JabatanDto) => ({
            key: item.id,
            value: item.jabatan,
          }));
        });
      this.aspectData$
        .pipe(takeUntil(this.unsubscribe$))
        .subscribe((data: Array<AspectDto>) => {
          this.aspectData = data.map((item: AspectDto) => item.aspect);
        });
    };

    if (this.assessmentId) {
      this.getUserDetail();
    } else {
      const params = {
        page: 1,
        size: 10,
      };
      this.getAssessmentByPersonalNumber(params, this.userInfo.personalNumber);
    }
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  getRoleFromLocalStorage(): void {
    const roleResult = {
      ...this.localStorageService.getData(LocalServiceConst.ROLE),
    } as unknown as LocalStorageDto;
    if (roleResult.result) this.role = roleResult.result.toUpperCase();
  }

  fetchAspectData(): void {
    const params = {
      page: 1,
      size: 10
    } as PaginationParamsDto;
    this.store.dispatch(loadAspectData({ params }));
  }

  fetchJabatanData(): void {
    const params = {
      page: 1,
      size: 10,
    } as PaginationParamsDto;
    this.store.dispatch(loadJabatanData({ params }));
  }

  getUserDetail(): void {
    this.loadingAssessmentDetail = true;
    const params = {
      page: 1,
      size: 10,
    };

    this.assessmentService.getAssessmentById(this.assessmentId)
      .pipe(
        map(async ({ data }) => {
          this.loadingAssessmentDetail = false;
          this.userDetail = await this.soeService.getUserInfo(data.personnelNumber) ?? <UserSoeDto>{}
          console.log(this.userDetail);

          this.getAssessmentByPersonalNumber(params, data.personnelNumber)
        })
      ).subscribe();
  }

  initForm(): void {
    this.formAssessment = this.fb.group({
      assessmentDate: new FormControl<Date | null>(null, [Validators.required]),
      jabatanId: new FormControl<number | null>(null, [Validators.required]),
      assessorOneName: new FormControl<string>('', [Validators.required]),
      assessorOneUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorTwoName: new FormControl<string>('', [Validators.required]),
      assessorTwoUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorQC: this.fb.array([]),
    });
    this.formReject = this.fb.group({
      status: new FormControl<string>('Reject'),
      remarkOfReject: new FormControl<string>('', [Validators.required]),
    });
    this.formScores = this.fb.group({
      aspects: this.fb.array([]),
    });

    this.subscribeToControlChanges();
  }

  get aspects(): FormArray {
    return this.formScores.get('aspects') as FormArray;
  }

  get assessorQC(): FormArray {
    return this.formAssessment.get('assessorQC') as FormArray;
  }

  subscribeToControlChanges() {
    this.assessorQC.controls.forEach(control => {
      this.subscribeToControlChange(control as FormGroup);
    });
  }

  subscribeToControlChange(control: FormGroup) {
    const assessorPersonnelNumber = control.get('assessorPersonnelNumber') as FormControl;
    const sub = assessorPersonnelNumber.valueChanges.subscribe(value => {
      const index = this.assessorQC.controls.indexOf(control) as number;
      const selectedItem = this.assessorQCData.find((item) => item.key === value);
      const assessorName = this.assessorQC.at(index).get('assessorName') as FormControl;
      assessorName.patchValue(selectedItem?.value);
    });
    this.controlSubscriptions.push(sub as Subscription);
  }

  unsubscribeFromControlChanges() {
    this.controlSubscriptions.forEach(sub => sub.unsubscribe());
  }

  onCheckboxChange(event: Event, idx: number): void {
    const target = event.target as HTMLInputElement;
    const aspect = this.assessorQC.at(idx).get('aspect') as FormArray;

    const aspectArray = this.assessorQC.at(idx).value.aspect as Array<string>;

    if (aspectArray.includes(target.value)) {
      const index = aspectArray.indexOf(target.value) as number;
      aspect.removeAt(index);
    } else {
      aspect.push(new FormControl(target.value));
    }
  }

  getAssessmentByPersonalNumber(params: object, personalNumber: string): void {
    this.store.dispatch(getAssessmentByPersonalNumber({ params, personalNumber }));
  }

  getAssessmentById(id: number): void {
    this.store.dispatch(getAssessmentById({ id }));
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
            this.assessmentTrack = res.data[0];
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
            if (itemAspect.aspect === 'Kompetensi') {
              competencyBobot = 100;
            } else {
              competencyBobot = 1;
            }
          } else {
            if (itemAspect.aspect === 'Kompetensi') {
              competencyBobot = (itemCompetency.score / itemCompetency.min) * 100;
            } else {
              competencyBobot = 0;
            }
          }

          if (itemAspect.aspect === 'Kompetensi') {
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

        if (itemAspect.aspect === 'Kompetensi') {
          const resultOfBobot: number = parseFloat((sumOfClusterPercentage * itemCluster.bobot).toFixed(1));
          this.percentagePerCluster.push(resultOfBobot);
          sumOfAspectPercentage += resultOfBobot;
        } else {
          sumOfAspectPercentage += sumOfClusterPercentage;
        }
      });
      if (itemAspect.aspect === 'Kompetensi') {
        this.percentagePerAspect.push(sumOfAspectPercentage);
      } else {
        const resultOfBobot: number = parseFloat(((sumOfAspectPercentage / total) * 100).toFixed(1));
        this.percentagePerAspect.push(resultOfBobot);
      }

      this.totalBobot = bobot;
    });
  }

  newAssessorQc(): FormGroup {
    return this.fb.group({
      assessorPersonnelNumber: new FormControl<string | null>(null, [Validators.required, Validators.pattern(/^\d+$/)]),
      assessorName: new FormControl<string>('', [Validators.required]),
      aspect: this.fb.array([]),
    });
  }

  addAssessorQc(): void {
    const control = this.newAssessorQc();
    this.assessorQC.push(control);
    this.subscribeToControlChange(control);
  }

  toggleRowExtend(row: number | null, id: number): void {
    if (this.expandRowIndex === row) {
      this.expandRowIndex = null;
    } else {
      if (this.role !== 'USER') {
        if (this.role === 'ADMIN') this.getDocumentByAssessmentId(id);
        this.getAssessmentById(id);
      }
      this.getTrackByIdAssessment(id);
      this.expandRowIndex = row;
    }
  }

  toggleCollapse(idx: number): void {
    this.isCollapseActive[idx] = !this.isCollapseActive[idx];
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteAssessorQc(id: number): void {
    this.assessorQC.removeAt(id);
    this.controlSubscriptions[id].unsubscribe();
    this.controlSubscriptions.splice(id, 1);
  }

  showAssessmentModal(data: AssessmentDto): void {
    this.getTrackByIdAssessment(data.id);

    this.isAssessmentModalActive = true;
    this.assessmentEdit = data;

    this.formAssessment.patchValue({
      ...data,
      assessmentDate: this.datePipe.transform(data.assessmentDate, 'yyyy-MM-dd'),
    });

    this.assessorQC.clear();
    this.assessmentEdit.assessor_qc.map((item: AssessorQcDto, idx: number) => {
      const control = this.fb.group({
        assessorPersonnelNumber: new FormControl<string | null>(item.assessorPersonnelNumber, [Validators.required, Validators.pattern(/^\d+$/)]),
        assessorName: new FormControl<string>(item.assessorName, [Validators.required]),
        aspect: this.fb.array([]),
      });
      this.assessorQC.push(control);
      this.subscribeToControlChange(control);

      const aspect = this.assessorQC.at(idx).get('aspect') as FormArray;
      const aspectArray: Array<string> = JSON.parse(item.aspect);

      aspectArray.map((aspectItem: string) => {
        aspect.push(new FormControl(aspectItem));
      });
    });
  }

  closeAssessmentModal(): void {
    this.isAssessmentModalActive = false;
  }

  showAssessmentDetailModal(): void {
    this.isAccessorModalActive = true;
  }

  closeAssessmentDetailModal(): void {
    this.isAccessorModalActive = false;
  }

  showRejectAssessmentModal(): void {
    this.formReject.reset();
    this.formReject.patchValue({
      status: 'Reject'
    });
    this.isRejectAssessmentModalActive = true;
  }

  closeRejectAssessmentModal(): void {
    this.isRejectAssessmentModalActive = false;
  }

  showRemarkOfRejected(remarkOfReject: string | null): void {
    this.formReject.reset();
    this.formReject.patchValue({
      status: 'Reject',
      remarkOfReject: remarkOfReject
    });
    this.isRejectAssessmentModalActive = true;
  }

  toggleSelectButton(buttonType: string) {
    this.buttonSelected = buttonType;
  }

  backToPreviousPage(): void {
    this.location.back();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    this.closeAssessmentModal();

    const requestBody: AssessmentUpdateBodyDto = {
      ...this.formAssessment.value,
      assessmentDate: (new Date(this.formAssessment.value.assessmentDate).toISOString()),
      updatedBy: this.userInfo.personalNumber
    };
    this.store.dispatch(updateAssessment({ id: this.assessmentEdit.id, requestBody }));
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reject this assessment?',
    icon: 'question',
  })
  rejectAssessment(): void {
    this.closeRejectAssessmentModal();
    this.closeAssessmentModal();

    const body: AssessmentRejectRequestBodyDto = {
      remarkOfReject: this.formReject.value.remarkOfReject,
      updatedBy: this.userInfo.personalNumber
    };
    this.assessmentService
      .rejectAssessment(this.assessmentTrack.id as number, body)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Assessment successfully rejected', 'success');
            this.router.navigate(['talent-report']);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Failed to reject assessment', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  calculateWorkPeriod(date: string): string {
    const workPeriod = new Date(date)
    const currDate = new Date()
    const year = currDate.getFullYear() - workPeriod.getFullYear()
    const monthDiff = currDate.getMonth() - workPeriod.getMonth()
    return `${year} Tahun ${monthDiff} Bulan`
  }
}
