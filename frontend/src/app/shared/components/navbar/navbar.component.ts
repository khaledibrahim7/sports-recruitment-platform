import { ChangeDetectionStrategy, Component, OnInit, PLATFORM_ID, computed, inject } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { I18nService } from '../../../core/i18n/i18n.service';
import { AuthService } from '../../../core/services/auth.service';
import { VisitorService } from '../../../core/services/visitor.service';
import { NotificationsDropdownComponent } from '../notifications-dropdown/notifications-dropdown.component';

@Component({
  selector: 'app-navbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, RouterLinkActive, NotificationsDropdownComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  public readonly i18n = inject(I18nService);
  public readonly authService = inject(AuthService);
  private readonly visitorService = inject(VisitorService);
  private readonly router = inject(Router);

  public readonly t = computed(() => this.i18n.pages().layout);
  public readonly isLoggedIn = computed(() => this.authService.isLoggedIn());
  public readonly currentUser = computed(() => this.authService.currentUserSignal());
  public readonly visitorCount = computed(() => this.visitorService.visitorCountSignal());

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.visitorService.registerVisit().subscribe({
      error: () => {
        this.visitorService.getVisitorCount().subscribe();
      }
    });
  }

  public toggleLanguage(): void {
    this.i18n.toggleLanguage();
  }

  public getRoleLabel(role: string | undefined): string {
    if (!role) return '';
    const labels = this.t();
    switch (role) {
      case 'PLAYER':
      case 'ROLE_PLAYER':
        return labels.rolePlayer;
      case 'ACADEMY':
      case 'ROLE_ACADEMY':
        return labels.roleAcademy;
      case 'CLUB':
      case 'ROLE_CLUB':
        return labels.roleClub;
      default:
        return labels.roleUser;
    }
  }

  public getRoleClass(role: string | undefined): string {
    if (!role) return '';
    switch (role) {
      case 'PLAYER':
      case 'ROLE_PLAYER':
        return 'badge-player';
      case 'ACADEMY':
      case 'ROLE_ACADEMY':
        return 'badge-academy';
      case 'CLUB':
      case 'ROLE_CLUB':
        return 'badge-club';
      default:
        return '';
    }
  }

  public logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
