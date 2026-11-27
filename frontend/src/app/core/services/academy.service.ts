import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RxCacheStore } from '../cache/rx-cache-store';
import { AcademyProfile, ApiResponse } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AcademyService {
  private static readonly LIST_CACHE_KEY = 'academies:all';
  private readonly API_URL = '/api/v1/academies';
  private readonly http = inject(HttpClient);
  private readonly cache = RxCacheStore.withTtl<ApiResponse<AcademyProfile[]>>(60_000);

  public getAcademies(forceRefresh = false): Observable<ApiResponse<AcademyProfile[]>> {
    return this.cache.getOrCreate(
      AcademyService.LIST_CACHE_KEY,
      () => this.http.get<ApiResponse<AcademyProfile[]>>(this.API_URL),
      forceRefresh
    );
  }

  public invalidateCache(): void {
    this.cache.clear();
  }

  public getAcademyById(id: number): Observable<ApiResponse<AcademyProfile>> {
    return this.http.get<ApiResponse<AcademyProfile>>(`${this.API_URL}/${id}`);
  }

  public getMyProfile(): Observable<ApiResponse<AcademyProfile>> {
    return this.http.get<ApiResponse<AcademyProfile>>(`${this.API_URL}/me`);
  }

  public updateMyProfile(payload: Partial<AcademyProfile>): Observable<ApiResponse<AcademyProfile>> {
    return this.http.put<ApiResponse<AcademyProfile>>(`${this.API_URL}/me`, payload).pipe(
      tap(() => this.invalidateCache())
    );
  }
}
