import { ChangeDetectionStrategy, Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../../core/i18n/i18n.service';
import { NotificationService } from '../../../core/services/notification.service';
import { NotificationItem } from '../../../core/models/models';

@Component({
  selector: 'app-notifications-dropdown',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="notifications-wrapper position-relative">
      <button type="button" (click)="toggleDropdown()" class="btn-notif-bell" [attr.aria-expanded]="isOpen()" [attr.aria-label]="t().notificationsTitle">
        <i class="fa-solid fa-bell"></i>
        <span class="notif-label">{{ t().notificationsTitle }}</span>
        @if (unreadCount() > 0) {
          <span class="notif-badge">{{ unreadCount() }}</span>
        }
      </button>

      @if (isOpen()) {
        <div class="notif-dropdown glass-card p-3" role="region" [attr.aria-label]="t().notificationsTitle" (click)="$event.stopPropagation()">
          <div class="d-flex justify-content-between align-items-center mb-2 pb-2 border-bottom">
            <h4 class="m-0 text-sm font-bold">
              <i class="fa-solid fa-bell text-gold"></i> {{ t().notificationsTitle }}
            </h4>
            @if (notifications().length > 0) {
              <button (click)="markAllAsRead()" class="btn-text text-xs text-primary">
                {{ t().markAllRead }}
              </button>
            }
          </div>

          @if (notificationService.loadErrorSignal()) {
            <div class="text-warning text-xs py-2" role="alert">
              {{ notificationService.loadErrorSignal() }}
              <button type="button" class="btn-text text-primary" (click)="notificationService.loadNotifications()">{{ t().retry }}</button>
            </div>
          }

          @if (notifications().length === 0 && !notificationService.loadErrorSignal()) {
            <div class="py-4 text-center text-muted text-xs">
              <i class="fa-solid fa-bell-slash text-lg mb-1 d-block opacity-50"></i>
              {{ t().noNotifications }}
            </div>
          } @else {
            <div class="notif-list">
              @for (notif of notifications(); track notif.id) {
                <div 
                  class="notif-item p-2 mb-2 rounded cursor-pointer transition-all" 
                  [class.unread]="!notif.isRead"
                  (click)="markAsRead(notif)"
                >
                  <div class="d-flex justify-content-between align-items-start gap-2">
                    <strong class="notif-title text-xs text-white d-block">{{ notif.title }}</strong>
                    <span class="text-xs text-muted font-mono whitespace-nowrap">{{ notif.createdAt | date:'shortTime' }}</span>
                  </div>
                  <p class="notif-msg text-xs text-muted m-0 mt-1 line-clamp-2">{{ notif.message }}</p>
                </div>
              }
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .btn-notif-bell {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      padding: 0.38rem 0.85rem;
      border-radius: 8px;
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--text-main);
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.14);
      cursor: pointer;
      position: relative;
      transition: all 0.2s ease;
      white-space: nowrap;

      i {
        font-size: 0.9rem;
      }

      &:hover {
        background: rgba(0, 255, 135, 0.1);
        border-color: rgba(0, 255, 135, 0.35);
        color: var(--primary-color);
      }
    }
    .notif-label {
      font-family: var(--font-sans);
    }
    .notif-badge {
      position: absolute;
      top: -3px;
      inset-inline-end: -3px;
      background: #ef4444;
      color: #ffffff;
      font-size: 0.7rem;
      font-weight: 800;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid var(--bg-dark);
    }
    .notif-dropdown {
      position: absolute;
      top: 120%;
      inset-inline-end: 0;
      width: 320px;
      max-height: 400px;
      overflow-y: auto;
      z-index: 1050;
      background: rgba(19, 27, 46, 0.98);
      border: 1px solid var(--border-glow);
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
      text-align: start;
    }
    .btn-text {
      background: transparent;
      border: none;
      cursor: pointer;

      &:hover {
        text-decoration: underline;
      }
    }
    .notif-item {
      background: rgba(255, 255, 255, 0.03);

      &:hover {
        background: rgba(255, 255, 255, 0.07);
      }

      &.unread {
        border-inline-start: 3px solid var(--primary-color);
        background: rgba(16, 185, 129, 0.08);
      }
    }
  `]
})
export class NotificationsDropdownComponent implements OnInit, OnDestroy {
  public readonly i18n = inject(I18nService);
  public readonly t = computed(() => this.i18n.pages().layout);
  public readonly notificationService = inject(NotificationService);
  public isOpen = signal(false);

  ngOnInit(): void {
    this.notificationService.startPolling(60_000);
  }

  ngOnDestroy(): void {
    this.notificationService.stopPolling();
  }

  @HostListener('document:keydown.escape')
  public handleEscape(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
    }
  }

  public get unreadCount() {
    return this.notificationService.unreadCountSignal;
  }

  public get notifications() {
    return this.notificationService.notificationsSignal;
  }

  public toggleDropdown(): void {
    this.isOpen.set(!this.isOpen());
    if (this.isOpen()) {
      this.notificationService.loadNotifications();
    }
  }

  public markAsRead(notif: NotificationItem): void {
    if (!notif.isRead) {
      this.notificationService.markAsRead(notif.id).subscribe();
    }
  }

  public markAllAsRead(): void {
    this.notificationService.markAllAsRead().subscribe();
  }
}
