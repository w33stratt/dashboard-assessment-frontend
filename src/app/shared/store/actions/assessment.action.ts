import { createAction, props } from "@ngrx/store";
import { PaginationDto } from "../../../core/dtos/pagination.dto";
import { 
    CREATE_ASSESSMENT, 
    CREATE_ASSESSMENT_FAILURE, 
    CREATE_ASSESSMENT_SUCCESS, 
    DELETE_ASSESSMENT, 
    DELETE_ASSESSMENT_FAILURE, 
    DELETE_ASSESSMENT_SUCCESS, 
    GET_ASSESSMENT_BY_ASSESSOR_USERNAME, 
    GET_ASSESSMENT_BY_ASSESSOR_USERNAME_FAILURE, 
    GET_ASSESSMENT_BY_ASSESSOR_USERNAME_SUCCESS, 
    GET_ASSESSMENT_BY_DINAS, 
    GET_ASSESSMENT_BY_DINAS_FAILURE, 
    GET_ASSESSMENT_BY_DINAS_SUCCESS, 
    GET_ASSESSMENT_BY_ID, 
    GET_ASSESSMENT_BY_ID_FAILURE, 
    GET_ASSESSMENT_BY_ID_SUCCESS, 
    GET_ASSESSMENT_BY_PERSONAL_NUMBER, 
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC, 
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_FAILURE, 
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_SUCCESS, 
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_FAILURE, 
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_SUCCESS, 
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_ASSESSOR_USERNAME, 
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_ASSESSOR_USERNAME_FAILURE, 
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_ASSESSOR_USERNAME_SUCCESS, 
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC, 
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_FAILURE, 
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_SUCCESS, 
    LOAD_ASSESSMENT, LOAD_ASSESSMENT_DRAFT, LOAD_ASSESSMENT_DRAFT_FAILURE, LOAD_ASSESSMENT_FAILURE, 
    LOAD_ASSESSMENT_SUCCESS, 
    SET_LOADING, 
    UPDATE_ASSESSMENT,
    UPDATE_ASSESSMENT_FAILURE,
    UPDATE_ASSESSMENT_SUCCESS,
    UPDATE_DRAFT_ASSESSMENT,
    UPDATE_DRAFT_ASSESSMENT_FAILURE,
    UPDATE_DRAFT_ASSESSMENT_SUCCESS
} from "../action.types/assessment.action.type";
import { AssessmentDto } from "../../../core/dtos/assessment.dto";
import { AssessmentDetailDto } from "../../../core/dtos/assessment-detail.dto";
import { AssessmentRequestBodyDto } from "../../../core/dtos/assessment-request-body";
import { AssessmentUpdateBodyDto } from "../../../core/dtos/assessment-update-body.dto";

// SET LOADING
export const setLoading = createAction(
    SET_LOADING,
    props<{ loading: boolean }>()
);

export const loadAssesmentData = createAction(
    LOAD_ASSESSMENT,
    props<{ params: object }>()
);
export const loadAssesmentDataSuccess = createAction(
    LOAD_ASSESSMENT_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const loadAssesmentDataFailure = createAction(
    LOAD_ASSESSMENT_FAILURE,
    props<{ error: string }>()
);

// CREATE ASSESSMENT ACTION
export const createAssessment = createAction(
    CREATE_ASSESSMENT,
    props<{ requestBody: AssessmentRequestBodyDto }>()
);
export const createAssessmentSuccess = createAction(
    CREATE_ASSESSMENT_SUCCESS,
    props<{ assessment: AssessmentDto }>()
);
export const createAssessmentFailure = createAction(
    CREATE_ASSESSMENT_FAILURE,
    props<{ error: string }>()
);

// DELETE ASSESSMENT ACTION
export const deleteAssessment = createAction(
    DELETE_ASSESSMENT,
    props<{ id: number }>()
);
export const deleteAssessmentsuccess = createAction(
    DELETE_ASSESSMENT_SUCCESS,
    props<{ id: number }>()
);
export const deleteAssessmentFailure = createAction(
    DELETE_ASSESSMENT_FAILURE,
    props<{ error: string }>()
);

// UPDATE ASSESSMENT ACTION
export const updateAssessment = createAction(
    UPDATE_ASSESSMENT,
    props<{ id: number, requestBody: AssessmentUpdateBodyDto }>()
);
export const updateAssessmentSuccess = createAction(
    UPDATE_ASSESSMENT_SUCCESS,
    props<{ assessment: AssessmentDto }>()
);
export const updateAssessmentFailure = createAction(
    UPDATE_ASSESSMENT_FAILURE,
    props<{ error: string }>()
);

// UPDATE DRAFT ASSESSMENT ACTION
export const updateDraftAssessment = createAction(
    UPDATE_DRAFT_ASSESSMENT,
    props<{ id: number, requestBody: AssessmentUpdateBodyDto }>()
);
export const updateDraftAssessmentSuccess = createAction(
    UPDATE_DRAFT_ASSESSMENT_SUCCESS,
    props<{ assessment: AssessmentDto }>()
);
export const updateDraftAssessmentFailure = createAction(
    UPDATE_DRAFT_ASSESSMENT_FAILURE,
    props<{ error: string }>()
);

// GET ASSESSMENT BY ID
export const getAssessmentById = createAction(
    GET_ASSESSMENT_BY_ID,
    props<{ id: number }>()
);
export const getAssessmentByIdSuccess = createAction(
    GET_ASSESSMENT_BY_ID_SUCCESS,
    props<{ assessment: AssessmentDetailDto }>()
);
export const getAssessmentByIdFailure = createAction(
    GET_ASSESSMENT_BY_ID_FAILURE,
    props<{ error: string }>()
);

// GET ASSESSMENT BY DINAS
export const getAssessmentByDinas = createAction(
    GET_ASSESSMENT_BY_DINAS,
    props<{ params: object, dinas: string }>()
);
export const getAssessmentByDinasSuccess = createAction(
    GET_ASSESSMENT_BY_DINAS_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const getAssessmentByDinasFailure = createAction(
    GET_ASSESSMENT_BY_DINAS_FAILURE,
    props<{ error: string }>()
);

// GET ASSESSMENT BY PERSONAL NUMBER
export const getAssessmentByPersonalNumber = createAction(
    GET_ASSESSMENT_BY_PERSONAL_NUMBER,
    props<{ params: object, personalNumber: string }>()
);
export const getAssessmentByPersonalNumberSuccess = createAction(
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const getAssessmentByPersonalNumberFailure = createAction(
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_FAILURE,
    props<{ error: string }>()
);

// GET ASSESSMENT BY USERNAME
export const getAssessmentByAssessorUsername = createAction(
    GET_ASSESSMENT_BY_ASSESSOR_USERNAME,
    props<{ params: object, username: string }>()
);
export const getAssessmentByAssessorUsernameSuccess = createAction(
    GET_ASSESSMENT_BY_ASSESSOR_USERNAME_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const getAssessmentByAssessorUsernameFailure = createAction(
    GET_ASSESSMENT_BY_ASSESSOR_USERNAME_FAILURE,
    props<{ error: string }>()
);

// GET ASSESSMENT BY PERSONAL NUMBER
export const getAssessmentByPersonalNumberAssessorQc = createAction(
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC,
    props<{ params: object, personalNumber: string }>()
);
export const getAssessmentByPersonalNumberAssessorQcSuccess = createAction(
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const getAssessmentByPersonalNumberAssessorQcFailure = createAction(
    GET_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_FAILURE,
    props<{ error: string }>()
);

// LOAD ASSESSMENT DRAFT ACTION
export const loadAssesmentDraft = createAction(
    LOAD_ASSESSMENT_DRAFT,
    props<{ params: object }>()
);
export const loadAssesmentDraftSuccess = createAction(
    LOAD_ASSESSMENT_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const loadAssesmentDraftFailure = createAction(
    LOAD_ASSESSMENT_DRAFT_FAILURE,
    props<{ error: string }>()
);

// GET DRAFT ASSESSMENT BY PERSONAL NUMBER
export const getDraftCorrectionAssessmentByAssessorUsername = createAction(
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_ASSESSOR_USERNAME,
    props<{ params: object, username: string }>()
);
export const getDraftCorrectionAssessmentByAssessorUsernameSuccess = createAction(
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_ASSESSOR_USERNAME_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const getDraftCorrectionAssessmentByAssessorUsernameFailure = createAction(
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_ASSESSOR_USERNAME_FAILURE,
    props<{ error: string }>()
);

// GET DRAFT ASSESSMENT BY PERSONAL NUMBER
export const getDraftCorrectionAssessmentByPersonalNumberAssessorQc = createAction(
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC,
    props<{ params: object, personalNumber: string }>()
);
export const getDraftCorrectionAssessmentByPersonalNumberAssessorQcSuccess = createAction(
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_SUCCESS,
    props<{ assessmentData: PaginationDto<AssessmentDto> }>()
);
export const getDraftCorrectionAssessmentByPersonalNumberAssessorQcFailure = createAction(
    GET_DRAFT_CORRECTION_ASSESSMENT_BY_PERSONAL_NUMBER_ASSESSOR_QC_FAILURE,
    props<{ error: string }>()
);