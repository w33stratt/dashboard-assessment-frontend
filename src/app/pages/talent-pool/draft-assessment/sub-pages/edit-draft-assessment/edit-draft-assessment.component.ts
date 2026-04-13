import { Component, OnDestroy, OnInit } from '@angular/core';
import { Confirmable } from '../../../../../core/decorators/confirmable.decorator';
import { HeaderbarComponent } from '../../../../../shared/components/headerbar/headerbar.component';
import { ActivatedRoute, Router } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  faPlusCircle,
  faTrash,
  faEye,
  faEyeSlash,
  faChevronLeft,
} from '@fortawesome/free-solid-svg-icons';
import { ButtonComponent } from '../../../../../shared/components/button/button.component';
import { InputDateComponent } from '../../../../../shared/components/input/input-date/input-date.component';
import { InputSelectComponent } from '../../../../../shared/components/input/input-select/input-select.component';
import { InputSmallSelectComponent } from '../../../../../shared/components/input/input-small-select/input-small-select.component';
import { InputTextComponent } from '../../../../../shared/components/input/input-text/input-text.component';
import { select, Store } from '@ngrx/store';
import { Observable, Subject, Subscription, takeUntil, tap } from 'rxjs';
import { AssessmentDetailDto, CompetencyScoresDto } from '../../../../../core/dtos/assessment-detail.dto';
import { selectAssessment, selectLoading } from '../../../../../shared/store/selectors/assessment.selector';
import { deleteAssessment, getAssessmentById } from '../../../../../shared/store/actions/assessment.action';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { JenisJabatanEnum } from '../../../../master-data/jabatan/enums/jenis-jabatan.enum';
import { DropdownDto } from '../../../../../core/dtos/dropdown.dto';
import { CommonModule, formatDate } from '@angular/common';
import { AspectDto } from '../../../../master-data/aspect/dtos/aspect.dto';
import { PaginationParamsDto } from '../../../../../core/dtos/pagination-params.dto';
import { loadAspectData } from '../../../../../shared/store/actions/aspect.action';
import { selectAspectData } from '../../../../../shared/store/selectors/aspect.selector';
import { AssessmentTrackService } from '../../../../../core/services/assessment-track.service';
import { AssessmentTrackRequestBodyDto } from '../../../../../core/dtos/assessment-track-request-body.dto';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { LocalServiceConst } from '../../../../../shared/consts/local-storage.const';
import { LocalStorageDto } from '../../../../../core/dtos/local-storage.dto';
import { UserSoeDto } from '../../../../../core/dtos/user-soe.dto';
import { LocalStorageService } from '../../../../../core/services/local-storage.service';
import { InputSmallTextComponent } from '../../../../../shared/components/input/input-small-text/input-small-text.component';
import { AssessorQcDto } from '../../../../../core/dtos/assessor-qc.dto';
import { AssessmentUpdateBodyDto } from '../../../../../core/dtos/assessment-update-body.dto';
import { dinasData } from '../../../../../shared/consts/dinas.const';
import { EmployeeResponse, UnitResponse, UserSoeService } from '../../../../../core/services/user-soe.service';
import { MessageUtil } from '../../../../../core/utils/message.util';
import { loadJabatanData } from '../../../../../shared/store/actions/jabatan.action';
import { selectJabatanData } from '../../../../../shared/store/selectors/jabatan.selector';
import { JabatanDto } from '../../../../master-data/jabatan/dtos/jabatan.dto';
import { assessorData } from '../../../../../shared/consts/assessor.const';
import { assessorQCData } from '../../../../../shared/consts/assessor-qc.const';
import { AssessmentService } from '../../../../../core/services/assessment.service';
import { ScoreService } from '../../../../../core/services/score.service';
import { CompetencyRequirementService } from '../../../../../core/services/competency-requirement.service';
import { CompetencyRequirementRequestBodyDto } from '../../../../../core/dtos/competency-requirement-request-body.dto';
import { ClusterRequirementRequestBodyDto } from '../../../../../core/dtos/cluster-requirement-request-body.dto';
import { ClusterRequirementService } from '../../../../../core/services/cluster-requirement.service';
import { ObjectDetailDto } from '../../../../../core/dtos/object-detail.dto';
import { ClusterRequirementsDto, JabatanDetailDto, MasterCompetencyRequirementsDto } from '../../../../master-data/jabatan/dtos/jabatan-detail.dto';
import { JabatanService } from '../../../../master-data/jabatan/services/jabatan.service';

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
  selector: 'app-edit-draft-assessment',
  standalone: true,
  imports: [
    HeaderbarComponent,
    ButtonComponent,
    FontAwesomeModule,
    InputSelectComponent,
    InputDateComponent,
    InputTextComponent,
    InputSmallSelectComponent,
    CommonModule,
    LoadingSpinnerComponent,
    InputSmallTextComponent
  ],
  templateUrl: './edit-draft-assessment.component.html',
  styleUrl: './edit-draft-assessment.component.css',
})
export class EditDraftAssessmentComponent implements OnInit, OnDestroy {

  faChevronLeft = faChevronLeft;
  faPlusCircle = faPlusCircle;
  faTrash = faTrash;
  faEye = faEye;
  faEyeSlash = faEyeSlash;

  private readonly unsubscribe$: Subject<void> = new Subject<void>();
  private controlSubscriptions: Array<Subscription> = [];

  isAllItemActive: boolean = true;
  assessment$: Observable<AssessmentDetailDto | null>;
  loading$: Observable<boolean>;
  aspectData$: Observable<Array<AspectDto>>;
  jabatanData$: Observable<Array<JabatanDto>>;
  assessmentDetail: AssessmentDetailDto = <AssessmentDetailDto>{};

  assessorQCData: Array<DropdownDto> = assessorQCData;
  dinasData: Array<DropdownDto> = dinasData;
  unitData: Array<DropdownDto> = [];
  personnelData: Array<DropdownDto> = [];
  jabatanData: Array<DropdownDto> = [];
  jenisJabatanData: Array<DropdownDto> = [
    {
      key: 'Struktural',
      value: 'Struktural'
    },
    {
      key: 'Non_Struktural',
      value: 'Non Struktural'
    },
  ];
  assessorData: Array<DropdownDto> = assessorData;
  jabatanDitujuData: Array<DropdownDto> = [];
  aspectData: Array<string> = [];
  formAssessment: FormGroup = <FormGroup>{};
  assessmentId: number;

  totalItemPerAspect: Array<number> = [];
  itemFilledPerAspect: Array<number> = [];
  totalBobot: number = 0;

  isCollapseActive: Array<boolean> = [];
  userInfo: UserSoeDto = <UserSoeDto>{};
  formScores : FormGroup = <FormGroup>{};
  assessmentTrackId: number | undefined;
  messageUtil: MessageUtil = new MessageUtil;
  empoloyeePerUnit: Array<UserSoeDto> = [];
  percentagePerCluster: Array<number> = [];
  actionButton: 'SEND_TO_NEXT_STEP' | 'DRAFT' | null = null;

  constructor(
    private readonly router: Router, 
    private readonly store: Store, 
    private readonly fb: FormBuilder, 
    private readonly route: ActivatedRoute, 
    private readonly assessmentTrackService: AssessmentTrackService,
    private readonly localStorageService: LocalStorageService,
    private readonly userSoeService: UserSoeService,
    private readonly assessmentService: AssessmentService,
    private readonly competencyRequirementService: CompetencyRequirementService,
    private readonly clusterRequirementService: ClusterRequirementService,
    private readonly jabatanService: JabatanService,
  ) {
    this.assessment$ = store.pipe(select(selectAssessment));
    this.loading$ = this.store.pipe(select(selectLoading));

    this.aspectData$ = this.store.select(selectAspectData);
    this.jabatanData$ = this.store.select(selectJabatanData);
    this.assessmentId = Number(this.route.snapshot.paramMap.get('id'));
  }

  ngOnInit(): void {
    this.initForm();
    this.initData();

    this.aspectData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<AspectDto>) => {
        this.aspectData = data.map((item: AspectDto) => item.aspect);
    });
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();

    this.unsubscribeFromControlChanges();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.getAssessmentById(this.assessmentId);
    this.fetchAllAspect();

    this.jabatanData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<JabatanDto>) => {
        this.jabatanData = data.map((item: JabatanDto) => ({
          key: item.id,
          value: item.jabatan,
        }));
    });
    this.assessment$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: AssessmentDetailDto | null) => {
        if(data) {
          this.assessmentDetail = data;
          this.aspects.clear();
          this.assessmentTrackId = data.tracks[0].id;

          this.assessorQC.clear();
          this.assessmentDetail.assessor_qc.map((item: AssessorQcDto, idx: number) => {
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
          
          const groupData = this.groupData(data.competencyScores).sort((a, b) => a.aspectId - b.aspectId);
          
          this.mappingDataToForm(groupData);

          this.patchForm(data);
        }
    });

    this.formAssessment.controls['dinas'].valueChanges.subscribe((val: string) => {
      if(val) {
        this.getUnitByDinas(val);
      } else {
        this.unitData = [];
        this.formAssessment.patchValue({
          unit: null
        });
      };
    });
    this.formAssessment.controls['unit'].valueChanges.subscribe((val: string) => {
      this.getEmployeeByUnit(val);
    });
    this.formAssessment.controls['assessorOneUsername'].valueChanges.subscribe((val: string) => {
      const selectedAssessor = this.assessorData.find((item: DropdownDto) => item.key === val);
      if (val) {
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
      const selectedAssessor = this.assessorData.find((item: DropdownDto) => item.key === val);
      if (val) {
        this.formAssessment.patchValue({
          assessorTwoName: selectedAssessor?.value
        });
      } else {
        this.formAssessment.patchValue({
          assessorTwoName: ''
        });
      }
    });
    this.formAssessment.controls['jenisJabatan'].valueChanges.subscribe((val: keyof typeof JenisJabatanEnum | null) => {
      if (val) {
        this.getJabatanByJenisJabatan(val);
      } else {
        this.formAssessment.patchValue({
          jabatanId: null
        });
      }
    });
    this.formScores.controls['aspects'].valueChanges.subscribe((val: Array<GroupedCompetency>) => {
      this.itemFilledPerAspect = [];
      let bobot: number = 0;
      
      val.map((aspectItem: GroupedCompetency) => {
        let itemFilled: number = 0;
        aspectItem.clusters.map((clusterItem: GroupedCluster) => {
          clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
            if (competencyItem.min > 0) itemFilled += 1;
          });
        });
        this.itemFilledPerAspect.push(itemFilled);

        if (aspectItem.aspect === 'Kompetensi') {
          aspectItem.clusters.forEach((clusterItem: GroupedCluster) => {
            bobot += clusterItem.bobot;
          });
        }
      });

      this.totalBobot = bobot;
    });
  }

  initForm(): void {
    this.formAssessment = this.fb.group({
      assessmentDate: new FormControl<Date>(new Date(), [Validators.required]),
      dinas: new FormControl<string>('', [Validators.required]),
      unit: new FormControl<string>('', [Validators.required]),
      personnelName: new FormControl<string>('', [Validators.required]),
      personnelNumber: new FormControl<string>('', [Validators.required]),
      currentJabatan: new FormControl<string>('', [Validators.required]),
      jabatanDituju: new FormControl<string>('', [Validators.required]),
      jenisJabatan: new FormControl<JenisJabatanEnum | null>(null, [Validators.required]),
      jabatanId: new FormControl<number | null>(null, [Validators.required]),
      assessorOneName: new FormControl<string | null>(null, [Validators.required]),
      assessorOneUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorTwoName: new FormControl<string | null>(null, [Validators.required]),
      assessorTwoUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorQC: this.fb.array([]),
    });
    this.formScores = this.fb.group({
      aspects: this.fb.array([]),
    });
    this.subscribeToControlChanges();
  }

  fetchAllAspect(): void {
    const params = {
      page: 1,
      size: 10
    } as PaginationParamsDto;
    this.store.dispatch(loadAspectData({ params }))
  }

  get aspects(): FormArray {
    return this.formScores.get('aspects') as FormArray;
  }

  getUnitByDinas(dinas: string): void {
    this.userSoeService
      .getUnitByDinas(dinas)
      .pipe(
        tap({
          next: (res: UnitResponse) => {
            this.unitData = [
              ...res.body.map((item: { unit: string }) => {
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

  getEmployeeByUnit(unit: string): void {
    this.userSoeService
      .getEmployeeByUnit(unit)
      .pipe(
        tap({
          next: (res: EmployeeResponse) => {
            this.empoloyeePerUnit = res.body.data;
            this.personnelData = [
              ...this.empoloyeePerUnit.map((item: UserSoeDto) => {
                return {
                  key: item.personalName,
                  value: item.personalName
                };
              })
            ];
            this.formAssessment.controls['personnelName'].valueChanges.subscribe((val: string) => {
              if (val) {
                const employeeSelected = this.empoloyeePerUnit.find((item: UserSoeDto) => item.personalName === val) as UserSoeDto;
                this.formAssessment.patchValue({
                  personnelNumber: employeeSelected.personalNumber,
                  currentJabatan: employeeSelected.personalTitle
                });
              } else {
                this.formAssessment.patchValue({
                  personnelNumber: '',
                  currentJabatan: ''
                });
              }
            });
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get empolyee data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  getJabatanById(id: number): void {
    this.jabatanService
      .getJabatanById(id)
      .pipe(
        tap({
          next: (res: ObjectDetailDto<JabatanDetailDto>) => {
            const data = res.data.clusterRequirements;
            const groupData = this.groupDataFromMaster(data).sort((a, b) => a.aspectId - b.aspectId);

            console.log(groupData);
            
            
            this.mappingDataToForm(groupData);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get scores failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  mappingDataToForm(groupData: Array<GroupedCompetency>): void {
    this.aspects.clear();
    this.percentagePerCluster = [];

    groupData.map((itemAspect: GroupedCompetency) => {
      let total: number = 0;
      this.isCollapseActive.push(true);

      let sumOfAspectPercentage: number = 0;

      const formAspect = this.fb.group({
        aspect: itemAspect.aspect,
        aspectId: itemAspect.aspectId,
        clusters: this.fb.array([]),
      });
      this.aspects.push(formAspect);
      const clusters = formAspect.get('clusters') as FormArray;

      let sumOfClusterPercentage: number = 0;

      itemAspect.clusters.map((itemCluster: GroupedCluster) => {
        const formCluster = this.fb.group({
          bobot: itemCluster.bobot,
          cluster: itemCluster.cluster,
          clusterId: itemCluster.clusterId,
          competencies: this.fb.array([]),
        });
        clusters.push(formCluster);
        const competencies = formCluster.get('competencies') as FormArray;

        itemCluster.competencies.map((itemCompetency: GroupedCompetencyItem) => {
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

        total += competencies.length;
      });

      this.totalItemPerAspect.push(total);
    });
  }

  getJabatanByJenisJabatan(jenisJabatan: keyof typeof JenisJabatanEnum): void {
    const params = {
      page: 1,
      size: 100,
      search: jenisJabatan,
    } as PaginationParamsDto;
    this.store.dispatch(loadJabatanData({ params }));
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  patchForm(data: AssessmentDetailDto): void {
    this.formAssessment.patchValue({
      ...data,
      assessmentDate: formatDate(data.assessmentDate, 'yyyy-MM-dd', 'en-US'),
      jabatanDituju: data.jabatan.jabatan,
      jenisJabatan: data.jabatan.jenisJabatan,
    });
  }

  groupDataFromMaster(data: Array<ClusterRequirementsDto>): Array<GroupedCompetency> {
    const aspectMap = new Map<number, GroupedCompetency>();
  
    data.forEach((cluster: ClusterRequirementsDto) => {
      const clusterRequirement = cluster;

      cluster.masterCompetencyRequirements.forEach((competency: MasterCompetencyRequirementsDto) => {
        const competencyRequirement = competency;
        const clusterCompetancy = competency.competency.clusterCompetency;
        const aspect = competency.competency.clusterCompetency.aspect;
  
        if (!aspectMap.has(aspect.id)) {
          aspectMap.set(aspect.id, {
            aspectId: aspect.id,
            aspect: aspect.aspect,
            clusters: []
          });
        }
  
        const aspectEntry = aspectMap.get(aspect.id);
        const clusterEntry = aspectEntry!.clusters.find(cluster => cluster.clusterId === clusterRequirement.id);
  
        if (!clusterEntry) {
          aspectEntry!.clusters.push({
            clusterId: clusterRequirement.id,
            cluster: clusterCompetancy.clusterCompetency,
            bobot: clusterRequirement.bobot,
            competencies: [{
              competencyId: competencyRequirement.id,
              competencyRequirementId: competencyRequirement.id,
              competency: competencyRequirement.competency.competency,
              min: competencyRequirement.score,
              score: competencyRequirement.score
            }]
          });
        } else {
          clusterEntry.competencies.push({
            competencyId: competencyRequirement.id,
            competencyRequirementId: competencyRequirement.id,
            competency: competencyRequirement.competency.competency,
            min: competencyRequirement.score,
            score: competencyRequirement.score
          });
        }
      });
    });
  
    return Array.from(aspectMap.values());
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
            bobot: clusterCompetency.finalBobot,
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

  get assessorQC(): FormArray {
    return this.formAssessment.get('assessorQC') as FormArray
  }

  newAssessorQc(): FormGroup {
    return this.fb.group({
      assessorPersonnelNumber: new FormControl<string | null>(null, [Validators.required, Validators.pattern(/^\d+$/)]),
      assessorName: new FormControl<string>('', [Validators.required, Validators.pattern(/^\d+$/)]),
      aspect: this.fb.array([]),
    })
  }

  addAssessorQc(): void {
    const control = this.newAssessorQc();
    this.assessorQC.push(control);
    this.subscribeToControlChange(control);
  }

  subscribeToControlChanges(): void {
    this.assessorQC.controls.forEach(control => this.subscribeToControlChange(control as FormGroup))
  }

  subscribeToControlChange(control: FormGroup): void {
    const assessorPersonnelNumber = control.get('assessorPersonnelNumber') as FormControl;
    const sub = assessorPersonnelNumber.valueChanges.subscribe(value => {
      const index = this.assessorQC.controls.indexOf(control) as number
      const selectedItem = this.assessorQCData.find(item => item.key === value.assessorPersonnelNumber)
      const assessorQcName = this.assessorQC.at(index).get('assessorName') as FormControl
      assessorQcName.patchValue(selectedItem?.value)
    })

    this.controlSubscriptions.push(sub as Subscription)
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

  getAssessmentById(id: number): void {
    this.store.dispatch(getAssessmentById({ id }))
  }

  toggleCollapse(idx: number): void {
    this.isCollapseActive[idx] = !this.isCollapseActive[idx];
  }

  toggleAllItem(): void {
    this.isAllItemActive = !this.isAllItemActive;
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this Assessor QC?',
    icon: 'question',
  })
  deleteAssessorQc(idx: number): void {
    this.assessorQC.removeAt(idx);
    this.controlSubscriptions[idx].unsubscribe();
    this.controlSubscriptions.splice(idx, 1);
  }

  backToDraftAssessment(): void {
    this.router.navigate(['draft-assessment']);
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data ?',
    icon: 'question',
  })
  sendToNextStep(): void {
    if ((this.totalBobot === 100 && this.formAssessment.value.jenisJabatan === 'Struktural') || this.formAssessment.value.jenisJabatan === 'Non_Struktural') {
      this.actionButton = 'SEND_TO_NEXT_STEP';
      const requestBody: AssessmentUpdateBodyDto = {
        assessmentDate: (new Date(this.formAssessment.value.assessmentDate).toISOString()),
        jabatanId: this.formAssessment.value.jabatanId,
        assessorOneName: this.formAssessment.value.assessorOneName,
        assessorOneUsername: this.formAssessment.value.assessorOneUsername,
        assessorTwoName: this.formAssessment.value.assessorTwoName,
        assessorTwoUsername: this.formAssessment.value.assessorTwoUsername,
        updatedBy: this.userInfo.personalNumber,
        assessorQC: this.formAssessment.value.assessorQC,
      };
      this.assessmentService
        .upadateAssessment(this.assessmentDetail.id, requestBody)
        .pipe(
          tap({
            next: (_) => {
              this.updateScore();
            },
            error: (_) => {
              this.messageUtil.swalMessage('Failed to update assessment. Please, try again', 'error');
            }
          }),
          takeUntil(this.unsubscribe$)
        )
        .subscribe();
    } else {
      this.messageUtil.swalMessage('Bobot must be equal to 100', 'warning');
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to save this data ?',
    icon: 'question',
  })
  saveAsDraft(): void {
    this.actionButton = 'DRAFT';
    const requestBody: AssessmentUpdateBodyDto = {
      assessmentDate: (new Date(this.formAssessment.value.assessmentDate).toISOString()),
      jabatanId: this.formAssessment.value.jabatanId,
      assessorOneName: this.formAssessment.value.assessorOneName,
      assessorOneUsername: this.formAssessment.value.assessorOneUsername,
      assessorTwoName: this.formAssessment.value.assessorTwoName,
      assessorTwoUsername: this.formAssessment.value.assessorTwoUsername,
      updatedBy: this.userInfo.personalNumber,
      assessorQC: this.formAssessment.value.assessorQC,
    };
    this.assessmentService
      .upadateAssessment(this.assessmentDetail.id, requestBody)
      .pipe(
        tap({
          next: (_) => {
            this.updateScore();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Failed to update assessment. Please, try again', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this assessment?',
    icon: 'question',
  })
  deleteAssessment(): void {
    const id: number = this.assessmentDetail.id;
    this.store.dispatch(deleteAssessment({ id }));
  }

  updateScore(): void {
    let competencyBody: Array<CompetencyRequirementRequestBodyDto> = [];
    let clusterBody: Array<ClusterRequirementRequestBodyDto> = [];
    this.formScores.value.aspects.map((aspectItem: GroupedCompetency) => {
      aspectItem.clusters.map((clusterItem: GroupedCluster) => {
        clusterBody.push({
          id: clusterItem.clusterId,
          finalBobot: clusterItem.bobot,
          updatedBy: this.userInfo.personalNumber
        });
        clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
          if (competencyItem.min > 0 || this.actionButton === 'DRAFT') {
            competencyBody.push({
              id: competencyItem.competencyRequirementId,
              finalScore: competencyItem.min,
              updatedBy: this.userInfo.personalNumber
            });
          }
        });
      });
    });
    this.competencyRequirementService
      .upadateCompetencyRequirement(competencyBody)
      .pipe(
        tap({
          next: (_) => {
            this.clusterRequirementService
              .upadateClusterRequirement(clusterBody)
              .pipe(
                tap({
                  next: (_) => {
                    if (this.actionButton === 'DRAFT') {
                      this.messageUtil.swalMessage('Draft assessment successfully updated', 'success');
                      this.router.navigate(['draft-assessment']);
                    } else {
                      this.updateStatusTrack();
                    }
                  },
                  error: (_) => {
                    this.messageUtil.swalMessage('Failed to update bobot. Please, try again', 'error');
                  }
                }),
                takeUntil(this.unsubscribe$)
              )
              .subscribe();
          },
          error: (_) => {
            this.messageUtil.swalMessage('Failed to update score. Please, try again', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  updateStatusTrack(): void {
    const body: AssessmentTrackRequestBodyDto =  {
      assessmentId: this.assessmentId as number,
      initialReviewBy: this.userInfo.personalNumber,
      statusInitialReview: 'On_Progress',
      initialReviewDate: (new Date()).toISOString(),
      qcReviewBy: null,
      statusQcReview:  'Not_Yet',
      qcReviewDate: null,
      finalizationBy: null,
      statusFinalization: 'Not_Yet',
      finalizationDate: null,
      assessmentStatus: 'On_Progress'
    };
    this.assessmentTrackService
      .upadateStatus(this.assessmentTrackId as number, body)
      .pipe(
        tap({
          next: (_) => {
            this.messageUtil.swalMessage('Draft assessment successfully updated', 'success');
            this.router.navigate(['draft-assessment']);
          },
          error: (_) => {
            this.messageUtil.swalMessage('Failed to update status. Please, try again', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reset this score?',
    icon: 'question',
  })
  reloadMasterData(): void {
    this.getJabatanById(this.formAssessment.value.jabatanId);
  }
}
