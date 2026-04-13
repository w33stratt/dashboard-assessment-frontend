import { HttpInterceptorFn } from '@angular/common/http';
import { environment } from '../../../environments/environment';

export const HttpFeedbackApiHeader: HttpInterceptorFn = (request, next) => {
    const isApiRequest = request.url.startsWith(environment.FEEDBACK_API_URL);

    if (isApiRequest) {
      request = request.clone({
        setHeaders: {
          'x-api-key': environment.FEEDBACK_API_KEY,
        },
      });
    }

    return next(request);
};
