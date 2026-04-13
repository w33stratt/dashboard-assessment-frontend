import { RecomendationEffects } from './effects/recomendation.effect';
import { AspectEffects } from './effects/aspect.effect';
import { aspectReducer } from './reducers/aspect.reducer';
import { recommendationReducer } from './reducers/recomendation.reducer';
import { ClusterEffects } from './effects/cluster.effect';
import { clusterReducer } from './reducers/cluster.reducer';
import { CompetencyEffects } from './effects/competency.effect';
import { competencyReducer } from './reducers/competency.reducer';
import { ScoreEffects } from './effects/score.effect';
import { scoreReducer } from './reducers/score.reducer';
import { jabatanReducer } from './reducers/jabatan.reducer';
import { JabatanEffects } from './effects/jabatan.effect';
import { assessmentReducer } from './reducers/assessment.reducer';
import { AssessmentEffects } from './effects/assessment.effect';
import { feedbackReducer } from './reducers/feedback.reducer';
import { FeedbackEffects } from './effects/feedback.effect';
import { guidanceReducer } from './reducers/guidance.reducer';
import { GuidanceEffects } from './effects/guidance.effect';
import { mangaCategoryReducer } from './reducers/manga-category.reducer';
import { MangaCategoryEffects } from './effects/manga-category.effect';

export const AppState = {
  aspect: aspectReducer,
  recommendations: recommendationReducer,
  cluster: clusterReducer,
  competency: competencyReducer,
  score: scoreReducer,
  jabatan: jabatanReducer,
  assessment: assessmentReducer,
  feedback: feedbackReducer,
  guidance: guidanceReducer,
  mangaCategory: mangaCategoryReducer,
};

export const AppEffect = [
  AspectEffects,
  RecomendationEffects,
  ClusterEffects,
  CompetencyEffects,
  ScoreEffects,
  JabatanEffects,
  AssessmentEffects,
  FeedbackEffects,
  GuidanceEffects,
  MangaCategoryEffects,
];
