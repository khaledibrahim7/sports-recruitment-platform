import { Component, OnInit, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { AuthService } from '../../../core/services/auth.service';
import { PlayerService } from '../../../core/services/player.service';
import { AcademyService } from '../../../core/services/academy.service';
import { ClubService } from '../../../core/services/club.service';
import { TrialOfferService } from '../../../core/services/trial-offer.service';
import { BookmarkService } from '../../../core/services/bookmark.service';
import {
  PlayerPosition,
  PlayerPositionLabels,
  PublicPlayerProfile,
  TrialOffer
} from '../../../core/models/models';
import {
  canonicalizeVideoUrl,
  isSupportedExternalVideoUrl
} from '../../../core/validators/form-validation.rules';
import { ProfilePlayerFormComponent, PlayerFormModel } from './profile-player-form.component';
import { ProfileAcademyFormComponent, AcademyFormModel } from './profile-academy-form.component';
import { ProfileClubFormComponent, ClubFormModel } from './profile-club-form.component';
import { ProfileOffersTabComponent } from './profile-offers-tab.component';
import { ProfileWatchlistTabComponent } from './profile-watchlist-tab.component';
import {
  createDefaultAcademyForm,
  createDefaultClubForm,
  createDefaultPlayerForm,
  mapAcademyProfileToForm,
  mapClubProfileToForm,
  mapPlayerProfileToForm,
  validateAcademyProfileForm,
  validateClubProfileForm,
  validatePlayerProfileForm
} from './profile-form.mapper';
import { ProfileMediaUploadFacade } from './profile-media-upload.facade';

@Component({
  selector: 'app-profile-editor',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ProfilePlayerFormComponent,
    ProfileAcademyFormComponent,
    ProfileClubFormComponent,
    ProfileOffersTabComponent,
    ProfileWatchlistTabComponent
  ],
  templateUrl: './profile-editor.component.html',
  styleUrls: ['./profile-editor.component.scss']
})
export class ProfileEditorComponent implements OnInit {
  private readonly title = inject(Title);
  public readonly authService = inject(AuthService);
  private readonly playerService = inject(PlayerService);
  private readonly academyService = inject(AcademyService);
  private readonly clubService = inject(ClubService);
  private readonly trialOfferService = inject(TrialOfferService);
  private readonly bookmarkService = inject(BookmarkService);
  private readonly mediaUploadFacade = inject(ProfileMediaUploadFacade);

  public readonly currentUser = computed(() => this.authService.currentUserSignal());
  public readonly userRole = computed(() => this.currentUser()?.role);

  public activeTab: 'EDIT' | 'OFFERS' | 'WATCHLIST' = 'EDIT';

  public playerForm: PlayerFormModel = createDefaultPlayerForm();
  public academyForm: AcademyFormModel = createDefaultAcademyForm();
  public clubForm: ClubFormModel = createDefaultClubForm();

  public newVideoUrl = '';
  public isUploadingVideo = false;
  public isUploadingImage = false;
  public readonly mediaUrlBound = (value?: string | null): string => this.playerService.imageUrl(value);
  public mediaUrl(value?: string | null): string {
    return this.playerService.imageUrl(value);
  }

  public readonly playerPositions = Object.keys(PlayerPositionLabels) as PlayerPosition[];
  public readonly playerPositionLabels = PlayerPositionLabels;

  public myOffers: TrialOffer[] = [];
  public sentOffers: TrialOffer[] = [];
  public bookmarkedPlayers: PublicPlayerProfile[] = [];

  public isLoading = false;
  public isSaving = false;
  public loadError = '';
  public successMessage = '';
  public errorMessage = '';

  public readonly MAX_VIDEOS = 3;

  ngOnInit(): void {
    this.title.setTitle('لوحة التحكم والملف الشخصي | الكورة لعبتنا');
    this.loadProfile();
  }

  public toggleSecondaryPosition(pos: PlayerPosition): void {
    if (pos === this.playerForm.position) return;
    const idx = this.playerForm.secondaryPositions.indexOf(pos);
    if (idx >= 0) {
      this.playerForm.secondaryPositions.splice(idx, 1);
    } else {
      this.playerForm.secondaryPositions.push(pos);
    }
  }

  public isSecondaryPositionSelected(pos: PlayerPosition): boolean {
    return this.playerForm.secondaryPositions.includes(pos);
  }

  public uploadAvatarFile(event: Event): void {
    this.uploadProfileImage(event, (url) => { this.playerForm.avatarUrl = url; });
  }

  public uploadAcademyLogo(event: Event): void {
    this.uploadProfileImage(event, (url) => { this.academyForm.logoUrl = url; });
  }

  public uploadClubLogo(event: Event): void {
    this.uploadProfileImage(event, (url) => { this.clubForm.logoUrl = url; });
  }

  private uploadProfileImage(event: Event, setUrl: (url: string) => void): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const validationError = this.mediaUploadFacade.validateImageFile(file);
    if (validationError) {
      this.errorMessage = validationError;
      input.value = '';
      return;
    }

    this.isUploadingImage = true;
    this.errorMessage = '';
    this.mediaUploadFacade.uploadImage(file).subscribe({
      next: (confirmedKey) => {
        this.isUploadingImage = false;
        setUrl(confirmedKey);
        this.successMessage = 'تم رفع الصورة إلى مساحة المنصة.';
        input.value = '';
      },
      error: (err: Error) => {
        this.isUploadingImage = false;
        this.errorMessage = err.message;
        input.value = '';
      }
    });
  }

  public uploadVideoFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const validationError = this.mediaUploadFacade.validateVideoFile(
      file,
      this.playerForm.videoUrls.length,
      this.MAX_VIDEOS
    );
    if (validationError) {
      this.errorMessage = validationError;
      input.value = '';
      return;
    }

    this.isUploadingVideo = true;
    this.errorMessage = '';
    this.mediaUploadFacade.uploadVideo(file).subscribe({
      next: (confirmedVideoRef) => {
        this.isUploadingVideo = false;
        this.playerForm.videoUrls.push(confirmedVideoRef);
        this.playerForm.uploadedVideoUrls.push(confirmedVideoRef);
        this.playerForm.videoUrl = this.playerForm.videoUrls[0];
        this.successMessage = 'تم رفع الفيديو إلى التخزين السحابي.';
        input.value = '';
      },
      error: (err: Error) => {
        this.isUploadingVideo = false;
        this.errorMessage = err.message;
        input.value = '';
      }
    });
  }

  public setTab(tab: 'EDIT' | 'OFFERS' | 'WATCHLIST'): void {
    this.activeTab = tab;
    if (tab === 'OFFERS') {
      this.loadOffers();
    } else if (tab === 'WATCHLIST') {
      this.loadWatchlist();
    }
  }

  public loadOffers(): void {
    const role = this.userRole();
    if (role === 'PLAYER') {
      this.trialOfferService.getMyOffers().subscribe({
        next: (res) => { if (res.success && res.data) this.myOffers = res.data; },
        error: () => { this.errorMessage = 'تعذر تحميل طلبات المعايشة. تحقق من الاتصال وحاول مرة أخرى.'; }
      });
    } else if (role === 'ACADEMY' || role === 'CLUB') {
      this.trialOfferService.getSentOffers().subscribe({
        next: (res) => { if (res.success && res.data) this.sentOffers = res.data; },
        error: () => { this.errorMessage = 'تعذر تحميل الطلبات المرسلة. تحقق من الاتصال وحاول مرة أخرى.'; }
      });
    }
  }

  public updateOfferStatus(offerId: number, status: 'ACCEPTED' | 'REJECTED'): void {
    this.trialOfferService.updateStatus(offerId, status).subscribe({
      next: (res) => {
        if (res.success) {
          this.successMessage = res.message;
          this.loadOffers();
        }
      },
      error: (err) => {
        this.errorMessage = err.error?.message || 'فشل تغيير حالة الطلب.';
      }
    });
  }

  public loadWatchlist(): void {
    this.bookmarkService.getBookmarkedPlayers().subscribe({
      next: (res) => {
        if (res.success && res.data) {
          this.bookmarkedPlayers = res.data;
        }
      },
      error: () => { this.errorMessage = 'تعذر تحميل قائمة المتابعة. تحقق من الاتصال وحاول مرة أخرى.'; }
    });
  }

  public removeBookmark(player: PublicPlayerProfile): void {
    this.bookmarkService.toggleBookmark(player.id).subscribe({
      next: () => this.loadWatchlist()
    });
  }

  public addVideoUrl(): void {
    if (!this.playerForm.videoUrls) {
      this.playerForm.videoUrls = [];
    }

    if (this.playerForm.videoUrls.length >= this.MAX_VIDEOS) {
      this.errorMessage = 'عفواً، الحد الأقصى المسموح به هو 3 فيديوهات كحد أقصى لكل لاعب.';
      return;
    }

    const trimmed = this.newVideoUrl?.trim() || '';
    if (!trimmed) return;

    const candidateKey = canonicalizeVideoUrl(trimmed);
    if (this.playerForm.videoUrls.some((url) => canonicalizeVideoUrl(url) === candidateKey)) {
      this.errorMessage = 'هذا الفيديو مضاف بالفعل — حتى لو اختلف شكل رابط YouTube.';
      return;
    }

    if (!isSupportedExternalVideoUrl(trimmed)) {
      this.errorMessage = 'يُدعم: YouTube — Google Drive — Vimeo — ملف MP4 مباشر';
      return;
    }

    this.errorMessage = '';
    this.playerForm.videoUrls.push(trimmed);
    if (!this.playerForm.videoUrl) {
      this.playerForm.videoUrl = trimmed;
    }
    this.newVideoUrl = '';
  }

  public removeVideoUrl(index: number): void {
    if (!this.playerForm.videoUrls || index < 0 || index >= this.playerForm.videoUrls.length) {
      return;
    }
    const removedUrl = this.playerForm.videoUrls[index];
    this.playerForm.videoUrls.splice(index, 1);
    this.playerForm.uploadedVideoUrls = this.playerForm.uploadedVideoUrls.filter((url) => url !== removedUrl);
    if (removedUrl.startsWith('platform-video:')) {
      this.playerForm.removedUploadedVideoUrls.push(removedUrl.substring('platform-video:'.length));
    }
    this.playerForm.videoUrl = this.playerForm.videoUrls[0] || '';
  }

  public loadProfile(): void {
    const user = this.currentUser();
    const role = this.userRole();
    if (!user || !role) return;

    this.isLoading = true;
    this.loadError = '';
    const onLoadError = (): void => {
      this.isLoading = false;
      this.loadError = 'تعذر تحميل بيانات الملف الشخصي. تحقق من الاتصال وحاول مرة أخرى.';
    };

    if (role === 'PLAYER') {
      this.playerService.getMyProfile().subscribe({
        next: (res) => {
          this.isLoading = false;
          if (res.success && res.data) {
            this.playerForm = mapPlayerProfileToForm(res.data, user.fullName);
          }
        },
        error: onLoadError
      });
    } else if (role === 'ACADEMY') {
      this.academyService.getMyProfile().subscribe({
        next: (res) => {
          this.isLoading = false;
          if (res.success && res.data) {
            this.academyForm = mapAcademyProfileToForm(res.data, user.fullName);
          }
        },
        error: onLoadError
      });
    } else if (role === 'CLUB') {
      this.clubService.getMyProfile().subscribe({
        next: (res) => {
          this.isLoading = false;
          if (res.success && res.data) {
            this.clubForm = mapClubProfileToForm(res.data, user.fullName);
          }
        },
        error: onLoadError
      });
    }
  }

  public saveProfile(): void {
    const role = this.userRole();
    if (!role) return;

    this.successMessage = '';
    this.errorMessage = '';

    const validationError =
      role === 'PLAYER'
        ? validatePlayerProfileForm(this.playerForm)
        : role === 'ACADEMY'
          ? validateAcademyProfileForm(this.academyForm)
          : validateClubProfileForm(this.clubForm);

    if (validationError) {
      this.errorMessage = validationError;
      return;
    }

    this.isSaving = true;

    if (role === 'PLAYER') {
      this.savePlayerProfile();
    } else if (role === 'ACADEMY') {
      this.saveAcademyProfile();
    } else if (role === 'CLUB') {
      this.saveClubProfile();
    }
  }

  private savePlayerProfile(): void {
    this.playerService.updateMyProfile({ ...this.playerForm }).subscribe({
      next: (res) => {
        this.isSaving = false;
        if (res.success) {
          this.successMessage = 'تم حفظ بروفايل اللاعب ومؤشرات المهارة بنجاح!';
          this.authService.updateProfileInSession(res.data);
          this.purgeRemovedUploadedVideos();
        }
      },
      error: (err) => this.handleSaveError(err)
    });
  }

  private purgeRemovedUploadedVideos(): void {
    if (this.playerForm.removedUploadedVideoUrls.length === 0) return;
    const keysToDelete = [...this.playerForm.removedUploadedVideoUrls];
    this.playerForm.removedUploadedVideoUrls = [];
    this.playerService.deleteRemovedVideos(keysToDelete).subscribe({
      error: () => {
        this.errorMessage = 'تم حفظ البروفايل، لكن تعذر حذف بعض الفيديوهات القديمة من التخزين.';
      }
    });
  }

  private saveAcademyProfile(): void {
    this.academyService.updateMyProfile({
      ...this.academyForm,
      ageGroups: this.academyForm.ageGroups.split(',').map((value) => value.trim()).filter(Boolean)
    }).subscribe({
      next: (res) => {
        this.isSaving = false;
        if (res.success) {
          this.successMessage = 'تم حفظ بيانات الأكاديمية بنجاح!';
          this.authService.updateProfileInSession(res.data);
        }
      },
      error: (err) => this.handleSaveError(err)
    });
  }

  private saveClubProfile(): void {
    this.clubService.updateMyProfile(this.clubForm).subscribe({
      next: (res) => {
        this.isSaving = false;
        if (res.success) {
          this.successMessage = 'تم حفظ بيانات النادي بنجاح!';
          this.authService.updateProfileInSession(res.data);
        }
      },
      error: (err) => this.handleSaveError(err)
    });
  }

  private handleSaveError(err: { error?: { message?: string } }): void {
    this.isSaving = false;
    this.errorMessage = err.error?.message || 'فشل حفظ البيانات، يرجى المحاولة مجدداً.';
  }
}
