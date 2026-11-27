import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, switchMap, throwError } from 'rxjs';
import { PlayerService, SignedMediaUploadSpec } from '../../../core/services/player.service';

const ALLOWED_IMAGE_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
const ALLOWED_VIDEO_EXTENSIONS = ['mp4', 'webm', 'mov', 'm4v', 'ogg'];
const MAX_IMAGE_SIZE_BYTES = 10 * 1024 * 1024;
const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024;

/**
 * Facade applying the Reactive Pipeline Pattern (switchMap) to orchestrate
 * 3-step cloud storage media uploads (presign -> direct upload -> confirm)
 * without nested subscription callbacks.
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
      return 'الصيغ المدعومة JPG وPNG وWebP وAVIF، وبحجم أقصى 10 ميجابايت.';
    }
    return null;
  }

  public validateVideoFile(file: File, currentVideoCount: number, maxVideos: number): string | null {
    if (file.size <= 0 || file.size > MAX_VIDEO_SIZE_BYTES) {
      return 'الحد الأقصى لحجم الفيديو 100 ميجابايت.';
    }
    const extension = file.name.split('.').pop()?.toLowerCase() || '';
    const hasInvalidMime = Boolean(file.type && !file.type.toLowerCase().startsWith('video/'));
    if (!ALLOWED_VIDEO_EXTENSIONS.includes(extension) || hasInvalidMime) {
      return 'الصيغ المدعومة: MP4 وWebM وMOV وM4V وOGG.';
    }
    if (currentVideoCount >= maxVideos) {
      return `وصلت للحد الأقصى وهو ${maxVideos} فيديوهات.`;
    }
    return null;
  }

  public uploadImage(file: File): Observable<string> {
    return this.executeThreeStepUpload(
      file,
      () => this.playerService.createImageUploadUrl(file),
      (key) => this.playerService.confirmImageUpload(key),
      {
        prepareError: 'تعذر تجهيز رابط رفع الصورة.',
        sizeExceededError: 'تعذر تجهيز رفع الصورة أو تجاوزت الحجم المسموح.',
        storageError: 'تعذر رفع الصورة إلى التخزين. تحقق من إعداد CORS للحاوية.',
        confirmError: 'تم رفع الصورة لكن تعذر تأكيدها.'
      }
    );
  }

  public uploadVideo(file: File): Observable<string> {
    return this.executeThreeStepUpload(
      file,
      () => this.playerService.createVideoUploadUrl(file),
      (key) => this.playerService.confirmVideoUpload(key),
      {
        prepareError: 'تعذر تجهيز رفع الفيديو. تحقق من إعداد التخزين السحابي.',
        sizeExceededError: 'حجم الفيديو يتجاوز الحد المسموح به (100 ميجابايت).',
        storageError: 'تعذر إرسال الملف إلى التخزين. تحقق من إعداد CORS للحاوية.',
        confirmError: 'تم رفع الملف لكن تعذر تأكيده. أعد المحاولة بعد تحديث الصفحة.'
      }
    );
  }

  private executeThreeStepUpload(
    file: File,
    createUploadUrl: () => Observable<{ success: boolean; data: SignedMediaUploadSpec }>,
    confirmUpload: (key: string) => Observable<{ success: boolean; data: string }>,
    messages: {
      prepareError: string;
      sizeExceededError: string;
      storageError: string;
      confirmError: string;
    }
  ): Observable<string> {
    return createUploadUrl().pipe(
      catchError((err) =>
        throwError(() => new Error(err?.error?.message || messages.prepareError))
      ),
      switchMap((targetResponse) => {
        const target = targetResponse.data;
        if (!targetResponse.success || !target || file.size <= 0 || file.size > target.maxBytes) {
          return throwError(() => new Error(messages.sizeExceededError));
        }

        return this.playerService.uploadFileToStorage(target.uploadUrl, file, target.contentType).pipe(
          catchError((err) =>
            throwError(() => new Error(err?.error?.message || messages.storageError))
          ),
          switchMap(() =>
            confirmUpload(target.key).pipe(
              catchError(() => throwError(() => new Error(messages.confirmError))),
              map((confirmation) => {
                if (!confirmation.success || !confirmation.data) {
                  throw new Error(messages.confirmError);
                }
                return confirmation.data;
              })
            )
          )
        );
      })
    );
  }
}
