import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import {
  faEye,
  faEyeSlash,
  faChevronLeft,
} from '@fortawesome/free-solid-svg-icons';
import { InputTextComponent } from '../../../../../shared/components/input/input-text/input-text.component';
import { InputSelectComponent } from '../../../../../shared/components/input/input-select/input-select.component';
import { ButtonComponent } from '../../../../../shared/components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule, Location } from '@angular/common';
import{
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Store, select } from '@ngrx/store';
import {
  createJabatan,
  getJabatanById,
  updateJabatan,
} from '../../../../../shared/store/actions/jabatan.action';
import {
  selectJabatan,
  selectLoading as selectLoadingJabatanDetail,
} from '../../../../../shared/store/selectors/jabatan.selector';
import { Observable, Subject, takeUntil } from 'rxjs';
import { JabatanDto } from '../../dtos/jabatan.dto';
import { Confirmable } from '../../../../../core/decorators/confirmable.decorator';
import { DropdownDto } from '../../../../../core/dtos/dropdown.dto';
import { PaginationParamsDto } from '../../../../../core/dtos/pagination-params.dto';
import { loadCompetencyData } from '../../../../../shared/store/actions/competency.action';
import { selectCompetencyData, selectLoading as selectLoadingCompetency } from '../../../../../shared/store/selectors/competency.selector';
import { CompetencyDto } from '../../../competency/dtos/competency.dto';
import { LoadingSpinnerComponent } from '../../../../../shared/components/loading-spinner/loading-spinner.component';
import { ActivatedRoute } from '@angular/router';
import { ClusterRequirementsDto, JabatanDetailDto, MasterCompetencyRequirementsDto } from '../../dtos/jabatan-detail.dto';
import { InputSmallTextComponent } from '../../../../../shared/components/input/input-small-text/input-small-text.component';
import { ClusterRequirementsInsertBodyDto, JabatanInsertBodyDto } from '../../dtos/jabatan-insert-body.dto';
import { clusterRequirementsUpdateBodyDto, JabatanUpdateBodyDto } from '../../dtos/jabatan-update-body.dto';
import { JenisJabatanEnum } from '../../enums/jenis-jabatan.enum';
import { LocalStorageService } from '../../../../../core/services/local-storage.service';
import { LocalStorageDto } from '../../../../../core/dtos/local-storage.dto';
import { LocalServiceConst } from '../../../../../shared/consts/local-storage.const';
import { UserSoeDto } from '../../../../../core/dtos/user-soe.dto';
import { MessageUtil } from '../../../../../core/utils/message.util';
import { loadAspectData } from '../../../../../shared/store/actions/aspect.action';
import { selectAspectData } from '../../../../../shared/store/selectors/aspect.selector';
import { AspectDto } from '../../../aspect/dtos/aspect.dto';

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
  selector: 'app-jabatan-form',
  standalone: true,
  imports: [
    InputTextComponent,
    InputSelectComponent,
    ButtonComponent,
    FontAwesomeModule,
    JabatanFormComponent,
    ReactiveFormsModule,
    CommonModule,
    LoadingSpinnerComponent,
    InputSmallTextComponent
  ],
  templateUrl: './jabatan-form.component.html',
  styleUrl: './jabatan-form.component.css',
})
export class JabatanFormComponent implements OnInit, OnDestroy {
  @Input() title: string = '';

  faEye = faEye;
  faEyeSlash = faEyeSlash;
  faChevronLeft = faChevronLeft;

  private readonly unsubscribe$: Subject<void> = new Subject();

  messageUtil: MessageUtil = new MessageUtil;
  objectKeys = Object.keys;
  isCollapseActive: Array<boolean> = [];
  jabatanDetailData: JabatanDto = <JabatanDto>{};
  competencyData: Array<CompetencyDto> = [];
  clusterRequirementsData: Array<ClusterRequirementsDto> = [];
  jabatanId: number | null = null;
  totalItemPerAspect: Array<number> = [];
  itemFilledPerAspect: Array<number> = [];
  totalBobot: number = 0;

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

  statusData: Array<DropdownDto> = [
    {
      key: 'Enable',
      value: 'Enable'
    },
    {
      key: 'Disable',
      value: 'Disable'
    }
  ];

  formJob: FormGroup = <FormGroup>{};
  formScores : FormGroup = <FormGroup>{};
  userInfo: UserSoeDto = <UserSoeDto>{};
  aspectData: Array<DropdownDto> = [];
  aspectCalculate: Array<string> = [];

  loadingCompetency$: Observable<boolean>;
  loadingJabatanDetail$: Observable<boolean>;
  jabatan$:Observable<JabatanDetailDto | null>;
  competencyData$: Observable<Array<CompetencyDto>>;
  aspectData$: Observable<Array<AspectDto>>;

  constructor(
    private readonly location: Location,
    private readonly fb: FormBuilder,
    private readonly store: Store,
    private readonly route: ActivatedRoute,
    private readonly localStorageService: LocalStorageService,
  ) {
    this.jabatan$ = this.store.select(selectJabatan);
    this.competencyData$ = this.store.select(selectCompetencyData);
    this.loadingCompetency$ = this.store.pipe(select(selectLoadingCompetency));
    this.loadingJabatanDetail$ = this.store.pipe(select(selectLoadingJabatanDetail));

    this.aspectData$ = this.store.select(selectAspectData);

    const jabatanId = this.route.snapshot.paramMap.get('id');
    this.jabatanId = jabatanId as unknown as number;
  }

  ngOnInit(): void {
    this.initForm();
    this.initData();

    this.aspectData$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: Array<AspectDto>) => {
        this.aspectData = data.map((item: AspectDto) => {
          return {
            key: item.aspect,
            value: item.aspect
          };
        });
    });
    
    if (this.jabatanId) {
      this.getJabatanById(this.jabatanId);
      this.patchForm();
    } else {
      const params = {
        page: 1,
        size: 100,
      };
      this.fetchDataCompetency(params);

      this.competencyData$
        .pipe(takeUntil(this.unsubscribe$))
        .subscribe((data: Array<CompetencyDto>) => {
          if (data.length) {
            this.competencyData = data;
            this.clusterRequirements.clear();

            const groupData = this.groupData(this.competencyData).sort((a, b) => a.aspectId - b.aspectId);
            this.mappingDataToForm(groupData);
          }
      });
    }

    this.formJob.controls['jenisJabatan'].valueChanges.subscribe((val: keyof typeof JenisJabatanEnum | null) => {
      if (!val || val === 'Struktural') {
        this.formJob.patchValue({
          finalRecommendation: null
        });
      }
    });
    this.formJob.controls['clusterRequirements'].valueChanges.subscribe((val: Array<GroupedCompetency>) => {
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
  }

  initData(): void {
    this.getUserInfoFromLocalStorage();
    this.fetchAllAspect();
  }

  getUserInfoFromLocalStorage(): void {
    const userInfoResult = {
      ...this.localStorageService.getData(LocalServiceConst.USER_INFO),
    } as unknown as LocalStorageDto;
    if (userInfoResult.result) this.userInfo = JSON.parse(userInfoResult.result);
  }

  initForm(): void {
    this.formJob = this.fb.group({
      jabatan: new FormControl<string>('', [Validators.required]),
      jenisJabatan: new FormControl<keyof typeof JenisJabatanEnum | null>(null, [Validators.required]),
      statusRequirement: new FormControl<string | null>(null, [Validators.required]),
      finalRecommendation: new FormControl<string | null>(null),
      clusterRequirements: this.fb.array([]),
    });
    this.formScores = this.fb.group({
      clusterRequirements: this.fb.array([]),
    });
  }

  get clusterRequirements(): FormArray {
    return this.formJob.get('clusterRequirements') as FormArray;
  }

  newCluster(idx: number): FormGroup {
    return this.fb.group({
      clusterCompetencyId: new FormControl<number>(idx, [Validators.required, Validators.pattern(/^\d+$/)]),
      bobot: new FormControl<number>(0),
      competencyRequirements: this.fb.array([]),
    });
  }

  newCompetency(competencyIdx: number): FormGroup {
    return this.fb.group({
      competencyId: new FormControl<number>(competencyIdx, [Validators.required, Validators.pattern(/^\d+$/)]),
      score: new FormControl<number>(0, [Validators.required]),
    });
  }

  addClusterRequirement(idx: number): void {
    this.clusterRequirements.push(
      this.newCluster(idx)
    );
  }

  addCompetencyRequirement(idx: number, competencyIdx: number): void {
    const competencyRequirements = this.clusterRequirements
      .at(idx)
      .get('competencyRequirements') as FormArray;
    competencyRequirements.push(
      this.newCompetency(competencyIdx)
    );
  }

  fetchDataCompetency(params: PaginationParamsDto): void {
    this.store.dispatch(loadCompetencyData({ params }));
  }

  patchForm(): void {
    this.jabatan$
      .pipe(takeUntil(this.unsubscribe$))
      .subscribe((data: JabatanDetailDto | null) => {
        if (data) {
          this.formJob.patchValue({
            jabatan: data.jabatan,
            jenisJabatan: data.jenisJabatan,
            statusRequirement: data.statusRequirement
          });
          this.aspectCalculate = data.aspectCalculate;
          this.clusterRequirementsData = data.clusterRequirements;
          this.clusterRequirements.clear();

          const groupData = this.groupDetailData(this.clusterRequirementsData).sort((a, b) => a.aspectId - b.aspectId);
          this.mappingDataToForm(groupData);
        }
      });
  }

  fetchAllAspect(): void {
    const params = {
      page: 1,
      size: 10
    } as PaginationParamsDto;
    this.store.dispatch(loadAspectData({ params }));
  }

  mappingDataToForm(groupData: Array<GroupedCompetency>): void {
    groupData.map((itemAspect: GroupedCompetency) => {
      let total: number = 0;
      this.isCollapseActive.push(true);
      
      const formAspect = this.fb.group({
        aspect: itemAspect.aspect,
        aspectId: itemAspect.aspectId,
        clusters: this.fb.array([]),
      });
      this.clusterRequirements.push(formAspect);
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

  groupData(data: Array<CompetencyDto>): Array<GroupedCompetency> {
    const aspectMap = new Map<number, GroupedCompetency>();
  
    data.forEach((competency: CompetencyDto) => {
        const aspect = competency.clusterCompetency.aspect;
        const clusterCompetency = competency.clusterCompetency;
        const competencyRequirement = competency;
  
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
            cluster: clusterCompetency.clusterCompetency,
            bobot: 0,
            competencies: [{
              competencyId: competency.id,
              competency: competencyRequirement.competency,
              score: 0
            }]
          });
        } else {
          clusterEntry.competencies.push({
            competencyId: competency.id,
            competency: competencyRequirement.competency,
            score: 0
          });
        }
    });
  
    return Array.from(aspectMap.values());
  }

  groupDetailData(data: Array<ClusterRequirementsDto>): Array<GroupedCompetency> {
    const aspectMap = new Map<number, GroupedCompetency>();
  
    data.forEach((cluster: ClusterRequirementsDto) => {
      const clusterRequirement = cluster;

      cluster.masterCompetencyRequirements.forEach((competency: MasterCompetencyRequirementsDto) => {
        const competencyRequirement = competency;
        const clusterCompetency = competency.competency.clusterCompetency;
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
            cluster: clusterCompetency.clusterCompetency,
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

  competencyRequirements(idx: number): FormArray {
    return this.clusterRequirements.at(idx).get('competencyRequirements') as FormArray;
  }

  getJabatanById(id: number): void {
    this.store.dispatch(getJabatanById({ id }));
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to save this data?',
    icon: 'question',
  })
  onSubmit() {
    if ((this.totalBobot === 100 && this.formJob.value.jenisJabatan === 'Struktural') || this.formJob.value.jenisJabatan === 'Non_Struktural') {
      let clusterBody: Array<ClusterRequirementsInsertBodyDto> = [];
      let startId: number = 0;
      this.clusterRequirements.value.map((aspectItem: GroupedCompetency) => {
        aspectItem.clusters.map((clusterItem: GroupedCluster, idx: number) => {
          clusterBody.push({
            clusterCompetencyId: clusterItem.clusterId,
            bobot: clusterItem.bobot,
            competencyRequirements: []
          });
          clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
            clusterBody[idx + startId].competencyRequirements.push({
              competencyId: competencyItem.competencyId,
              score: competencyItem.score
            });
          });
        });
  
        startId += aspectItem.clusters.length;
      });
  
      const requestBody: JabatanInsertBodyDto = {
        ...this.formJob.value,
        aspectCalculate: this.formJob.value.jenisJabatan === 'Non_Struktural' ? this.aspectCalculate : [],
        clusterRequirements: clusterBody,
        createdBy: this.userInfo.personalNumber
      };
      this.store.dispatch(createJabatan({ requestBody }));
    } else {
      this.messageUtil.swalMessage('Bobot must be equal to 100', 'warning');
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want update this data?',
    icon: 'question',
  })
  onUpdate() {
    if ((this.totalBobot === 100 && this.formJob.value.jenisJabatan === 'Struktural') || this.formJob.value.jenisJabatan === 'Non_Struktural') {
      let clusterBody: Array<clusterRequirementsUpdateBodyDto> = [];
      let startId: number = 0;
      this.clusterRequirements.value.map((aspectItem: GroupedCompetency) => {
        aspectItem.clusters.map((clusterItem: GroupedCluster, idx: number) => {
          clusterBody.push({
            clusterRequirementId: clusterItem.clusterId,
            bobot: clusterItem.bobot,
            competencyRequirements: []
          });
          clusterItem.competencies.map((competencyItem: GroupedCompetencyItem) => {
            clusterBody[idx].competencyRequirements.push({
              competencyRequirementId: competencyItem.competencyId,
              score: competencyItem.score
            });
          });
        });
  
        startId += aspectItem.clusters.length;
      });
  
      const requestBody: JabatanUpdateBodyDto = {
        ...this.formJob.value,
        aspectCalculate: this.formJob.value.jenisJabatan === 'Non_Struktural' ? this.aspectCalculate : [],
        clusterRequirements: clusterBody,
        updatedBy: this.userInfo.personalNumber
      };
      this.store.dispatch(updateJabatan({ id: this.jabatanId as number, requestBody }));
    } else {
      this.messageUtil.swalMessage('Bobot must be equal to 100', 'warning');
    }
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to reset this data?',
    icon: 'question',
  })
  onReset() {
    this.formJob.reset();
    this.clusterRequirements.clear();

    this.mappingDataToForm(
      this.jabatanId ? this.groupDetailData(this.clusterRequirementsData) : this.groupData(this.competencyData)
    );
  }

  toggleCollapse(idx: number): void {
    this.isCollapseActive[idx] = !this.isCollapseActive[idx];
  }

  closeAddNewJabatan(): void {
    this.location.back();
  }

  onCheckboxChange(event: Event): void {
    const target = event.target as HTMLInputElement;

    if (this.aspectCalculate.includes(target.value)) {
      const index = this.aspectCalculate.indexOf(target.value) as number;
      this.aspectCalculate.splice(index, 1);
    } else {
      this.aspectCalculate.push(target.value);
    }
  }
}

