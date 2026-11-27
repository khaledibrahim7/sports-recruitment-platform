import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { APP_CONFIG } from '../../../core/config/app-config';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { I18nService } from '../../../core/i18n/i18n.service';
import { AcademyService } from '../../../core/services/academy.service';
import { ToastService } from '../../../core/services/toast.service';
import {
  AcademyProfile,
  resolveLoadErrorMessage,
  resolvePlatformImageUrl
} from '../../../core/models/models';

@Component({
  selector: 'app-academy-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './academy-list.component.html',
  styleUrls: ['./academy-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AcademyListComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  public readonly i18n = inject(I18nService);
  private readonly config = inject(APP_CONFIG);
  private readonly toastService = inject(ToastService);
  private readonly academyService = inject(AcademyService);

  public academies: AcademyProfile[] = [];
  public isLoading = false;
  public loadError = '';

  public mediaUrl(value?: string | null): string {
    return resolvePlatformImageUrl(value, this.config.apiBaseUrl);
  }

  ngOnInit(): void {
    const pageMeta = this.i18n.pages().academies;
    this.title.setTitle(pageMeta.pageTitle);
    this.meta.updateTag({ name: 'description', content: pageMeta.metaDescription });
    if (!isPlatformBrowser(this.platformId)) return;
    this.loadAcademies();
  }

  public loadAcademies(): void {
    this.isLoading = true;
    this.loadError = '';
    this.cdr.markForCheck();

    this.academyService.getAcademies().subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data) {
          this.academies = res.data;
        } else {
          this.academies = [];
          this.loadError = USER_MESSAGES.CATALOG.ACADEMIES_UNAVAILABLE;
          this.toastService.error(this.loadError);
        }
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.isLoading = false;
        this.academies = [];
        this.loadError = resolveLoadErrorMessage(err, USER_MESSAGES.CATALOG.ACADEMIES_UNAVAILABLE);
        this.toastService.error(this.loadError);
        this.cdr.markForCheck();
      }
    });
  }
}
