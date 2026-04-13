import { Component, OnDestroy, OnInit } from '@angular/core';
import { ButtonComponent } from '../../../../../shared/components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { HeaderbarComponent } from '../../../../../shared/components/headerbar/headerbar.component';
import { InputDateComponent } from '../../../../../shared/components/input/input-date/input-date.component';
import { InputSelectComponent } from '../../../../../shared/components/input/input-select/input-select.component';
import { InputSmallSelectComponent } from '../../../../../shared/components/input/input-small-select/input-small-select.component';
import { InputTextComponent } from '../../../../../shared/components/input/input-text/input-text.component';
import {
  faChevronLeft,
  faEye,
  faEyeSlash,
  faPlusCircle,
  faTrash,
  faUpload,
  faPaperclip,
  faXmarkCircle
} from '@fortawesome/free-solid-svg-icons';
import { ActivatedRoute, Router } from '@angular/router';
import { Confirmable } from '../../../../../core/decorators/confirmable.decorator';
import { Observable, Subject, takeUntil, tap } from 'rxjs';
import { getAssessmentById } from '../../../../../shared/store/actions/assessment.action';
import { select, Store } from '@ngrx/store';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DropdownDto } from '../../../../../core/dtos/dropdown.dto';
import { MessageUtil } from '../../../../../core/utils/message.util';
import { UserSoeDto } from '../../../../../core/dtos/user-soe.dto';
import { CommonModule, DatePipe, Location } from '@angular/common';
import { AssessmentDetailDto, CompetencyScoresDto } from '../../../../../core/dtos/assessment-detail.dto';
import { selectAssessment, selectLoading } from '../../../../../shared/store/selectors/assessment.selector';
import { InputSmallTextComponent } from '../../../../../shared/components/input/input-small-text/input-small-text.component';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { ModalComponent } from '../../../../../shared/components/modal/modal.component';
import { ModalBodyComponent } from '../../../../../shared/components/modal/components/modal-body/modal-body.component';
import { ModalFooterComponent } from '../../../../../shared/components/modal/components/modal-footer/modal-footer.component';
import { InputUploadFileComponent } from '../../../../../shared/components/input/input-upload-file/input-upload-file.component';
import { DocumentUploadedComponent } from '../../../../../shared/components/document-uploaded/document-uploaded.component';
import { DocumentService } from '../../../../../core/services/document.service';
import { ResponseMaster } from '../../../../../core/services/http.service';
import { DocumentDto } from '../../../../../core/dtos/document.dto';
import { HttpErrorResponse } from '@angular/common/http';
import { CompetencyScoreRequestBodyDto } from '../../../../../core/dtos/competency-score-request-body.dto';
import { ScoreService } from '../../../../../core/services/score.service';
import { AssessmentTrackService } from '../../../../../core/services/assessment-track.service';
import { AssessmentTrackRequestBodyDto } from '../../../../../core/dtos/assessment-track-request-body.dto';
import { LocalStorageService } from '../../../../../core/services/local-storage.service';
import { LocalServiceConst } from '../../../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../../../core/dtos/local-storage.dto';
import { AssessmentTrackDto } from '../../../../../core/dtos/assessment-track.dto';
import { assessorData } from '../../../../../shared/consts/assessor.const';
import { FinalizationRequestBodyDto } from '../../../../../core/dtos/finalization-request-body.dto';
import { AssessorQcDto } from '../../../../../core/dtos/assessor-qc.dto';
import { RecommendationPipe } from '../../../../../shared/pipes/recommendation.pipe';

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
  selector: 'app-detail-need-correction',
  standalone: true,
  imports: [
    HeaderbarComponent,
    ButtonComponent,
    FontAwesomeModule,
    InputSelectComponent,
    InputDateComponent,
    InputTextComponent,
    InputSmallSelectComponent,
    InputSmallTextComponent,
    LoadingSpinnerComponent,
    CommonModule,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    InputUploadFileComponent,
    DocumentUploadedComponent,
    RecommendationPipe
  ],
  templateUrl: './detail-need-correction.component.html',
  styleUrl: './detail-need-correction.component.css',
})
export class DetailNeedCorrectionComponent implements OnInit, OnDestroy {
  faChevronLeft = faChevronLeft;
  faUpload = faUpload;
  faPlusCircle = faPlusCircle;
  faTrash = faTrash;
  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faPaperclip = faPaperclip;
  faXmarkCircle = faXmarkCircle;

  private readonly unsubscribe$: Subject<void> = new Subject();

  assessment$: Observable<AssessmentDetailDto | null>;
  loading$: Observable<boolean>;

  messageUtil: MessageUtil = new MessageUtil;
  isUploadFileModalActive: boolean = false;
  isCollapseKompetensiActive: boolean = true;
  isCollapsePsikologisActive: boolean = true;
  isAllItemActive: boolean = true;
  assessorQcList: Array<number> = [1];
  assessmentId: number | undefined;
  assessmentTrack: AssessmentTrackDto = <AssessmentTrackDto>{};
  formAssessment : FormGroup = <FormGroup>{};
  formScores : FormGroup = <FormGroup>{};
  formDocument : FormGroup = <FormGroup>{};
  dinasData: Array<DropdownDto> = [
    {
      key: 'TA',
      value: 'TA'
    },
    {
      key: 'TD',
      value: 'TD'
    }
  ];
  unitData: Array<DropdownDto> = [];
  personnelData: Array<DropdownDto> = [];
  empoloyeePerUnit: Array<UserSoeDto> = [];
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
  assessorData: Array<DropdownDto> = assessorData;
  jabatanData: Array<DropdownDto> = [];
  fileName: string = '';
  fileUrl: string = '';
  mediaUrl: string = '';
  document: DocumentDto = <DocumentDto>{};
  assessorName: string = 'UI';
  userInfo: UserSoeDto = <UserSoeDto>{};
  isCollapseActive: Array<boolean> = [];
  role: string = '';
  competencyScoresData: Array<CompetencyScoresDto> = [];
  selectedAssessorQc: AssessorQcDto = <AssessorQcDto>{};
  percentagePerAspect: Array<number> = [];
  percentagePerCluster: Array<number> = [];
  recommendationPerAspect: Array<string> = [];

  constructor(
    private readonly datePipe: DatePipe,
    private readonly recommendationPipe: RecommendationPipe,
    private readonly route: ActivatedRoute,
    private readonly store: Store,
    private readonly fb: FormBuilder,
    private readonly location: Location,
    private readonly documentService: DocumentService,
    private readonly scoreService: ScoreService,
    private readonly router: Router,
    private readonly assessmentTrackService: AssessmentTrackService,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.assessment$ = this.store.pipe(select(selectAssessment));
    this.loading$ = this.store.pipe(select(selectLoading));

    this.assessmentId = Number(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.initForm();

    this.initData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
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

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getRoleFromLocalStorage();
    this.getAssessmentById(this.assessmentId as number);
    this.getDocumentByAssessmentId(this.assessmentId as number);

    this.assessment$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: AssessmentDetailDto | null) => {
        if(data) {
          this.aspects.clear();
          this.assessmentTrack = data.tracks[0];
          this.patchForm(data);

          const selectedAssessorQc = data.assessor_qc.find((item: AssessorQcDto) => item.assessorPersonnelNumber === this.userInfo.personalNumber) as AssessorQcDto;
          this.selectedAssessorQc = selectedAssessorQc;

          this.competencyScoresData = data.competencyScores;
          const groupData = this.groupData(this.competencyScoresData).sort((a, b) => a.aspectId - b.aspectId);
          this.mappingScoresToForm(groupData);
        }
    });
  }

  initForm(): void {
    this.formAssessment = this.fb.group({
      assessmentDate: new FormControl<Date | null>(null),
      dinas: new FormControl<string | null>(null, [Validators.required]),
      unit: new FormControl<string | null>(null, [Validators.required]),
      personnelName: new FormControl<string | null>(null, [Validators.required]),
      personnelNumber: new FormControl<string>('', [Validators.required]),
      currentJabatan: new FormControl<string>('', [Validators.required]),
      jabatanDituju: new FormControl<string>('', [Validators.required]),
      jenisJabatan: new FormControl<string>('', [Validators.required]),
      jabatanId: new FormControl<number | null>(null, [Validators.required]),
      assessorOneName: new FormControl<string>('', [Validators.required]),
      assessorOneUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorTwoName: new FormControl<string>('', [Validators.required]),
      assessorTwoUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorQC: this.fb.array([]),
      clusterCompetencyScores: this.fb.array([]),
      competencyScores: this.fb.array([]),
    });
    this.formScores = this.fb.group({
      aspects: this.fb.array([]),
    });
    this.formDocument = this.fb.group({
      doc: new FormControl<File | null>(null, [Validators.required]),
      docName: new FormControl<string>('', [Validators.required]),
    });
  }

  get aspects(): FormArray {
    return this.formScores.get('aspects') as FormArray;
  }

  patchForm(data: AssessmentDetailDto): void {
    this.formAssessment.patchValue({
      ...data,
      assessmentDate: this.datePipe.transform(data.assessmentDate, 'yyyy-MM-dd'),
      jabatanDituju: data.jabatan.jabatan,
      jenisJabatan: data.jabatan.jenisJabatan,
    })
  }

  getAssessmentById(id: number): void {
    this.store.dispatch(getAssessmentById({ id }));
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
              min: competencyRequirement.finalScore,
              score: competency.score
            }]
          });
        } else {
          clusterEntry.competencies.push({
            competencyId: competency.id,
            competencyRequirementId: competencyRequirement.id,
            competency: competencyRequirement.competency.competency,
            min: competencyRequirement.finalScore,
            score: competency.score
          });
        }
    });
  
    return Array.from(aspectMap.values());
  }

  mappingScoresToForm(groupData: Array<GroupedCompetency>): void {
    this.percentagePerAspect = [];
    this.percentagePerCluster = [];

    groupData.map((itemAspect: GroupedCompetency) => {
      this.isCollapseActive.push(true);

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
            score: [itemCompetency.score, [Validators.required, Validators.max(6), Validators.min(0)]],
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

        const recommendation = this.recommendationPipe.transform(sumOfAspectPercentage, 'Kompetensi') as string;
        this.recommendationPerAspect.push(recommendation);
      } else {
        const resultOfBobot: number = parseFloat(((sumOfAspectPercentage / total) * 100).toFixed(1));
        this.percentagePerAspect.push(resultOfBobot);

        const recommendation = this.recommendationPipe.transform(resultOfBobot, 'Psikologis') as string;
        this.recommendationPerAspect.push(recommendation);
      }
    });
  }
  
  toggleCollapse(idx: number): void {
    this.isCollapseActive[idx] = !this.isCollapseActive[idx];
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data ?',
    icon: 'question',
  })
  deleteAssessorQc(id: number): void {
    this.assessorQcList = this.assessorQcList.filter(
      (item: number) => item !== id
    );
  }

  backToPreviousPage(): void {
    this.location.back();
  }

  showUploadFileModal(): void {
    this.formDocument.reset();
    this.fileName = '';
    this.fileUrl = '';
    this.isUploadFileModalActive = true;
  }

  closeUploadFileModal(): void {
    this.isUploadFileModalActive = false;
  }

  onFileChange(event: any): void {
    const fileInput = event.target;
    const file = fileInput.files?.[0];

    const allowedExtension = ['doc', 'docx'];
    const extension = file.name.split('.')[file.name.split('.')?.length - 1];
    const size = file.size;

    if (allowedExtension.includes(extension)) {
      if (size <= 1000000) {
        this.fileName = file.name;
        this.fileUrl = URL.createObjectURL(file);
        this.formDocument.patchValue({
          doc: file,
        });
      } else {
        this.messageUtil.swalMessage('File size maximum 1 MB', 'warning');
      }
    } else {
      this.messageUtil.swalMessage('Please, upload Word files', 'warning');
    }
  }

  onDeleteFile(): void {
    this.fileName = '';
    this.formDocument.patchValue({
      doc: null
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data ?',
    icon: 'question',
  })
  sendToNextStep(): void {
    let competencyBody: Array<CompetencyScoreRequestBodyDto> = [];
    this.formScores.value.aspects.map((aspectItem: GroupedCompetency) => {
      aspectItem.clusters.map((clusterItem: GroupedCluster) => {
        clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
          competencyBody.push({
            id: competencyItem.competencyId,
            competencyRequirementId: competencyItem.competencyRequirementId,
            assessmentId: this.assessmentId as number,
            score: competencyItem.score,
            updatedBy: this.userInfo.personalNumber
          });
        });
      });
    });
    
    this.scoreService
      .upadateCompetencyScore(competencyBody)
      .pipe(
        tap({
          next: (_) => {
            const body: AssessmentTrackRequestBodyDto =  this.objectTracking('SEND_TO_NEXT');
            this.assessmentTrackService
              .upadateStatus(this.assessmentTrack.id as number, body)
              .pipe(
                tap({
                  next: (_) => {
                    this.messageUtil.swalMessage('Update assessment successfully', 'success');
                    this.router.navigate(['need-correction']);
                  },
                  error: (_) => {
                    this.messageUtil.swalMessage('Update status failed. Please, update status again', 'error');
                  }
                }),
                takeUntil(this.unsubscribe$)
              )
              .subscribe()
          },
          error: (_) => {
            this.messageUtil.swalMessage('Update assessment failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to send this data to previous step ?',
    icon: 'question',
  })
  sendToPreviousStep(): void {
    const body: AssessmentTrackRequestBodyDto =  this.objectTracking('SEND_TO_PREVIOUS');
    this.assessmentTrackService
      .upadateStatus(this.assessmentTrack.id as number, body)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Send to previous step successfully', 'success');
            this.router.navigate(['need-correction']);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Update status failed. Please, update status again', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to save this data ?',
    icon: 'question',
  })
  saveAsDraft(): void {
    let competencyBody: Array<CompetencyScoreRequestBodyDto> = [];
    this.formScores.value.aspects.map((aspectItem: GroupedCompetency) => {
      aspectItem.clusters.map((clusterItem: GroupedCluster) => {
        clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
          competencyBody.push({
            id: competencyItem.competencyId,
            competencyRequirementId: competencyItem.competencyRequirementId,
            assessmentId: this.assessmentId as number,
            score: competencyItem.score,
            updatedBy: this.userInfo.personalNumber
          });
        });
      });
    });
    
    this.scoreService
      .upadateCompetencyScore(competencyBody)
      .pipe(
        tap({
          next: (_) => {
            const body: AssessmentTrackRequestBodyDto =  this.objectTracking('DRAFT');
            this.assessmentTrackService
              .upadateStatus(this.assessmentTrack.id as number, body)
              .pipe(
                tap({
                  next: (_) => {
                    this.messageUtil.swalMessage('Update assessment successfully', 'success');
                    this.router.navigate(['need-correction']);
                  },
                  error: (_) => {
                    this.messageUtil.swalMessage('Update status failed. Please, update status again', 'error');
                  }
                }),
                takeUntil(this.unsubscribe$)
              )
              .subscribe()
          },
          error: (_) => {
            this.messageUtil.swalMessage('Update assessment failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reset this score ?',
    icon: 'question',
  })
  onReset(): void {
    this.aspects.clear();
    const groupData = this.groupData(this.competencyScoresData).sort((a, b) => a.aspectId - b.aspectId);
    this.mappingScoresToForm(groupData);
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to finalize this assessment ?',
    icon: 'question',
  })
  finalize(): void {
    const body: FinalizationRequestBodyDto = {
      assessmentId: this.assessmentId as number,
      finalizationBy: this.userInfo.personalName,
      statusFinalization: 'Done',
      finalRecommendation: this.finalRecommendation(this.recommendationPerAspect)
    };
    this.assessmentTrackService
      .finalization(this.assessmentTrack.id as number, body)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Finalization assessment successfully', 'success');
            this.router.navigate(['need-correction']);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Finalization assessment failed. Please, update status again', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to upload this file ?',
    icon: 'question',
  })
  uploadFile(): void {
    this.isUploadFileModalActive = false;

    const formData = new FormData();
    formData.append('assessmentId', this.assessmentId ? this.assessmentId.toString() : '');
    formData.append('doc', this.formDocument.value.doc);
    formData.append('docName', this.formDocument.value.docName);
    formData.append('createdBy', this.userInfo.personalNumber);

    this.documentService
      .createDocument(formData)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Upload document successfully', 'success');
            this.getDocumentByAssessmentId(this.assessmentId as number);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Upload document failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  objectTracking(action: 'DRAFT' | 'SEND_TO_PREVIOUS' | 'SEND_TO_NEXT'): AssessmentTrackRequestBodyDto {
    let body: AssessmentTrackRequestBodyDto = <AssessmentTrackRequestBodyDto>{};

    if (this.role === 'ASSESSOR') {
      if (action === 'DRAFT') {
        body = {
          assessmentId: this.assessmentId as number,
          initialReviewBy: null,
          statusInitialReview: 'On_Progress',
          initialReviewDate: null,
          qcReviewBy: null,
          statusQcReview: 'Not_Yet',
          qcReviewDate: null,
          finalizationBy: null,
          statusFinalization: 'Not_Yet',
          finalizationDate: null,
          assessmentStatus: 'Draft'
        };
      } else if (action === 'SEND_TO_NEXT') {
        body = {
          assessmentId: this.assessmentId as number,
          initialReviewBy: this.userInfo.personalNumber,
          statusInitialReview: 'Done',
          initialReviewDate: (new Date()).toISOString(),
          qcReviewBy: null,
          statusQcReview: 'On_Progress',
          qcReviewDate: null,
          finalizationBy: null,
          statusFinalization: 'Not_Yet',
          finalizationDate: null,
          assessmentStatus: 'On_Progress'
        };
      }
    } else if (this.role === 'ASSESSOR_QC') {
      if (action === 'DRAFT') {
        body = {
          ...this.assessmentTrack,
          assessmentId: this.assessmentId as number,
          qcReviewBy: null,
          statusQcReview: 'On_Progress',
          qcReviewDate: null,
          finalizationBy: null,
          statusFinalization: 'Not_Yet',
          finalizationDate: null,
          assessmentStatus: 'Draft'
        };
      } else if (action === 'SEND_TO_PREVIOUS') {
        body = {
          assessmentId: this.assessmentId as number,
          initialReviewBy: null,
          statusInitialReview: 'On_Progress',
          initialReviewDate: null,
          qcReviewBy: null,
          statusQcReview: 'Not_Yet',
          qcReviewDate: null,
          finalizationBy: null,
          statusFinalization: 'Not_Yet',
          finalizationDate: null,
          assessmentStatus: 'On_Progress'
        };
      } else if (action === 'SEND_TO_NEXT') {
        body = {
          ...this.assessmentTrack,
          assessmentId: this.assessmentId as number,
          qcReviewBy: this.userInfo.personalNumber,
          statusQcReview: 'Done',
          qcReviewDate: (new Date()).toISOString(),
          finalizationBy: null,
          statusFinalization: 'On_Progress',
          finalizationDate: null,
          assessmentStatus: 'On_Progress'
        };
      }
    } else if (this.role === 'ADMIN') {
      if (action === 'SEND_TO_PREVIOUS') {
        body = {
          ...this.assessmentTrack,
          assessmentId: this.assessmentId as number,
          qcReviewBy: null,
          statusQcReview: 'On_Progress',
          qcReviewDate: null,
          finalizationBy: null,
          statusFinalization: 'Not_Yet',
          finalizationDate: null,
          assessmentStatus: 'On_Progress'
        };
      }
    }

    return body;
  }

  finalRecommendation(recommendations: Array<string>): string {
    let result: string = '';

    if (recommendations[0] === 'Disarankan' && recommendations[1] === 'Disarankan') {
      result = 'Disarankan';
    } else if (recommendations[0] === 'Disarankan' && recommendations[1] === 'Dipertimbangkan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Disarankan' && recommendations[1] === 'Tidak Disarankan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Dipertimbangkan' && recommendations[1] === 'Disarankan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Dipertimbangkan' && recommendations[1] === 'Dipertimbangkan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Dipertimbangkan' && recommendations[1] === 'Tidak Disarankan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Tidak Disarankan' && recommendations[1] === 'Disarankan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Tidak Disarankan' && recommendations[1] === 'Dipertimbangkan') {
      result = 'Dipertimbangkan';
    } else if (recommendations[0] === 'Tidak Disarankan' && recommendations[1] === 'Tidak Disarankan') {
      result = 'Tidak Disarankan';
    }

    return result;
  }
}
