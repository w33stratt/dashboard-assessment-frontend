import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { MessageUtil } from "../../../core/utils/message.util";
import { AssessmentService } from "../../../core/services/assessment.service";
import * as AssessmentActions from '../actions/assessment.action';
import { catchError, map, mergeMap, of, switchMap } from "rxjs";
import { PaginationDto } from "../../../core/dtos/pagination.dto";
import { AssessmentDto } from "../../../core/dtos/assessment.dto";
import { ResponseMaster } from "../../../core/services/http.service";
import { Router } from "@angular/router";

@Injectable()
export class AssessmentEffects {
  constructor(
    private actions$: Actions,
    private readonly assessmentService: AssessmentService,
    public messageUtil: MessageUtil,
    private readonly router: Router,
  ) { }

  loadAssessmentsDraft$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.loadAssesmentDraft),
      mergeMap(action =>
        this.assessmentService.getDraftLaunchAssessment(action.params).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.loadAssesmentDraftSuccess({ assessmentData })
          ),
          catchError(error => {
            this.messageUtil.swalMessage('Failed to load assessment draft data', 'error')
            return of(AssessmentActions.loadAssesmentDraftFailure({ error }))
          })
        )
      )
    )
  )

  loadAssessmentData$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.loadAssesmentData),
      mergeMap((action) =>
        this.assessmentService.getAllAssessment(action.params).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.loadAssesmentDataSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to load assessment data',
              'error'
            );
            return of(AssessmentActions.loadAssesmentDataFailure({ error }));
          })
        )
      )
    )
  );

  createAssessment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.createAssessment),
      mergeMap((action) =>
        this.assessmentService.createAssessment(action.requestBody).pipe(
          map((response: ResponseMaster<'data', AssessmentDto>) => {
            this.messageUtil.swalMessage('Create assessment successfully', 'success');
            this.router.navigate(['talent-report']);

            return AssessmentActions.createAssessmentSuccess({ assessment: response.data });
          }
          ),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to create assessment!', 'error');
            return of(AssessmentActions.createAssessmentFailure({ error }));
          })
        )
      )
    )
  );

  deleteAssessment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.deleteAssessment),
      mergeMap((action) =>
        this.assessmentService.deleteAssessment(action.id).pipe(
          map(() => {
            this.messageUtil.swalMessage('Delete assessment successfully', 'success');
            this.router.navigate(['draft-assessment']);

            return AssessmentActions.deleteAssessmentsuccess({ id: action.id });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to delete assessment!', 'error');
            return of(AssessmentActions.deleteAssessmentFailure({ error }));
          })
        )
      )
    )
  );

  updateAssessment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.updateAssessment),
      mergeMap((action) =>
        this.assessmentService.upadateAssessment(action.id, action.requestBody).pipe(
          map((response) => {
            this.messageUtil.swalMessage('Assessment successfully updated', 'success');
            this.router.navigate(['talent-report']);
            
            return AssessmentActions.updateAssessmentSuccess({ assessment: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to update assessment!', 'error');
            return of(AssessmentActions.updateAssessmentFailure({ error }));
          })
        )
      )
    )
  );

  updateDraftAssessment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.updateDraftAssessment),
      mergeMap((action) =>
        this.assessmentService.upadateAssessment(action.id, action.requestBody).pipe(
          map((response) => {
            this.messageUtil.swalMessage('Draft assessment successfully updated', 'success');
            this.router.navigate(['draft-assessment']);
            
            return AssessmentActions.updateDraftAssessmentSuccess({ assessment: response.data });
          }),
          catchError((error) => {
            this.messageUtil.swalMessage('Failed to update assessment!', 'error');
            return of(AssessmentActions.updateDraftAssessmentFailure({ error }));
          })
        )
      )
    )
  );

  getAssessmentById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getAssessmentById),
      switchMap(({ id }) =>
        this.assessmentService.getAssessmentById(id).pipe(
          map((result) =>
            AssessmentActions.getAssessmentByIdSuccess({ assessment: result.data })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get assessment by id!',
              'error'
            );
            return of(AssessmentActions.getAssessmentByIdFailure({ error }));
          })
        )
      )
    )
  );

  getAssessmentByDinas$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getAssessmentByDinas),
      switchMap(({ params, dinas }) =>
        this.assessmentService.getAssessmentByDinas(params, dinas).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.getAssessmentByDinasSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get assessment by dinas!',
              'error'
            );
            return of(AssessmentActions.getAssessmentByPersonalNumberFailure({ error }));
          })
        )
      )
    )
  );

  getAssessmentByPersonalNumber$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getAssessmentByPersonalNumber),
      switchMap(({ params, personalNumber }) =>
        this.assessmentService.getAssessmentByPersonalNumber(params, personalNumber).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.getAssessmentByPersonalNumberSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get assessment by personal number!',
              'error'
            );
            return of(AssessmentActions.getAssessmentByPersonalNumberFailure({ error }));
          })
        )
      )
    )
  );

  getAssessmentByAssessorUsername$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getAssessmentByAssessorUsername),
      switchMap(({ params, username }) =>
        this.assessmentService.getAssessmentByUsernameAssessor(params, username).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.getAssessmentByAssessorUsernameSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get assessment by assessor username!',
              'error'
            );
            return of(AssessmentActions.getAssessmentByAssessorUsernameFailure({ error }));
          })
        )
      )
    )
  );

  getAssessmentByPersonalNumberAssessorQc$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getAssessmentByPersonalNumberAssessorQc),
      switchMap(({ params, personalNumber }) =>
        this.assessmentService.getAssessmentByPersonalNumberAssessorQC(params, personalNumber).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.getAssessmentByPersonalNumberAssessorQcSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get assessment by personal number!',
              'error'
            );
            return of(AssessmentActions.getAssessmentByPersonalNumberAssessorQcFailure({ error }));
          })
        )
      )
    )
  );

  getDraftAssessmentByAssessorUsername$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getDraftCorrectionAssessmentByAssessorUsername),
      switchMap(({ params, username }) =>
        this.assessmentService.getDraftCorrectionByUsernameAssessor(params, username).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.getDraftCorrectionAssessmentByAssessorUsernameSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get draft correction assessment by assessor username!',
              'error'
            );
            return of(AssessmentActions.getDraftCorrectionAssessmentByAssessorUsernameFailure({ error }));
          })
        )
      )
    )
  );

  getDraftAssessmentByPersonalNumberAssessorQc$ = createEffect(() =>
    this.actions$.pipe(
      ofType(AssessmentActions.getDraftCorrectionAssessmentByPersonalNumberAssessorQc),
      switchMap(({ params, personalNumber }) =>
        this.assessmentService.getDraftCorrectionByPersonalNumberAssessorQC(params, personalNumber).pipe(
          map((assessmentData: PaginationDto<AssessmentDto>) =>
            AssessmentActions.getDraftCorrectionAssessmentByPersonalNumberAssessorQcSuccess({ assessmentData })
          ),
          catchError((error) => {
            this.messageUtil.swalMessage(
              'Failed to get draft correction assessment by personal number assessor qc!',
              'error'
            );
            return of(AssessmentActions.getDraftCorrectionAssessmentByPersonalNumberAssessorQcFailure({ error }));
          })
        )
      )
    )
  );
}