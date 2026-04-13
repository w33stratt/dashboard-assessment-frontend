import { Component, OnDestroy, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../shared/components/headerbar/headerbar.component';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable, Subject } from 'rxjs';
import {
  faPlusCircle,
  faPencil,
  faTrash,
  faSadTear,
  faPaperclip,
  faEye,
  faXmarkCircle
} from '@fortawesome/free-solid-svg-icons';
import { LocalStorageService } from '../../core/services/local-storage.service';
import { PaginationParamsDto } from '../../core/dtos/pagination-params.dto';
import { LocalStorageDto } from '../../core/dtos/local-storage.dto';
import { LocalServiceConst } from '../../shared/consts/local-storage.const';
import { UserSoeDto } from '../../core/dtos/user-soe.dto';
import { GuidanceDto, MetaFileDto } from './dtos/guidance.dto';
import { select, Store } from '@ngrx/store';
import { selectGuidanceData, selectGuidanceInfo, selectLoading } from '../../shared/store/selectors/guidance.selector';
import { MetaDto } from '../../core/dtos/pagination.dto';
import { createGuidance, deleteGuidance, loadGuidanceData, updateGuidance } from '../../shared/store/actions/guidance.action';
import { ActionTypeEnum } from '../../core/enums/action-type.enum';
import { Confirmable } from '../../core/decorators/confirmable.decorator';
import { ButtonComponent } from '../../shared/components/button/button.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { LoadingSpinnerComponent } from '../../shared/components/loading-spinner/loading-spinner.component';
import { PaginationComponent } from '../../shared/components/pagination/pagination.component';
import { ModalComponent } from '../../shared/components/modal/modal.component';
import { ModalBodyComponent } from '../../shared/components/modal/components/modal-body/modal-body.component';
import { ModalFooterComponent } from '../../shared/components/modal/components/modal-footer/modal-footer.component';
import { CapitalizeFirstLetterPipe } from '../../shared/pipes/capitalize-first-letter.pipe';
import { InputTextComponent } from '../../shared/components/input/input-text/input-text.component';
import { CommonModule } from '@angular/common';
import { InputUploadFileComponent } from '../../shared/components/input/input-upload-file/input-upload-file.component';
import { MessageUtil } from '../../core/utils/message.util';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-guidance',
  standalone: true,
  imports: [
    HeaderbarComponent,
    ButtonComponent,
    FontAwesomeModule,
    LoadingSpinnerComponent,
    PaginationComponent,
    ModalComponent,
    ModalBodyComponent,
    ModalFooterComponent,
    CapitalizeFirstLetterPipe,
    InputTextComponent,
    CommonModule,
    InputUploadFileComponent
  ],
  templateUrl: './guidance.component.html',
  styleUrl: './guidance.component.css'
})
export class GuidanceComponent implements OnInit, OnDestroy {

  faPlusCircle = faPlusCircle;
  faPencil = faPencil;
  faTrash = faTrash;
  faSadTear = faSadTear;
  faPaperclip = faPaperclip;
  faEye = faEye;
  faXmarkCircle = faXmarkCircle;

  private unsubscribe$: Subject<void> = new Subject<void>();
  readonly jsonParse = JSON.parse;
  readonly linkUrl = environment.BASE_API_URL + '/v1/guidance/get';

  guidanceData$: Observable<Array<GuidanceDto>>;
  guidanceInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;

  messageUtil: MessageUtil = new MessageUtil;
  formGuidance : FormGroup = <FormGroup>{};
  userInfo: UserSoeDto = <UserSoeDto>{};
  role: string = '';
  isGuidanceModalActive: boolean = false;
  actionType: keyof typeof ActionTypeEnum | undefined;
  guidanceToEdit: GuidanceDto | undefined;
  fileName: string = '';
  fileUrl: string = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly store: Store, 
    private readonly localStorageService: LocalStorageService,
  ) {
    this.guidanceData$ = this.store.select(selectGuidanceData);
    this.guidanceInfo$ = this.store.select(selectGuidanceInfo);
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
    this.getRoleFromLocalStorage();
    const params: PaginationParamsDto = {
      page: 1, 
      size: 10
    };
    this.fetchGuidanceData(params);
  }

  initForm(): void {
    this.formGuidance = this.fb.group({
      title: new FormControl<string>('', [Validators.required, Validators.maxLength(50)]),
      file: new FormControl<File | null>(null, [Validators.required]),
    });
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

  fetchGuidanceData(params: PaginationParamsDto): void {
    this.store.dispatch(loadGuidanceData({ params }));
  }

  showGuidanceModal(action: keyof typeof ActionTypeEnum, guidance?: GuidanceDto): void {
    this.fileName = '';
    this.fileUrl = '';
    this.formGuidance.reset();

    this.isGuidanceModalActive = true;
    this.actionType = action;

    if (this.actionType === 'EDIT' && guidance) {
      const metaFile: MetaFileDto = JSON.parse(guidance.metaFile);
      this.guidanceToEdit = guidance;
      this.fileName = metaFile.originalFilename;
      
      this.formGuidance.patchValue({
        title: this.guidanceToEdit.title,
        file: metaFile.path
      });
    }
  }

  closeGuidanceModal(): void {
    this.actionType = undefined;
    this.isGuidanceModalActive = false;
  }

  onFileChange(event: any): void {
    const fileInput = event.target;
    const file = fileInput.files?.[0];

    const allowedExtension = ['pdf'];
    const extension = file.name.split('.')[file.name.split('.')?.length - 1];
    const size = file.size;

    if (allowedExtension.includes(extension)) {
      if (size <= 1000000) {
        this.fileName = file.name;
        this.fileUrl = URL.createObjectURL(file);
        this.formGuidance.patchValue({
          file: file,
        });
      } else {
        this.messageUtil.swalMessage('File size maximum 1 MB', 'warning');
      }
    } else {
      this.messageUtil.swalMessage('Please, upload PDF and Word files', 'warning');
    }
  }

  onDeleteFile(): void {
    this.fileName = '';
    this.formGuidance.patchValue({
      file: null
    });
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to submit this data?',
    icon: 'question',
  })
  onSubmit(): void {
    const requestBody = new FormData();
    requestBody.append('title', this.formGuidance.value.title);
    requestBody.append('file', this.formGuidance.value.file);

    if (this.actionType === 'CREATE') {
      this.store.dispatch(createGuidance({ requestBody }));
    } else if (this.actionType === 'EDIT' && this.guidanceToEdit) {
      const guidanceId = this.guidanceToEdit.id;
      this.store.dispatch(updateGuidance({ id: guidanceId, requestBody }));
    }

    this.closeGuidanceModal();
  }

  @Confirmable({
    title: 'Confirmation',
    html: 'Are you sure you want to delete this data?',
    icon: 'question',
  })
  deleteGuidance(id: number): void {
    this.store.dispatch(deleteGuidance({ id }));
  }
}
