import { createReducer, on } from '@ngrx/store';
import * as AssessmentActions from '../actions/assessment.action';
import { AssessmentDto } from '../../../core/dtos/assessment.dto';
import { AssessmentDetailDto } from '../../../core/dtos/assessment-detail.dto';

export interface AssessmentState {
  data: Array<AssessmentDto>;
  pagination: {
    currentPage: number;
    perPage: number;
    totalItems: number;
    totalPage: number;
  };
  assessment: AssessmentDetailDto | null;
  error: string | null;
  loading: boolean;
}

export const initialState: AssessmentState = {
  data: [],
  pagination: {
    currentPage: 0,
    perPage: 0,
    totalItems: 0,
    totalPage: 0,
  },
  assessment: null,
  error: null,
  loading: false,
};

export const assessmentReducer = createReducer(
  initialState,

  // Set loading
  on(AssessmentActions.setLoading, (state, { loading }) => ({
    ...state,
    loading,
  })),

  // LOAD ASSESSMENT
  on(AssessmentActions.loadAssesmentData, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    AssessmentActions.loadAssesmentDataSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(AssessmentActions.loadAssesmentDataFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // CREATE ASSESSMENT
  on(AssessmentActions.createAssessment, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AssessmentActions.createAssessmentSuccess, (state, { assessment }) => ({
    ...state,
    data: [assessment, ...state.data],
    pagination: {
      ...state.pagination,
      totalItems: state.pagination.totalItems + 1,
      totalPage: Math.ceil(
        (state.pagination.totalItems + 1) / state.pagination.perPage
      ),
    },
    loading: false,
    error: null,
  })),
  on(AssessmentActions.createAssessmentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // DELETE ASSESSMENT
  on(AssessmentActions.deleteAssessment, (state) => ({
    ...state,
    loading: false,
    error: null,
  })),
  on(AssessmentActions.deleteAssessmentsuccess, (state, { id }) => ({
    ...state,
    data: state.data.filter((item: AssessmentDto) => item.id !== id),
    pagination: {
      ...state.pagination,
      totalItems: state.pagination.totalItems - 1,
      totalPage: Math.ceil(
        (state.pagination.totalItems - 1) / state.pagination.perPage
      ),
    },
    loading: false,
    error: null,
  })),
  on(AssessmentActions.deleteAssessmentFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // UPDATE ASSESSMENT
  on(AssessmentActions.updateAssessment, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AssessmentActions.updateAssessmentSuccess, (state, { assessment }) => ({
    ...state,
    data: state.data.map((item) =>
      item.id === assessment.id ? assessment : item
    ),
    loading: false,
    error: null,
  })),
  on(AssessmentActions.updateAssessmentFailure, (state, { error }) => ({
    ...state,
    error,
  })),

  // GET ASSESSMENT BY ID
  on(AssessmentActions.getAssessmentById, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(AssessmentActions.getAssessmentByIdSuccess, (state, { assessment }) => ({
    ...state,
    assessment,
    loading: false,
    error: null,
  })),
  on(AssessmentActions.getAssessmentByIdFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // GET ASSESSMENT BY DINAS
  on(AssessmentActions.getAssessmentByDinas, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    AssessmentActions.getAssessmentByDinasSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(AssessmentActions.getAssessmentByDinasFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  })),

  // GET ASSESSMENT BY PERSONAL NUMBER
  on(AssessmentActions.getAssessmentByPersonalNumber, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    AssessmentActions.getAssessmentByPersonalNumberSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(
    AssessmentActions.getAssessmentByPersonalNumberFailure,
    (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })
  ),

  // GET ASSESSMENT BY ASSESSOR USERNAME
  on(AssessmentActions.getAssessmentByAssessorUsername, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    AssessmentActions.getAssessmentByAssessorUsernameSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(
    AssessmentActions.getAssessmentByAssessorUsernameFailure,
    (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })
  ),

  // GET ASSESSMENT BY PERSONAL NUMBER ASSESSOR QC
  on(AssessmentActions.getAssessmentByPersonalNumberAssessorQc, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(
    AssessmentActions.getAssessmentByPersonalNumberAssessorQcSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(
    AssessmentActions.getAssessmentByPersonalNumberAssessorQcFailure,
    (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })
  ),

  // GET DRAFT CORRECTION ASSESSMENT BY ASSESSOR USERNAME
  on(
    AssessmentActions.getDraftCorrectionAssessmentByAssessorUsername,
    (state) => ({
      ...state,
      loading: true,
      error: null,
    })
  ),
  on(
    AssessmentActions.getDraftCorrectionAssessmentByAssessorUsernameSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(
    AssessmentActions.getDraftCorrectionAssessmentByAssessorUsernameFailure,
    (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })
  ),

  // GET DRAFT CORRECTION ASSESSMENT BY PERSONAL NUMBER ASSESSOR QC
  on(
    AssessmentActions.getDraftCorrectionAssessmentByPersonalNumberAssessorQc,
    (state) => ({
      ...state,
      loading: true,
      error: null,
    })
  ),
  on(
    AssessmentActions.getDraftCorrectionAssessmentByPersonalNumberAssessorQcSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),
  on(
    AssessmentActions.getDraftCorrectionAssessmentByPersonalNumberAssessorQcFailure,
    (state, { error }) => ({
      ...state,
      data: [],
      loading: false,
      error,
    })
  ),

  // GET ASSESSMENT DRAFT
  on(AssessmentActions.loadAssesmentDraft, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  on(
    AssessmentActions.loadAssesmentDraftSuccess,
    (state, { assessmentData }) => ({
      ...state,
      data: assessmentData.data,
      pagination: {
        ...state.pagination,
        currentPage: assessmentData.pagination.currentPage,
        perPage: assessmentData.pagination.perPage,
        totalItems: assessmentData.pagination.totalItems,
        totalPage: assessmentData.pagination.totalPage,
      },
      loading: false,
      error: null,
    })
  ),

  on(AssessmentActions.loadAssesmentDraftFailure, (state, { error }) => ({
    ...state,
    data: [],
    loading: false,
    error,
  }))
);
