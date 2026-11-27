import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { RxCacheStore } from '../cache/rx-cache-store';
import { ApiResponse, ClubProfile } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class ClubService {
  private static readonly LIST_CACHE_KEY = 'clubs:all';
  private readonly API_URL = '/api/v1/clubs';
  private readonly http = inject(HttpClient);
  private readonly cache = RxCacheStore.withTtl<ApiResponse<ClubProfile[]>>(60_000);

  public getClubs(forceRefresh = false): Observable<ApiResponse<ClubProfile[]>> {
    return this.cache.getOrCreate(
      ClubService.LIST_CACHE_KEY,
      () => this.http.get<ApiResponse<ClubProfile[]>>(this.API_URL),
      forceRefresh
    );
  }

  public invalidateCache(): void {
    this.cache.clear();
  }

  public getClubById(id: number): Observable<ApiResponse<ClubProfile>> {
    return this.http.get<ApiResponse<ClubProfile>>(`${this.API_URL}/${id}`);
  }

  public getMyProfile(): Observable<ApiResponse<ClubProfile>> {
    return this.http.get<ApiResponse<ClubProfile>>(`${this.API_URL}/me`);
  }

  public updateMyProfile(payload: Partial<ClubProfile>): Observable<ApiResponse<ClubProfile>> {
    return this.http.put<ApiResponse<ClubProfile>>(`${this.API_URL}/me`, payload).pipe(
      tap(() => this.invalidateCache())
    );
  }
}
