// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

import { EnvironmentInterface } from './environtment.interface';

export const environment: EnvironmentInterface = {
  production: false,

  BASE_API_URL: 'http://localhost:3000',
  // BASE_API_URL: 'http://172.16.41.107:8019',
  SOE_V2_API_URL: 'https://api-beta.gmf-aeroasia.co.id/v2/soe',
  FEEDBACK_API_URL: 'https://api-beta.gmf-aeroasia.co.id/utils/review',

  SOE_V2_API_KEY: '543C-EF0B-4137-A27F',
  FEEDBACK_API_KEY: 'E7B8-48B9-FD36-E02F-56F3',

  localKey: 'st+NnHcipOHKvd0WCcBjqLKbo9nV8sY0',

  keycloakUrl: 'https://dev-auth.gmf-aeroasia.co.id/auth',
  realm: 'microservice',
  keycloakClientId: 'dashboard-assessment-center',
};
