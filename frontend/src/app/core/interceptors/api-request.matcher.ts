import { AppConfig } from '../config/app-config';

export interface ApiRequestContext {
  readonly targetUrl: URL | null;
  readonly isTrustedApiRequest: boolean;
  readonly isAuthLifecycleEndpoint: boolean;
}

const API_PATH_PREFIX = '/api/';
const AUTH_PATH_PREFIX = '/api/v1/auth/';

/**
 * Specification helper that classifies outgoing HTTP requests against the configured
 * API origin and auth lifecycle paths.
 */
export function resolveApiRequestContext(requestUrl: string, config: AppConfig): ApiRequestContext {
  const isBrowser = typeof window !== 'undefined';
  if (!isBrowser && !config.apiBaseUrl) {
    return {
      targetUrl: null,
      isTrustedApiRequest: false,
      isAuthLifecycleEndpoint: false
    };
  }

  const baseOrigin = config.apiBaseUrl
    ? new URL(config.apiBaseUrl).origin
    : (isBrowser ? window.location.origin : 'http://localhost');

  const targetUrl = new URL(requestUrl, baseOrigin);
  const isSameTrustedOrigin = targetUrl.origin === baseOrigin;
  const isApiPath = targetUrl.pathname.startsWith(API_PATH_PREFIX);

  return {
    targetUrl,
    isTrustedApiRequest: isBrowser && isSameTrustedOrigin && isApiPath,
    isAuthLifecycleEndpoint: targetUrl.pathname.startsWith(AUTH_PATH_PREFIX)
  };
}
