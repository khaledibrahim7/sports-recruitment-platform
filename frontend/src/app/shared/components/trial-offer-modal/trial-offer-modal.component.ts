import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  HostListener,
  Input,
  Output,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { I18nService } from '../../../core/i18n/i18n.service';
import { TrialOfferService } from '../../../core/services/trial-offer.service';

@Component({
  selector: 'app-trial-offer-modal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (isOpen) {
      <div class="modal-backdrop" (click)="onClose()">
        <div class="modal-card glass-card p-4" role="dialog" aria-modal="true" aria-labelledby="trial-modal-title" (click)="$event.stopPropagation()">
          <div class="modal-header d-flex justify-content-between align-items-center mb-3">
            <h3 class="m-0" id="trial-modal-title">
              <i class="fa-solid fa-paper-plane text-primary"></i>
              {{ i18n.isRtl() ? 'إرسال دعوة معايشة / اختبار للاعب' : 'Send Trial / Assessment Invitation' }}
            </h3>
            <button type="button" (click)="onClose()" class="btn-close-modal" [attr.aria-label]="i18n.isRtl() ? 'إغلاق نافذة دعوة المعايشة' : 'Close trial invitation dialog'">&times;</button>
          </div>

          <p class="text-muted text-sm mb-3">
            {{ i18n.isRtl() ? 'اللاعب المستهدف:' : 'Target Player:' }} <strong>{{ playerName }}</strong>
          </p>

          @if (successMessage) {
            <div class="alert alert-success py-2 px-3 mb-3 text-sm" role="status">
              <i class="fa-solid fa-circle-check"></i> {{ successMessage }}
            </div>
          }

          @if (errorMessage) {
            <div class="alert alert-danger py-2 px-3 mb-3 text-sm" role="alert">
              <i class="fa-solid fa-circle-exclamation"></i> {{ errorMessage }}
            </div>
          }

          <form (ngSubmit)="sendOffer()">
            <div class="form-group">
              <label for="trialDateInput">{{ i18n.isRtl() ? 'تاريخ المعايشة / الاختبار *' : 'Trial / Assessment Date *' }}</label>
              <input id="trialDateInput" type="date" [(ngModel)]="trialDate" name="trialDate" required class="form-control" />
            </div>

            <div class="form-group">
              <label for="trialLocationInput">{{ i18n.isRtl() ? 'مكان وشبكة الملاعب (العنوان) *' : 'Venue & Stadium Location *' }}</label>
              <input
                id="trialLocationInput"
                type="text"
                [(ngModel)]="location"
                name="location"
                [placeholder]="i18n.isRtl() ? 'مثال: ملاعب النادي - القاهرة - التجمع الخامس' : 'e.g. Club Training Grounds - Cairo'"
                required
                class="form-control"
              />
            </div>

            <div class="form-group">
              <label for="trialDetailsInput">{{ i18n.isRtl() ? 'تفاصيل ودعوة المتابعة (اختياري)' : 'Additional Instructions (Optional)' }}</label>
              <textarea
                id="trialDetailsInput"
                [(ngModel)]="details"
                name="details"
                [placeholder]="i18n.isRtl() ? 'أدخل تفاصيل الحضور، وقت الحضور، أو الملاحظات المطلوبة للاعب...' : 'Attendance time, required gear, or notes...'"
                class="form-control"
              ></textarea>
            </div>

            <div class="d-flex gap-2 mt-4">
              <button type="submit" [disabled]="isSubmitting" class="btn btn-primary w-100">
                @if (isSubmitting) {
                  <i class="fa-solid fa-spinner fa-spin"></i> {{ i18n.isRtl() ? 'جاري الإرسال...' : 'Sending...' }}
                } @else {
                  <i class="fa-solid fa-paper-plane"></i> {{ i18n.isRtl() ? 'إرسال الدعوة الآن' : 'Send Invitation' }}
                }
              </button>
              <button type="button" (click)="onClose()" class="btn btn-outline">{{ i18n.isRtl() ? 'إلغاء' : 'Cancel' }}</button>
            </div>
          </form>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.75);
      backdrop-filter: blur(8px);
      z-index: 1100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1rem;
    }
    .modal-card {
      width: 100%;
      max-width: 500px;
      border-radius: var(--radius-md);
      background: rgba(19, 27, 46, 0.95);
      border: 1px solid var(--border-glow);
    }
    .btn-close-modal {
      background: transparent;
      border: none;
      color: var(--text-muted);
      font-size: 1.8rem;
      cursor: pointer;
      line-height: 1;

      &:hover {
        color: #ffffff;
      }
    }
  `]
})
export class TrialOfferModalComponent {
  @Input() isOpen = false;
  @Input() playerId: number | null = null;
  @Input() playerName = '';
  @Output() close = new EventEmitter<void>();

  public trialDate = '';
  public location = '';
  public details = '';

  private readonly trialOfferService = inject(TrialOfferService);
  private readonly cdr = inject(ChangeDetectorRef);
  public readonly i18n = inject(I18nService);
  public isSubmitting = false;
  public successMessage = '';
  public errorMessage = '';

  @HostListener('document:keydown.escape')
  public handleEscape(): void {
    if (this.isOpen) {
      this.onClose();
    }
  }

  public sendOffer(): void {
    if (!this.playerId || !this.trialDate || !this.location.trim()) {
      this.errorMessage = USER_MESSAGES.TRIAL_OFFER.REQUIRED_FIELDS;
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';
    this.cdr.markForCheck();

    this.trialOfferService.sendOffer(this.playerId, this.trialDate, this.location.trim(), this.details.trim()).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        if (res.success) {
          this.successMessage = USER_MESSAGES.TRIAL_OFFER.SENT_SUCCESS;
          this.cdr.markForCheck();
          setTimeout(() => {
            this.onClose();
          }, 1500);
        }
      },
      error: () => {
        this.isSubmitting = false;
        this.errorMessage = USER_MESSAGES.TRIAL_OFFER.SENT_FAILED;
        this.cdr.markForCheck();
      }
    });
  }

  public onClose(): void {
    this.trialDate = '';
    this.location = '';
    this.details = '';
    this.successMessage = '';
    this.errorMessage = '';
    this.close.emit();
  }
}
