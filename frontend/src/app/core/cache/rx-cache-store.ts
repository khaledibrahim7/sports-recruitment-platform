import { Observable, shareReplay, tap } from 'rxjs';

interface CacheEntry<T> {
  readonly expiresAt: number;
  readonly stream$: Observable<T>;
}

const DEFAULT_CACHE_TTL_MS = 60_000;

/**
 * Generic reactive Cache-Aside store for cold HTTP observables.
 * Shares in-flight and resolved responses within a configurable TTL window
 * and automatically evicts failed streams so subsequent subscribers can retry.
 */
export class RxCacheStore<T> {
  private readonly entries = new Map<string, CacheEntry<T>>();
  private defaultTtlMs = DEFAULT_CACHE_TTL_MS;

  public static withTtl<T>(ttlMs: number): RxCacheStore<T> {
    const store = new RxCacheStore<T>();
    store.defaultTtlMs = ttlMs;
    return store;
  }

  public getOrCreate(
    key: string,
    factory: () => Observable<T>,
    forceRefresh = false,
    ttlMs = this.defaultTtlMs
  ): Observable<T> {
    const now = Date.now();
    if (!forceRefresh) {
      const existing = this.entries.get(key);
      if (existing && existing.expiresAt > now) {
        return existing.stream$;
      }
    }

    const stream$ = factory().pipe(
      tap({
        error: () => this.entries.delete(key)
      }),
      shareReplay({ bufferSize: 1, refCount: false })
    );

    this.entries.set(key, {
      expiresAt: now + ttlMs,
      stream$
    });

    return stream$;
  }

  public invalidate(key: string): void {
    this.entries.delete(key);
  }

  public clear(): void {
    this.entries.clear();
  }
}
