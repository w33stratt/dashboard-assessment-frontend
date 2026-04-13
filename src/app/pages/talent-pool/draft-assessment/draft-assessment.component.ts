import { Component, OnDestroy, OnInit } from '@angular/core';
import { HeaderbarComponent } from '../../../shared/components/headerbar/headerbar.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ButtonComponent } from '../../../shared/components/button/button.component';
import { CapitalizeFirstLetterPipe } from '../../../shared/pipes/capitalize-first-letter.pipe';
import {
  faChevronDown,
  faChevronUp,
  faPencil,
  faSadTear,
} from '@fortawesome/free-solid-svg-icons';
import { Router } from '@angular/router';
import { loadAssesmentDraft } from '../../../shared/store/actions/assessment.action';
import { PaginationParamsDto } from '../../../core/dtos/pagination-params.dto';
import { AssessmentDto } from '../../../core/dtos/assessment.dto';
import { Observable, Subject } from 'rxjs';
import { select, Store } from '@ngrx/store';
import { selectAssessmentData, selectAssessmentInfo, selectLoading } from '../../../shared/store/selectors/assessment.selector';
import { LoadingSpinnerComponent } from "../../../shared/components/loading-spinner/loading-spinner.component";
import { CommonModule } from '@angular/common';
import { AspectDto } from '../../master-data/aspect/dtos/aspect.dto';
import { selectAspectData } from '../../../shared/store/selectors/aspect.selector';
import { loadAspectData } from '../../../shared/store/actions/aspect.action';
import { MetaDto } from '../../../core/dtos/pagination.dto';
import { PaginationComponent } from '../../../shared/components/pagination/pagination.component';

@Component({
  selector: 'app-draft-assessment',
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
  templateUrl: './draft-assessment.component.html',
  styleUrl: './draft-assessment.component.css',
})
export class DraftAssessmentComponent implements OnInit, OnDestroy {
  faPencil = faPencil;
  faChevronUp = faChevronUp;
  faChevronDown = faChevronDown;
  faSadTear = faSadTear;

  private unsubscribe$: Subject<void> = new Subject<void>();

  expandRowIndex: number | null = null;

  assessmentData$: Observable<AssessmentDto[]>;
  aspect$: Observable<AspectDto[]>;
  assessmentInfo$: Observable<MetaDto>;
  loading$: Observable<boolean>;

  constructor(
    private readonly router: Router, 
    private readonly store: Store
  ) {
    this.assessmentData$ = store.select(selectAssessmentData);
    this.assessmentInfo$ = this.store.select(selectAssessmentInfo);
    this.loading$ = store.pipe(select(selectLoading));
    
    this.aspect$ = store.select(selectAspectData);
  }

  ngOnInit(): void {
    this.initData();
  }

  ngOnDestroy(): void {
    this.unsubscribe$.next();
    this.unsubscribe$.complete();
  }

  initData(): void {
    const params = {
      page: 1,
      size: 10
    };

    this.fetchAssessmentDraft(params);
    this.fetchAllAspect({ page: 1, size: 100 });
  }

  fetchAssessmentDraft(params: PaginationParamsDto): void {
    this.store.dispatch(loadAssesmentDraft({ params }));
  }

  fetchAllAspect(params: PaginationParamsDto): void {
    this.store.dispatch(loadAspectData({ params }));
  }

  toggleCollapse(row: number | null, id: number): void {
    if (this.expandRowIndex === row) {
      this.expandRowIndex = null;
    } else {
      this.expandRowIndex = row;
    }
  }

  editDraftAssessment(id: number): void {
    this.router.navigate(['draft-assessment/edit', id]);
  }
}
