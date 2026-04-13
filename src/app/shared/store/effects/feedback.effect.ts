import { Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { MessageUtil } from "../../../core/utils/message.util";
import { Store } from "@ngrx/store";
import { catchError, map, mergeMap, of } from "rxjs";
import * as FeedbackActions from '../actions/feedback.action';
import { FeedbackService } from "../../../pages/feedback/services/feedback.service";
import { FeedbackDto } from "../../../pages/feedback/dtos/feedback.dto";
import { PaginationDto } from "../../../core/dtos/pagination.dto";
import { FeedbackResultDto } from "../../../pages/feedback/dtos/feedback-result.dto";

@Injectable()
export class FeedbackEffects {
    constructor(
        private actions$: Actions,
        private readonly feedbackService: FeedbackService,
        public messageUtil: MessageUtil,
        private readonly store: Store
    ) {}

    loadFeedbackData$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FeedbackActions.loadFeedbackData),
            mergeMap((action) =>
                this.feedbackService.getFeedbackData(action.params).pipe(
                    map((feedbackData: FeedbackResultDto<FeedbackDto>) =>
                        FeedbackActions.loadFeedbackDataSuccess({ feedbackData })
                    ),
                    catchError((error) => {
                        if (error.status !== 404) {
                            this.messageUtil.swalMessage('Failed to load feedback data', 'error');
                        }
                        return of(FeedbackActions.loadFeedbackDataFailure({ error }));
                    })
                )
            )
        )
    );

    createFeedback$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FeedbackActions.createFeedback),
            mergeMap((action) =>
                this.feedbackService.createFeedback(action.requestBody).pipe(
                    map((response: FeedbackDto) => {
                        this.messageUtil.swalMessage('Create feedback successfully', 'success');
                        this.store.dispatch(
                            FeedbackActions.loadFeedbackData({
                                params: {
                                    page: 1,
                                    size: 10,
                                },
                            })
                        );
                        return FeedbackActions.createFeedbackSuccess({ feedback: response });
                    }),
                    catchError((error) => {
                        this.messageUtil.swalMessage('Failed to create feedback!', 'error');
                        return of(FeedbackActions.createFeedbackFailure({ error }));
                    })
                )
            )
        )
    );
}