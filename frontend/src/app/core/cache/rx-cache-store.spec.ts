import { of, throwError } from 'rxjs';
import { RxCacheStore } from './rx-cache-store';
import {
  canonicalizeVideoUrl,
  isValidEmailAddress,
  isValidOptionalHttpUrl,
  isValidPasswordStrength
} from '../validators/form-validation.rules';
import {
  createDefaultAcademyForm,
  createDefaultPlayerForm,
  validateAcademyProfileForm,
  validatePlayerProfileForm
} from '../../features/profile/profile-editor/profile-form.mapper';

describe('Design Patterns Suite (RxCacheStore, FormValidationRules, ProfileFormMapper)', () => {
  it('RxCacheStore caches resolved observables within TTL and bypasses cache on forceRefresh', () => {
    const store = RxCacheStore.withTtl<number>(60_000);
    let factoryCalls = 0;

    const first$ = store.getOrCreate('players', () => {
      factoryCalls += 1;
      return of(factoryCalls);
    });
    let firstValue = 0;
    first$.subscribe((val) => { firstValue = val; });

    let secondValue = 0;
    store.getOrCreate('players', () => {
      factoryCalls += 1;
      return of(factoryCalls);
    }).subscribe((val) => { secondValue = val; });

    expect(firstValue).toBe(1);
    expect(secondValue).toBe(1);
    expect(factoryCalls).toBe(1);

    let refreshedValue = 0;
    store.getOrCreate(
      'players',
      () => {
        factoryCalls += 1;
        return of(factoryCalls);
      },
      true
    ).subscribe((val) => { refreshedValue = val; });

    expect(refreshedValue).toBe(2);
    expect(factoryCalls).toBe(2);
  });

  it('RxCacheStore automatically evicts failed streams so subsequent retries execute the factory', () => {
    const store = RxCacheStore.withTtl<string>(60_000);
    let attempts = 0;

    const createStream = () => {
      attempts += 1;
      return attempts === 1
        ? throwError(() => new Error('Network failure'))
        : of('recovered');
    };

    let caughtError = false;
    store.getOrCreate('academies', createStream).subscribe({
      error: () => { caughtError = true; }
    });
    expect(caughtError).toBeTrue();

    let retryResult = '';
    store.getOrCreate('academies', createStream).subscribe((res) => {
      retryResult = res;
    });
    expect(retryResult).toBe('recovered');
    expect(attempts).toBe(2);
  });

  it('FormValidationRules validates emails, 72-byte UTF-8 password limits, and canonical video URLs', () => {
    expect(isValidEmailAddress('player@example.com')).toBeTrue();
    expect(isValidEmailAddress('invalid-email')).toBeFalse();

    expect(isValidPasswordStrength('short123')).toBeFalse();
    expect(isValidPasswordStrength('ValidPassword123!')).toBeTrue();
    // 40 Arabic characters = 80 UTF-8 bytes (> 72 byte BCrypt limit)
    expect(isValidPasswordStrength('أ'.repeat(40))).toBeFalse();

    expect(isValidOptionalHttpUrl('')).toBeTrue();
    expect(isValidOptionalHttpUrl('https://club.example.com')).toBeTrue();
    expect(isValidOptionalHttpUrl('javascript:alert(1)')).toBeFalse();

    const shortYt = canonicalizeVideoUrl('https://youtu.be/dQw4w9WgXcQ');
    const watchYt = canonicalizeVideoUrl('https://www.youtube.com/watch?v=dQw4w9WgXcQ');
    expect(shortYt).toBe('youtube:dQw4w9WgXcQ');
    expect(watchYt).toBe(shortYt);
  });

  it('ProfileFormMapper validates player and academy forms accurately', () => {
    const playerForm = createDefaultPlayerForm();
    playerForm.fullName = 'محمد صلاح';
    expect(validatePlayerProfileForm(playerForm)).toBeNull();

    playerForm.heightCm = 300;
    expect(validatePlayerProfileForm(playerForm)).toContain('الطول');

    const academyForm = createDefaultAcademyForm();
    academyForm.academyName = 'أكاديمية النيل';
    academyForm.websiteOrPageUrl = 'ftp://invalid.example.com';
    expect(validateAcademyProfileForm(academyForm)).toContain('https://');
  });
});
