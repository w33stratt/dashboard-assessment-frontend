import { Component, OnDestroy, OnInit } from '@angular/core';
import {
  faPlusCircle,
  faTrash,
  faEye,
  faEyeSlash,
} from '@fortawesome/free-solid-svg-icons';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { InputDateComponent } from '../../../shared/components/input/input-date/input-date.component';
import { InputTextComponent } from '../../../shared/components/input/input-text/input-text.component';
import { InputSelectComponent } from '../../../shared/components/input/input-select/input-select.component';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { InputSmallSelectComponent } from '../../../shared/components/input/input-small-select/input-small-select.component';
import { Confirmable } from '../../../core/decorators/confirmable.decorator';
import { AssessorQcListComponent } from '../../../shared/components/assessor-qc-list/assessor-qc-list.component';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { DropdownDto } from '../../../core/dtos/dropdown.dto';
import { JenisJabatanEnum } from '../../master-data/jabatan/enums/jenis-jabatan.enum';
import { Observable, Subject, Subscription, takeUntil, tap } from 'rxjs';
import { EmployeeResponse, UnitResponse, UserSoeService } from '../../../core/services/user-soe.service';
import { MessageUtil } from '../../../core/utils/message.util';
import { UserSoeDto } from '../../../core/dtos/user-soe.dto';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { Store } from '@ngrx/store';
import { selectJabatan, selectJabatanData } from '../../../shared/store/selectors/jabatan.selector';
import { JabatanDto } from '../../master-data/jabatan/dtos/jabatan.dto';
import { AspectDto } from '../../master-data/aspect/dtos/aspect.dto';
import { selectAspectData } from '../../../shared/store/selectors/aspect.selector';
import { loadAspectData } from '../../../shared/store/actions/aspect.action';
import { CommonModule } from '@angular/common';
import { ClusterRequirementsDto, JabatanDetailDto, MasterCompetencyRequirementsDto } from '../../master-data/jabatan/dtos/jabatan-detail.dto';
import { AssessmentRequestBodyDto } from '../../../core/dtos/assessment-request-body';
import { createAssessment } from '../../../shared/store/actions/assessment.action';
import { dinasData } from '../../../shared/consts/dinas.const';
import { InputSmallTextComponent } from '../../../shared/components/input/input-small-text/input-small-text.component';
import { LocalStorageDto } from '../../../core/dtos/local-storage.dto';
import { LocalServiceConst } from '../../../shared/consts/local-storage.const';
import { LocalStorageService } from '../../../core/services/local-storage.service';
import { assessorData } from '../../../shared/consts/assessor.const';
import { assessorQCData } from '../../../shared/consts/assessor-qc.const';
import { JabatanService } from '../../master-data/jabatan/services/jabatan.service';
import { ObjectDetailDto } from '../../../core/dtos/object-detail.dto';
import { PaginationDto } from '../../../core/dtos/pagination.dto';

interface GroupedCompetencyItem {
  competencyId: number;
  competency: string;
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
  selector: 'app-launch-assessment',
  standalone: true,
  imports: [
    AssessorQcListComponent,
    HeaderbarComponent,
    InputDateComponent,
    InputTextComponent,
    InputSelectComponent,
    ButtonComponent,
    FontAwesomeModule,
    InputSmallSelectComponent,
    CommonModule,
    InputSmallTextComponent
  ],
  templateUrl: './launch-assessment.component.html',
  styleUrl: './launch-assessment.component.css',
})
export class LaunchAssessmentComponent implements OnInit, OnDestroy {
  faPlusCircle = faPlusCircle;
  faTrash = faTrash;
  faEye = faEye;
  faEyeSlash = faEyeSlash;

  private unsubscribe$: Subject<void> = new Subject<void>();
  private controlSubscriptions: Subscription[] = [];

  objectKeys = Object.keys;
  isAllItemActive: boolean = false;
  isCollapseActive: Array<boolean> = [];
  messageUtil: MessageUtil = new MessageUtil;
  isCollapseAspekKompetensiActive: boolean = false;

  jabatanData$: Observable<Array<JabatanDto>>;
  aspectData$: Observable<Array<AspectDto>>;
  jabatan$:Observable<JabatanDetailDto | null>;

  formJenisJabatan: FormControl = new FormControl();
  formAssessment : FormGroup = <FormGroup>{};
  formScores : FormGroup = <FormGroup>{};
  dinasData: Array<DropdownDto> = dinasData;
  unitData: Array<DropdownDto> = [];
  jabatanData: Array<DropdownDto> = [];
  finalRecommendationData: Array<DropdownDto> = [];
  personnelData: Array<DropdownDto> = [];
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
  empoloyeePerUnit: Array<UserSoeDto> = [];
  assessorData: Array<DropdownDto> = assessorData;
  assessorQCData: Array<DropdownDto> = assessorQCData;
  aspectData: Array<string> = [];
  competencies: Array<GroupedCompetency> = [];
  totalItemPerAspect: Array<number> = [];
  itemFilledPerAspect: Array<number> = [];
  totalBobot: number = 0;
  userInfo: UserSoeDto = <UserSoeDto>{};

  constructor(
    private readonly fb: FormBuilder,
    private readonly userSoeService: UserSoeService,
    private readonly store: Store,
    private readonly localStorageService: LocalStorageService,
    private readonly jabatanService: JabatanService,
  ) {
    this.jabatanData$ = this.store.select(selectJabatanData);
    this.aspectData$ = this.store.select(selectAspectData);

    this.jabatan$ = this.store.select(selectJabatan);
  }

  ngOnInit(): void {
    this.initForm();
    this.initData();

    this.aspectData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<AspectDto>) => {
        this.aspectData = data.map((item: AspectDto) => item.aspect);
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
      if (val) {
        this.getEmployeeByUnit(val);
      } else {
        this.personnelData = [];
        this.formAssessment.patchValue({
          personnelName: null,
        });
      }
    });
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
    this.formAssessment.controls['jabatanId'].valueChanges.subscribe((val: number) => {
      if (val) {
        this.getJabatanById(val);
      } else {
        this.jabatanData = [];
        this.aspects.clear();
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
    this.formJenisJabatan.valueChanges.subscribe((val: keyof typeof JenisJabatanEnum | null) => {
      if (val) {
        this.getJabatanByJenisJabatan(val);
        this.formAssessment.patchValue({
          jabatanId: null
        });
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
            if (competencyItem.score > 0) itemFilled += 1;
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

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();

    this.unsubscribeFromControlChanges();
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.fetchAllAspect();
  }

  initForm(): void {
    this.formAssessment = this.fb.group({
      assessmentDate: new FormControl<Date | null>(null, [Validators.required]),
      dinas: new FormControl<string | null>(null, [Validators.required]),
      unit: new FormControl<string | null>(null, [Validators.required]),
      personnelName: new FormControl<string | null>(null, [Validators.required]),
      personnelNumber: new FormControl<string>('', [Validators.required]),
      currentJabatan: new FormControl<string>('', [Validators.required]),
      jabatanId: new FormControl<number | null>(null, [Validators.required]),
      assessorOneName: new FormControl<string>('', [Validators.required]),
      assessorOneUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorTwoName: new FormControl<string>('', [Validators.required]),
      assessorTwoUsername: new FormControl<string | null>(null, [Validators.required]),
      assessorQC: this.fb.array([]),
      mClusterRequirement: this.fb.array([]),
      mCompetencyRequirement: this.fb.array([]),
    });
    this.formScores = this.fb.group({
      aspects: this.fb.array([]),
    });
    this.formJenisJabatan = new FormControl<keyof typeof JenisJabatanEnum | null>(null, [Validators.required]);

    this.assessorQC.push(this.newAssessorQc());

    this.subscribeToControlChanges();
  }

  get aspects(): FormArray {
    return this.formScores.get('aspects') as FormArray;
  }

  mappingDataToForm(groupData: Array<GroupedCompetency>): void {
    this.aspects.clear();

    groupData.map((itemAspect: GroupedCompetency) => {
      let total: number = 0;
      this.isCollapseActive.push(true);
      
      const formAspect = this.fb.group({
        aspect: itemAspect.aspect,
        aspectId: itemAspect.aspectId,
        clusters: this.fb.array([]),
      });
      this.aspects.push(formAspect);
      const clusters = formAspect.get('clusters') as FormArray;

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
          const formCompetency = this.fb.group({
            competency: itemCompetency.competency,
            competencyId: itemCompetency.competencyId,
            score: [itemCompetency.score, [Validators.required, Validators.max(6), Validators.min(0)]],
          });
          competencies.push(formCompetency);
        });

        total += competencies.value.length;
      });

      this.totalItemPerAspect.push(total);
    });
  }

  newAssessorQc(): FormGroup {
    return this.fb.group({
      assessorPersonnelNumber: new FormControl<string | null>(null, [Validators.required, Validators.pattern(/^\d+$/)]),
      assessorName: new FormControl<string>('', [Validators.required]),
      aspect: this.fb.array([]),
    });
  }

  newCluster(id: number, bobot: number): FormGroup {
    return this.fb.group({
      clusterRequirementId: new FormControl<number>(id, [Validators.required, Validators.pattern(/^\d+$/)]),
      scoreBobot: new FormControl<number>(bobot, [Validators.required, Validators.pattern(/^\d+$/)]),
    });
  }

  newCompetency(id: number, score: number): FormGroup {
    return this.fb.group({
      competencyRequirementId: new FormControl<number>(id, [Validators.required, Validators.pattern(/^\d+$/)]),
      score: new FormControl<number>(score, [Validators.required, Validators.pattern(/^\d+$/)]),
    });
  }

  newAspect(aspect: string): FormControl {
    return this.fb.control(aspect);
  }

  get assessorQC(): FormArray {
    return this.formAssessment.get('assessorQC') as FormArray;
  }

  get clusterCompetencyScores(): FormArray {
    return this.formAssessment.get('clusterCompetencyScores') as FormArray;
  }
  
  get competencyScores(): FormArray {
    return this.formAssessment.get('competencyScores') as FormArray;
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  getJabatanById(id: number): void {
    this.jabatanService
      .getJabatanById(id)
      .pipe(
        tap({
          next: (res: ObjectDetailDto<JabatanDetailDto>) => {
            const data = res.data.clusterRequirements;
            const groupData = this.groupData(data).sort((a, b) => a.aspectId - b.aspectId);
            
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

  groupData(data: Array<ClusterRequirementsDto>): Array<GroupedCompetency> {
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
              competency: competencyRequirement.competency.competency,
              score: competencyRequirement.score
            }]
          });
        } else {
          clusterEntry.competencies.push({
            competencyId: competencyRequirement.id,
            competency: competencyRequirement.competency.competency,
            score: competencyRequirement.score
          });
        }
      });
    });
  
    return Array.from(aspectMap.values());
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
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get empolyee data failed', 'error');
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
    this.jabatanService
      .getAllJabatan(params)
      .pipe(
        tap({
          next: (res: PaginationDto<JabatanDto>) => {
            this.jabatanData = res.data
              .filter((item: JabatanDto) => item.statusRequirement === 'Enable')
              .map((item: JabatanDto) => ({
                key: item.id,
                value: item.jabatan,
              })
            );
          },
          error: (_) => {
            this.messageUtil.swalMessage('Get jabatan data failed', 'error');
          }
        }),
        takeUntil(this.unsubscribe$)
      )
      .subscribe()
  }

  fetchAllAspect(): void {
    const params = {
      page: 1,
      size: 10
    } as PaginationParamsDto;
    this.store.dispatch(loadAspectData({ params }));
  }

  toggleCollapse(idx: number): void {
    this.isCollapseActive[idx] = !this.isCollapseActive[idx];
  }

  toggleAllItem(): void {
    this.isAllItemActive = !this.isAllItemActive;
  }

  addAssessorQc(): void {
    const control = this.newAssessorQc();
    this.assessorQC.push(control);
    this.subscribeToControlChange(control);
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
      const control = new FormControl<string>(target.value, [Validators.required]);
      aspect.push(control);
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    if ((this.totalBobot === 100 && this.formJenisJabatan.value === 'Struktural') || this.formJenisJabatan.value === 'Non_Struktural') {
      let mClusterRequirement: Array<{ 
        clusterRequirementId: number;
        finalBobot: number;
      }> = [];
      let mCompetencyRequirement: Array<{ 
        competencyRequirementId: number;
        finalScore: number;
      }> = [];
      this.aspects.value.map((aspectItem: GroupedCompetency) => {
        aspectItem.clusters.map((clusterItem: GroupedCluster) => {
          mClusterRequirement.push({
            clusterRequirementId: clusterItem.clusterId,
            finalBobot: clusterItem.bobot
          });
          clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
            if (competencyItem.score > 0) {
              mCompetencyRequirement.push({
                competencyRequirementId: competencyItem.competencyId,
                finalScore: competencyItem.score
              });
            }
          });
        });
      });
  
      const requestBody: AssessmentRequestBodyDto = {
        ...this.formAssessment.value,
        mClusterRequirement,
        mCompetencyRequirement,
        assessmentDate: (new Date(this.formAssessment.value.assessmentDate).toISOString()),
        createdBy: this.userInfo.personalNumber,
        status: 'On_Progress',
        finalScore: 0,
      };
      this.store.dispatch(createAssessment({ requestBody }));
    } else {
      this.messageUtil.swalMessage('Bobot must be equal to 100', 'warning');
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to save this data?',
    icon: 'question',
  })
  onSave(): void {
    let mClusterRequirement: Array<{ 
      clusterRequirementId: number;
      finalBobot: number;
    }> = [];
    let mCompetencyRequirement: Array<{ 
      competencyRequirementId: number;
      finalScore: number;
    }> = [];
    this.aspects.value.map((aspectItem: GroupedCompetency) => {
      aspectItem.clusters.map((clusterItem: GroupedCluster) => {
        mClusterRequirement.push({
          clusterRequirementId: clusterItem.clusterId,
          finalBobot: clusterItem.bobot
        });
        clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
          mCompetencyRequirement.push({
            competencyRequirementId: competencyItem.competencyId,
            finalScore: competencyItem.score
          });
        });
      });
    });

    const requestBody: AssessmentRequestBodyDto = {
      ...this.formAssessment.value,
      mClusterRequirement,
      mCompetencyRequirement,
      assessmentDate: (new Date(this.formAssessment.value.assessmentDate).toISOString()),
      createdBy: this.userInfo.personalNumber,
      status: 'Draft',
      finalScore: 0,
    };
    this.store.dispatch(createAssessment({ requestBody }));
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
