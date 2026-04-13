import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const HttpSoeApiHeader: HttpInterceptorFn = (request, next) => {
    const isApiRequest = request.url.startsWith(environment.SOE_V2_API_URL);

    if (isApiRequest) {
      request = request.clone({
        setHeaders: {
          'x-api-key': environment.SOE_V2_API_KEY,
        },
      });
    }

    return next(request);
};
