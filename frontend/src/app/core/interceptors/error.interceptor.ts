import {
  HttpErrorResponse,
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest
} from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, catchError, switchMap, throwError } from 'rxjs';
import { APP_CONFIG } from '../config/app-config';
import { USER_MESSAGES } from '../config/user-messages.catalog';
import { AuthService } from '../services/auth.service';
import { ToastService } from '../services/toast.service';
import { resolveApiRequestContext } from './api-request.matcher';

const SESSION_EXPIRED_MESSAGE = USER_MESSAGES.AUTH.SESSION_EXPIRED;
const FORBIDDEN_ACTION_MESSAGE = USER_MESSAGES.AUTH.FORBIDDEN_ACTION;

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const toastService = inject(ToastService);
  const router = inject(Router);
  const config = inject(APP_CONFIG);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const context = resolveApiRequestContext(req.url, config);
      if (!context.isTrustedApiRequest || context.isAuthLifecycleEndpoint) {
        return throwError(() => error);
      }

      if (error.status === 401 && authService.isLoggedIn()) {
        return handleUnauthorizedError(req, next, error, authService, toastService, router);
      }

      if (error.status === 403) {
        handleForbiddenError(toastService);
      }

      return throwError(() => error);
    })
  );
};

function handleUnauthorizedError(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  originalError: HttpErrorResponse,
  authService: AuthService,
  toastService: ToastService,
  router: Router
): Observable<HttpEvent<unknown>> {
  return authService.refreshSession().pipe(
    catchError(() => {
      authService.clearSession();
      toastService.warning(SESSION_EXPIRED_MESSAGE);
      router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
      return throwError(() => originalError);
    }),
    switchMap(() => next(req.clone({ withCredentials: true })))
  );
}

function handleForbiddenError(toastService: ToastService): void {
  toastService.error(FORBIDDEN_ACTION_MESSAGE);
}
