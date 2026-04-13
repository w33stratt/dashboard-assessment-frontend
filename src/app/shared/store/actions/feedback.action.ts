import { createAction, props } from "@ngrx/store";
import { CREATE_FEEDBACK, CREATE_FEEDBACK_FAILURE, CREATE_FEEDBACK_SUCCESS, LOAD_FEEDBACK, LOAD_FEEDBACK_FAILURE, LOAD_FEEDBACK_SUCCESS, SET_LOADING } from "../action.types/feedback.action.type";
import { FeedbackDto } from "../../../pages/feedback/dtos/feedback.dto";
import { FeedbackRequestBodyDto } from "../../../pages/feedback/dtos/feedback-request-body.dto";
import { FeedbackResultDto } from "../../../pages/feedback/dtos/feedback-result.dto";
import { PaginationParamsDto } from "../../../core/dtos/pagination-params.dto";

// SET LOADING
export const setLoading = createAction(
    SET_LOADING,
    props<{ loading: boolean }>()
);
  
// LOAD FEEDBACK ACTION
export const loadFeedbackData = createAction(
    LOAD_FEEDBACK,
    props<{ params: PaginationParamsDto }>()
);
export const loadFeedbackDataSuccess = createAction(
    LOAD_FEEDBACK_SUCCESS,
    props<{ feedbackData: FeedbackResultDto<FeedbackDto> }>()
);
export const loadFeedbackDataFailure = createAction(
    LOAD_FEEDBACK_FAILURE,
    props<{ error: string }>()
);

// CREATE FEEDBACK ACTION
export const createFeedback = createAction(
    CREATE_FEEDBACK,
    props<{ requestBody: FeedbackRequestBodyDto }>()
);
export const createFeedbackSuccess = createAction(
    CREATE_FEEDBACK_SUCCESS,
    props<{ feedback: FeedbackDto }>()
);
export const createFeedbackFailure = createAction(
    CREATE_FEEDBACK_FAILURE,
    props<{ error: string }>()
);