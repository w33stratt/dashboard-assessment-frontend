import { ApplicationConfig, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import {
  provideHttpClient,
  withFetch,
  withInterceptors,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { AppEffect, AppState } from './shared/store/app.state';
import { IClusterCompetencyProvider } from './pages/master-data/cluster-competency/cluster-competency.interface';
import { ClusterCompetencyService } from './pages/master-data/cluster-competency/services/cluster-competency.service';
import { ICompetencyProvider } from './pages/master-data/competency/competency.interface';
import { CompetencyService } from './pages/master-data/competency/services/competency.service';
import { IRecommendationProvider } from './pages/master-data/recommendation/recommendation.interface';
import { RecommendationService } from './pages/master-data/recommendation/services/recommendation.service';
import { IScoreProvider } from './pages/master-data/min-max-score/min-max-score.interface';
import { MinMaxScoreService } from './pages/master-data/min-max-score/services/min-max-score.service';
import { IJabatanProvider } from './pages/master-data/jabatan/jabatan.interface';
import { JabatanService } from './pages/master-data/jabatan/services/jabatan.service';
import { AspectService } from './core/adapters/aspect.service';
import { IAspectProvider } from './domain/ports/aspect.interface';
import { HttpSoeApiHeader } from './providers/http/http-soe-api-header.interceptor';
import { DatePipe } from '@angular/common';
import { provideKeycloak } from './providers/keycloak/keycloak-provider';
import { RecommendationPipe } from './shared/pipes/recommendation.pipe';
import { HttpFeedbackApiHeader } from './providers/http/http-feedback-api-header.interceptor';
import { IMangaCategoryProvider } from './domain/ports/manga-category.interface';
import { MangaCategoryService } from './core/adapters/manga-category.service';
import { MangaCategoryComponent } from './pages/master-data/manga-category/manga-category.component';

const clusterCompetencyProvider = {
  provide: IClusterCompetencyProvider,
  useClass: ClusterCompetencyService,
};

const aspectProvider = {
  provide: IAspectProvider,
  useClass: AspectService,
};

const CompetencyProvider = {
  provide: ICompetencyProvider,
  useClass: CompetencyService,
};

const RecommendationProvider = {
  provide: IRecommendationProvider,
  useClass: RecommendationService,
};

const MinMaxScoreProvider = {
  provide: IScoreProvider,
  useClass: MinMaxScoreService,
};

const JabatanProvider = {
  provide: IJabatanProvider,
  useClass: JabatanService,
};

const MangaCategoryProvider = {
  provide: IMangaCategoryProvider,
  useClass: MangaCategoryService,
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(
      withFetch(),
      withInterceptors([HttpSoeApiHeader, HttpFeedbackApiHeader]),
      withInterceptorsFromDi()
    ),
    provideStore(AppState),
    provideEffects(AppEffect),
    provideStoreDevtools({
      maxAge: 25,
      logOnly: !isDevMode(),
    }),
    provideAnimationsAsync(),
    provideKeycloak(),
    DatePipe,
    RecommendationPipe,
    clusterCompetencyProvider,
    aspectProvider,
    CompetencyProvider,
    RecommendationProvider,
    MinMaxScoreProvider,
    JabatanProvider,
    MangaCategoryProvider,
  ],
};
