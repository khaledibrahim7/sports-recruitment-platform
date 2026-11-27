import { Injectable, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Observable, Subscription, interval, tap } from 'rxjs';
import { USER_MESSAGES } from '../config/user-messages.catalog';
import { ApiResponse, NotificationItem } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private readonly API_URL = '/api/v1/notifications';
  private readonly http = inject(HttpClient);
  private readonly platformId = inject(PLATFORM_ID);
  private pollingSub: Subscription | null = null;

  public unreadCountSignal = signal<number>(0);
  public notificationsSignal = signal<NotificationItem[]>([]);
  public loadErrorSignal = signal('');

  public startPolling(intervalMs = 60_000): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.stopPolling();
    this.loadNotifications();
    this.pollingSub = interval(intervalMs).subscribe(() => {
      if (typeof document === 'undefined' || document.visibilityState === 'visible') {
        this.loadNotifications();
      }
    });
  }

  public stopPolling(): void {
    this.pollingSub?.unsubscribe();
    this.pollingSub = null;
  }

  public loadNotifications(): void {
    this.loadErrorSignal.set('');
    this.http.get<ApiResponse<NotificationItem[]>>(this.API_URL).subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.notificationsSignal.set(res.data);
          const unread = res.data.filter(n => !n.isRead).length;
          this.unreadCountSignal.set(unread);
        } else {
          this.loadErrorSignal.set(USER_MESSAGES.PROFILE.NOTIFICATIONS_UNAVAILABLE);
        }
      },
      error: () => this.loadErrorSignal.set(USER_MESSAGES.PROFILE.NOTIFICATIONS_UNAVAILABLE)
    });
  }

  public markAsRead(id: number): Observable<ApiResponse<void>> {
    return this.http.patch<ApiResponse<void>>(`${this.API_URL}/${id}/read`, {}).pipe(
      tap(() => {
        const updated = this.notificationsSignal().map(n => n.id === id ? { ...n, isRead: true } : n);
        this.notificationsSignal.set(updated);
        const unread = updated.filter(n => !n.isRead).length;
        this.unreadCountSignal.set(unread);
      })
    );
  }

  public markAllAsRead(): Observable<ApiResponse<void>> {
    return this.http.patch<ApiResponse<void>>(`${this.API_URL}/read-all`, {}).pipe(
      tap(() => {
        const updated = this.notificationsSignal().map(n => ({ ...n, isRead: true }));
        this.notificationsSignal.set(updated);
        this.unreadCountSignal.set(0);
      })
    );
  }
}
