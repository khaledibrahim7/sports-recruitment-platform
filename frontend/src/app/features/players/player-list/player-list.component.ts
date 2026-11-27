import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  HostListener,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Subject, Subscription, debounceTime, distinctUntilChanged } from 'rxjs';
import { PlayerService } from '../../../core/services/player.service';
import { AuthService } from '../../../core/services/auth.service';
import { BookmarkService } from '../../../core/services/bookmark.service';
import { ToastService } from '../../../core/services/toast.service';
import {
  PlayerPosition,
  PlayerPositionLabels,
  PublicPlayerProfile,
  handleImageFallback,
  resolveLoadErrorMessage
} from '../../../core/models/models';
import { VideoModalComponent } from '../../../shared/components/video-modal/video-modal.component';
import { RadarChartComponent } from '../../../shared/components/radar-chart/radar-chart.component';
import { TrialOfferModalComponent } from '../../../shared/components/trial-offer-modal/trial-offer-modal.component';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { I18nService } from '../../../core/i18n/i18n.service';

const SEARCH_DEBOUNCE_MS = 300;

@Component({
  selector: 'app-player-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, VideoModalComponent, RadarChartComponent, TrialOfferModalComponent],
  templateUrl: './player-list.component.html',
  styleUrls: ['./player-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class PlayerListComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  public readonly i18n = inject(I18nService);
  private readonly toastService = inject(ToastService);
  private readonly playerService = inject(PlayerService);
  public readonly bookmarkService = inject(BookmarkService);
  public readonly authService = inject(AuthService);
  public readonly onAvatarError = handleImageFallback;
  private readonly searchSubject = new Subject<string>();
  private searchSub: Subscription | null = null;

  public players: PublicPlayerProfile[] = [];
  public selectedPosition: PlayerPosition | '' = '';
  public searchQuery = '';
  public age: number | null = null;
  public isLoading = false;
  public loadError = '';
  public currentPage = 0;
  public pageSize = 12;
  public totalPages = 0;
  public totalPlayers = 0;

  public get filteredPlayers(): PublicPlayerProfile[] {
    return this.players;
  }

  public mediaUrl(value?: string | null): string {
    return this.playerService.imageUrl(value);
  }

  public readonly playerPositions = Object.keys(PlayerPositionLabels) as PlayerPosition[];
  public readonly playerPositionLabels = PlayerPositionLabels;

  // Video Modal
  public isVideoModalOpen = false;
  public selectedVideoUrl = '';
  public selectedVideoUrls: string[] = [];
  public selectedPlayerName = '';

  // Trial Offer Modal
  public isTrialModalOpen = false;
  public selectedTrialPlayerId: number | null = null;
  public selectedTrialPlayerName = '';

  // Radar Chart Modal
  public isRadarModalOpen = false;
  public selectedRadarPlayer: PublicPlayerProfile | null = null;

  public openTrialModal(player: PublicPlayerProfile, event: Event): void {
    event.stopPropagation();
    this.selectedTrialPlayerId = player.id;
    this.selectedTrialPlayerName = player.fullName;
    this.isTrialModalOpen = true;
  }

  public closeTrialModal(): void {
    this.isTrialModalOpen = false;
    this.selectedTrialPlayerId = null;
    this.selectedTrialPlayerName = '';
  }

  public openRadarModal(player: PublicPlayerProfile, event: Event): void {
    event.stopPropagation();
    this.selectedRadarPlayer = player;
    this.isRadarModalOpen = true;
  }

  public closeRadarModal(): void {
    this.isRadarModalOpen = false;
    this.selectedRadarPlayer = null;
  }

  @HostListener('document:keydown.escape')
  public handleEscape(): void {
    if (this.isRadarModalOpen) {
      this.closeRadarModal();
    }
  }

  ngOnInit(): void {
    const pageMeta = this.i18n.pages().players;
    this.title.setTitle(pageMeta.directoryPageTitle);
    this.meta.updateTag({ name: 'description', content: pageMeta.directoryMetaDescription });
    if (!isPlatformBrowser(this.platformId)) return;

    this.searchSub = this.searchSubject.pipe(
      debounceTime(SEARCH_DEBOUNCE_MS),
      distinctUntilChanged()
    ).subscribe(() => {
      this.currentPage = 0;
      this.loadPlayers();
    });

    this.loadPlayers();
    if (this.canBookmark()) {
      this.bookmarkService.loadBookmarkedIds();
    }
  }

  ngOnDestroy(): void {
    this.searchSub?.unsubscribe();
  }

  public onSearchQueryChange(value: string): void {
    this.searchQuery = value;
    this.searchSubject.next(value.trim());
  }

  public canBookmark(): boolean {
    const role = this.authService.userRole();
    return role === 'ACADEMY' || role === 'CLUB';
  }

  public toggleBookmark(player: PublicPlayerProfile, event: Event): void {
    event.stopPropagation();
    this.bookmarkService.toggleBookmark(player.id).subscribe(() => this.cdr.markForCheck());
  }

  public isBookmarked(playerId: number): boolean {
    return this.bookmarkService.isBookmarked(playerId);
  }

  public loadPlayers(): void {
    this.isLoading = true;
    this.loadError = '';
    this.cdr.markForCheck();

    this.playerService.getPlayers(
      this.selectedPosition,
      this.age,
      this.searchQuery,
      this.currentPage,
      this.pageSize
    ).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success && res.data) {
          this.players = res.data.items;
          this.currentPage = res.data.page;
          this.totalPages = res.data.totalPages;
          this.totalPlayers = res.data.totalElements;
        } else {
          this.players = [];
          this.loadError = USER_MESSAGES.CATALOG.PLAYERS_UNAVAILABLE;
          this.toastService.error(this.loadError);
        }
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.isLoading = false;
        this.players = [];
        this.loadError = resolveLoadErrorMessage(err, USER_MESSAGES.CATALOG.PLAYERS_UNAVAILABLE);
        this.toastService.error(this.loadError);
        this.cdr.markForCheck();
      }
    });
  }

  public onFilterChange(): void {
    this.currentPage = 0;
    this.loadPlayers();
  }

  public changePage(page: number): void {
    if (page < 0 || page >= this.totalPages || page === this.currentPage) return;
    this.currentPage = page;
    this.loadPlayers();
    const container = document.querySelector('.page-header');
    container?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  public resetFilters(): void {
    this.selectedPosition = '';
    this.searchQuery = '';
    this.age = null;
    this.currentPage = 0;
    this.loadPlayers();
  }

  public openVideo(player: PublicPlayerProfile): void {
    this.selectedVideoUrl = player.videoUrl || '';
    this.selectedVideoUrls = player.videoUrls && player.videoUrls.length > 0
      ? player.videoUrls
      : (player.videoUrl ? [player.videoUrl] : []);
    this.selectedPlayerName = player.fullName;
    this.isVideoModalOpen = true;
  }

  public closeVideoModal(): void {
    this.isVideoModalOpen = false;
  }
}
