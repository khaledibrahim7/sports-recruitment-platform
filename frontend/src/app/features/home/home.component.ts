import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  PLATFORM_ID,
  computed,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { USER_MESSAGES } from '../../core/config/user-messages.catalog';
import { I18nService } from '../../core/i18n/i18n.service';
import { PlayerService } from '../../core/services/player.service';
import { AcademyService } from '../../core/services/academy.service';
import { ClubService } from '../../core/services/club.service';
import {
  AcademyProfile,
  ClubProfile,
  PlayerPositionLabels,
  PublicPlayerProfile,
  handleImageFallback
} from '../../core/models/models';
import { VideoModalComponent } from '../../shared/components/video-modal/video-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, VideoModalComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HomeComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  public readonly i18n = inject(I18nService);
  public readonly authService = inject(AuthService);
  private readonly playerService = inject(PlayerService);
  private readonly academyService = inject(AcademyService);
  private readonly clubService = inject(ClubService);

  public readonly onAvatarError = handleImageFallback;
  public readonly isLoggedIn = computed(() => this.authService.isLoggedIn());
  public readonly currentUser = computed(() => this.authService.currentUserSignal());
  public readonly userRole = computed(() => this.currentUser()?.role);
  public readonly userDisplayName = computed(() => {
    const user = this.currentUser();
    if (!user) return 'المستخدم';
    return user.email ? user.email.split('@')[0] : 'المستخدم';
  });

  public featuredPlayers: PublicPlayerProfile[] = [];
  public registeredPlayerCount = 0;
  public isLoadingFeatured = false;
  public featuredLoadError = '';
  public featuredAcademies: AcademyProfile[] = [];
  public featuredClubs: ClubProfile[] = [];
  public readonly playerPositionLabels = PlayerPositionLabels;

  public get spotlightPlayer(): PublicPlayerProfile | null {
    return this.featuredPlayers.length > 0 ? this.featuredPlayers[0] : null;
  }

  public mediaUrl(value?: string | null): string {
    return this.playerService.imageUrl(value);
  }

  public isVideoModalOpen = false;
  public selectedVideoUrl = '';
  public selectedVideoUrls: string[] = [];
  public selectedPlayerName = '';

  ngOnInit(): void {
    const pageMeta = this.i18n.pages().home;
    this.title.setTitle(pageMeta.pageTitle);
    this.meta.updateTag({ name: 'description', content: pageMeta.metaDescription });
    this.meta.updateTag({ property: 'og:title', content: pageMeta.pageTitle });
    this.meta.updateTag({ property: 'og:description', content: pageMeta.metaDescription });
    if (isPlatformBrowser(this.platformId)) {
      this.loadFeaturedData();
    }
  }

  public openVideo(player: PublicPlayerProfile): void {
    if (player.videoUrls && player.videoUrls.length > 0) {
      this.selectedVideoUrls = player.videoUrls;
      this.selectedVideoUrl = '';
    } else {
      this.selectedVideoUrls = [];
      this.selectedVideoUrl = player.videoUrl || '';
    }
    this.selectedPlayerName = player.fullName;
    this.isVideoModalOpen = true;
  }

  public closeVideoModal(): void {
    this.isVideoModalOpen = false;
  }

  public reloadFeaturedData(): void {
    this.featuredPlayers = [];
    this.registeredPlayerCount = 0;
    this.featuredAcademies = [];
    this.featuredClubs = [];
    this.loadFeaturedData(true);
  }

  private loadFeaturedData(forceRefresh = false): void {
    this.isLoadingFeatured = true;
    this.featuredLoadError = '';
    this.cdr.markForCheck();

    forkJoin({
      players: this.playerService.getPlayers('', null, '', 0, 6, forceRefresh).pipe(catchError(() => of(null))),
      academies: this.academyService.getAcademies(forceRefresh).pipe(catchError(() => of(null))),
      clubs: this.clubService.getClubs(forceRefresh).pipe(catchError(() => of(null)))
    }).subscribe(({ players, academies, clubs }) => {
      let hasFailure = false;

      if (players?.success && players.data) {
        this.featuredPlayers = players.data.items;
        this.registeredPlayerCount = players.data.totalElements;
      } else {
        hasFailure = true;
      }

      if (academies?.success && academies.data) {
        this.featuredAcademies = academies.data;
      } else {
        hasFailure = true;
      }

      if (clubs?.success && clubs.data) {
        this.featuredClubs = clubs.data;
      } else {
        hasFailure = true;
      }

      if (hasFailure) {
        this.featuredLoadError = USER_MESSAGES.CATALOG.HOME_PARTIAL_REFRESH;
      }
      this.isLoadingFeatured = false;
      this.cdr.markForCheck();
    });
  }
}
