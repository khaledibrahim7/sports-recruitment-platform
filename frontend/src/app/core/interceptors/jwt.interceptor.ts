import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { APP_CONFIG } from '../config/app-config';
import { resolveApiRequestContext } from './api-request.matcher';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith('/api/')) {
    return next(req);
  }

  const config = inject(APP_CONFIG);
  const context = resolveApiRequestContext(req.url, config);
  if (!context.targetUrl) {
    return next(req);
  }

  const authenticatedRequest = req.clone({
    url: context.targetUrl.toString(),
    withCredentials: true
  });
  return next(authenticatedRequest);
};
