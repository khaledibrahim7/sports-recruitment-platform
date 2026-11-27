import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { APP_CONFIG } from '../config/app-config';
import { getActiveLanguage } from '../i18n/i18n.service';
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
    withCredentials: true,
    setHeaders: {
      'Accept-Language': getActiveLanguage()
    }
  });
  return next(authenticatedRequest);
};
