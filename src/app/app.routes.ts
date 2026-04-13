import { Routes } from '@angular/router';
import { TalentReportComponent } from './pages/talent-pool/talent-report/talent-report.component';
import { LaunchAssessmentComponent } from './pages/talent-pool/launch-assessment/launch-assessment.component';
import { DraftAssessmentComponent } from './pages/talent-pool/draft-assessment/draft-assessment.component';
import { NeedCorrectionComponent } from './pages/talent-pool/need-correction/need-correction.component';
import { DraftCorrectionComponent } from './pages/talent-pool/draft-correction/draft-correction.component';
import { GuidanceComponent } from './pages/guidance/guidance.component';
import { FeedbackComponent } from './pages/feedback/feedback.component';
import { ClusterCompetencyComponent } from './pages/master-data/cluster-competency/cluster-competency.component';
import { CompetencyComponent } from './pages/master-data/competency/competency.component';
import { JabatanComponent } from './pages/master-data/jabatan/jabatan.component';
import { AspectComponent } from './pages/master-data/aspect/aspect.component';
import { RecommendationComponent } from './pages/master-data/recommendation/recommendation.component';
import { MinMaxScoreComponent } from './pages/master-data/min-max-score/min-max-score.component';
import { AddJabatanComponent } from './pages/master-data/jabatan/sub-pages/add-jabatan/add-jabatan.component';
import { EditJabatanComponent } from './pages/master-data/jabatan/sub-pages/edit-jabatan/edit-jabatan.component';
import { DetailTalentReportComponent } from './pages/talent-pool/talent-report/sub-pages/detail-talent-report/detail-talent-report.component';
import { DetailNeedCorrectionComponent } from './pages/talent-pool/need-correction/sub-pages/detail-need-correction/detail-need-correction.component';
import { AuthGuard } from './core/guards/auth.guard';
import { EditDraftAssessmentComponent } from './pages/talent-pool/draft-assessment/sub-pages/edit-draft-assessment/edit-draft-assessment.component';
import { TalentPoolComponent } from './pages/talent-pool/talent-pool/talent-pool.component';
import { LoadingSplashComponent } from './shared/components/loading-splash/loading-splash.component';
import { MangaCategoryComponent } from './pages/master-data/manga-category/manga-category.component';

export const routes: Routes = [
  // * Splash *
  {
    path: '',
    title: 'Welcome',
    component: LoadingSplashComponent,
    canActivate: [AuthGuard],
  },
  // * Talent Pool *
  // Talent Report
  {
    path: 'talent-report',
    title: 'Talent Report',
    component: TalentReportComponent,
    data: {
      breadcrumb: {
        label: 'Talent Report',
        parents: [
          {
            label: 'Talent Pool',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'talent-report/detail/:id',
    title: 'Detail Talent Report',
    component: DetailTalentReportComponent,
    data: {
      breadcrumb: {
        label: 'Detail',
        parents: [
          {
            label: 'Talent Pool',
          },
          {
            label: 'Talent Report',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Launch Assessment
  {
    path: 'launch-assessment',
    title: 'Launch Assessment',
    component: LaunchAssessmentComponent,
    data: {
      breadcrumb: {
        label: 'Launch Assessment',
        parents: [
          {
            label: 'Talent Pool',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Draft Assessment
  {
    path: 'draft-assessment',
    title: 'Draft Assessment',
    component: DraftAssessmentComponent,
    data: {
      breadcrumb: {
        label: 'Draft Assessment',
        parents: [
          {
            label: 'Talent Pool',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'draft-assessment/edit/:id',
    title: 'Draft Assessement Edit',
    component: EditDraftAssessmentComponent,
    data: {
      breadcrumb: {
        label: 'Edit',
        parents: [
          {
            label: 'Talent Pool',
          },
          {
            label: 'Draft Assessment',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Draft Correction
  {
    path: 'draft-correction',
    title: 'Draft Correction',
    component: DraftCorrectionComponent,
    data: {
      breadcrumb: {
        label: 'Draft Correction',
        parents: [
          {
            label: 'Talent Pool',
          },
        ],
      },
      roles: ['assessor', 'assessor_qc'],
    },
    canActivate: [AuthGuard],
  },
  // Need Correction
  {
    path: 'need-correction',
    title: 'Need Correction',
    component: NeedCorrectionComponent,
    data: {
      breadcrumb: {
        label: 'Need Correction',
        parents: [
          {
            label: 'Talent Pool',
          },
        ],
      },
      roles: ['admin', 'assessor', 'assessor_qc'],
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'need-correction/detail/:id',
    title: 'Correction',
    component: DetailNeedCorrectionComponent,
    data: {
      breadcrumb: {
        label: 'Correction',
        parents: [
          {
            label: 'Talent Pool',
          },
          {
            label: 'Need Correction',
          },
        ],
      },
      roles: ['admin', 'assessor', 'assessor_qc'],
    },
    canActivate: [AuthGuard],
  },

  // * Talent Pool *
  {
    path: 'talent-pool',
    title: 'Talent Pool',
    component: TalentPoolComponent,
    data: {
      breadcrumb: {
        label: 'Talent Pool',
      },
      roles: ['manager', 'sm', 'vp', 'hcbp', 'pdca', 'user', 'direksi'],
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'talent-pool/detail/:id',
    title: 'Detail Talent Pool',
    component: DetailTalentReportComponent,
    data: {
      breadcrumb: {
        label: 'Detail',
        parents: [
          {
            label: 'Talent Pool',
          },
        ],
      },
      roles: ['admin', 'manager', 'sm', 'vp', 'hcbp', 'pdca', 'direksi'],
    },
    canActivate: [AuthGuard],
  },

  // * Guidance Application *
  {
    path: 'guidance',
    title: 'Guidance Application',
    component: GuidanceComponent,
    data: {
      breadcrumb: {
        label: 'Guidance Application',
      },
    },
    canActivate: [AuthGuard],
  },

  // * Feedback Application *
  {
    path: 'feedback',
    title: 'Feedback Application',
    component: FeedbackComponent,
    data: {
      breadcrumb: {
        label: 'Feedback Application',
      },
    },
    canActivate: [AuthGuard],
  },

  // * Master Data *
  // Aspect
  {
    path: 'aspect',
    title: 'Aspect',
    component: AspectComponent,
    data: {
      breadcrumb: {
        label: 'Aspect',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Cluster Competency
  {
    path: 'cluster-competency',
    title: 'Cluster Competency',
    component: ClusterCompetencyComponent,
    data: {
      breadcrumb: {
        label: 'Cluster Competency',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Competency
  {
    path: 'competency',
    title: 'Competency',
    component: CompetencyComponent,
    data: {
      breadcrumb: {
        label: 'Competency',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Recommendation
  {
    path: 'recommendation',
    title: 'Recommendation',
    component: RecommendationComponent,
    data: {
      breadcrumb: {
        label: 'Recommendation',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Min Max Score
  {
    path: 'min-max-score',
    title: 'Min - Max Score',
    component: MinMaxScoreComponent,
    data: {
      breadcrumb: {
        label: 'Min - Max Score',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  // Jabatan
  {
    path: 'jabatan',
    title: 'Jabatan',
    component: JabatanComponent,
    data: {
      breadcrumb: {
        label: 'Jabatan',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'jabatan/add-new',
    title: 'Add New Jabatan',
    component: AddJabatanComponent,
    data: {
      breadcrumb: {
        label: 'Add New',
        parents: [
          {
            label: 'Master Data',
          },
          {
            label: 'Jabatan',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
  {
    path: 'jabatan/edit/:id',
    title: 'Add New Jabatan',
    component: EditJabatanComponent,
    data: {
      breadcrumb: {
        label: 'Edit',
        parents: [
          {
            label: 'Master Data',
          },
          {
            label: 'Jabatan',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },

  // Manga Category
  {
    path: 'manga-category',
    title: 'Manga Category',
    component: MangaCategoryComponent,
    data: {
      breadcrumb: {
        label: 'Manga Category',
        parents: [
          {
            label: 'Master Data',
          },
        ],
      },
      roles: ['admin'],
    },
    canActivate: [AuthGuard],
  },
];
