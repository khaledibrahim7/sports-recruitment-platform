import { parseSupportedVideoUrl } from '../../shared/components/video-modal/video-modal.component';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 150;
const MIN_PASSWORD_CHARS = 12;
const MAX_BCRYPT_PASSWORD_BYTES = 72;

/**
 * Specification rules for client-side form validation aligned with backend constraints.
 */
export function isValidEmailAddress(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length > 0 && trimmed.length <= MAX_EMAIL_LENGTH && EMAIL_PATTERN.test(trimmed);
}

export function isWithinUtf8ByteLimit(value: string, maxBytes = MAX_BCRYPT_PASSWORD_BYTES): boolean {
  return new TextEncoder().encode(value).length <= maxBytes;
}

export function isValidPasswordStrength(
  password: string,
  minChars = MIN_PASSWORD_CHARS,
  maxBytes = MAX_BCRYPT_PASSWORD_BYTES
): boolean {
  return (
    password.length >= minChars &&
    password.length <= maxBytes &&
    isWithinUtf8ByteLimit(password, maxBytes)
  );
}

export function isValidOptionalHttpUrl(value: string): boolean {
  const trimmed = value?.trim();
  if (!trimmed) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSupportedExternalVideoUrl(url: string): boolean {
  const parsed = parseSupportedVideoUrl(url.trim());
  return Boolean(parsed && parsed.type !== 'hosted');
}

/**
 * Produces a canonical comparison key for a video URL so duplicate YouTube/Drive/Vimeo links
 * are detected regardless of URL formatting variants (e.g. youtu.be vs youtube.com/watch).
 */
export function canonicalizeVideoUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  const parsed = parseSupportedVideoUrl(trimmed);
  if (parsed?.type === 'youtube') {
    return `youtube:${parsed.youtubeId}`;
  }
  try {
    const url = new URL(trimmed);
    if (parsed?.type === 'drive') {
      return `drive:${url.pathname.match(/^\/file\/d\/([\w-]+)/)?.[1]}`;
    }
    if (parsed?.type === 'vimeo') {
      return `vimeo:${url.pathname.match(/^\/(?:video\/)?(\d+)/)?.[1]}`;
    }
    return `${url.hostname.toLowerCase()}${url.pathname.replace(/\/$/, '')}${url.search}`;
  } catch {
    return trimmed.toLowerCase();
  }
}
