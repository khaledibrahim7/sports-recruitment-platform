import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, switchMap, throwError } from 'rxjs';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { PlayerService, SignedMediaUploadSpec } from '../../../core/services/player.service';

const ALLOWED_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const ALLOWED_VIDEO_EXTENSIONS = ['mp4', 'webm', 'mov', 'm4v', 'ogg'];
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024;

/**
 * Facade applying the Reactive Pipeline Pattern (switchMap) to orchestrate
 * media uploads as a single atomic first-party operation with unified error messaging.
 */
@Injectable({
  providedIn: 'root'
})
export class ProfileMediaUploadFacade {
  private readonly playerService = inject(PlayerService);

  public validateImageFile(file: File): string | null {
    if (
      !ALLOWED_IMAGE_MIME_TYPES.includes(file.type.toLowerCase()) ||
      file.size <= 0 ||
      file.size > MAX_IMAGE_SIZE_BYTES
    ) {
      return USER_MESSAGES.PROFILE.MEDIA_IMAGE_VALIDATION;
    }
    return null;
  }

  public validateVideoFile(file: File, currentVideoCount: number, maxVideos: number): string | null {
    if (file.size <= 0 || file.size > MAX_VIDEO_SIZE_BYTES) {
      return USER_MESSAGES.PROFILE.MEDIA_VIDEO_SIZE_VALIDATION;
    }
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    const hasInvalidMime = Boolean(file.type && !file.type.toLowerCase().startsWith('video/'));
    if (!ALLOWED_VIDEO_EXTENSIONS.includes(extension) || hasInvalidMime) {
      return USER_MESSAGES.PROFILE.MEDIA_VIDEO_FORMAT_VALIDATION;
    }
    if (currentVideoCount >= maxVideos) {
      return USER_MESSAGES.PROFILE.MEDIA_VIDEO_LIMIT_REACHED;
    }
    return null;
  }

  public uploadImage(file: File): Observable<string> {
    return this.executeAtomicUpload(
      file,
      () => this.playerService.createImageUploadUrl(file),
      (key) => this.playerService.confirmImageUpload(key),
      USER_MESSAGES.PROFILE.MEDIA_IMAGE_UPLOAD_FAILED
    );
  }

  public uploadVideo(file: File): Observable<string> {
    return this.executeAtomicUpload(
      file,
      () => this.playerService.createVideoUploadUrl(file),
      (key) => this.playerService.confirmVideoUpload(key),
      USER_MESSAGES.PROFILE.MEDIA_VIDEO_UPLOAD_FAILED
    );
  }

  private executeAtomicUpload(
    file: File,
    createUploadUrl: () => Observable<{ success: boolean; data: SignedMediaUploadSpec }>,
    confirmUpload: (key: string) => Observable<{ success: boolean; data: string }>,
    unifiedErrorMessage: string
  ): Observable<string> {
    return createUploadUrl().pipe(
      switchMap((targetResponse) => {
        const target = targetResponse.data;
        if (!targetResponse.success || !target || file.size <= 0 || file.size > target.maxBytes) {
          return throwError(() => new Error(unifiedErrorMessage));
        }

        return this.playerService.uploadFileToStorage(target.uploadUrl, file, target.contentType).pipe(
          switchMap(() =>
            confirmUpload(target.key).pipe(
              map((confirmation) => {
                if (!confirmation.success || !confirmation.data) {
                  throw new Error(unifiedErrorMessage);
                }
                return confirmation.data;
              })
            )
          )
        );
      }),
      catchError(() => throwError(() => new Error(unifiedErrorMessage)))
    );
  }
}
