import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { I18nService } from '../../../core/i18n/i18n.service';
import { Role, TrialOffer } from '../../../core/models/models';

@Component({
  selector: 'app-profile-offers-tab',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  template: `
    <div class="mt-4">
      <h3 class="mb-3 text-gold">
        <i class="fa-solid fa-paper-plane"></i>
        {{ userRole === 'PLAYER'
          ? (i18n.isRtl() ? 'طلبات المعايشة والاختبار الموجهة إليك' : 'Incoming Trial & Assessment Invitations')
          : (i18n.isRtl() ? 'طلبات المعايشة المرسلة للاعبين' : 'Sent Trial Invitations') }}
      </h3>

      @if (userRole === 'PLAYER') {
        @if (myOffers.length === 0) {
          <div class="text-center py-5 text-muted glass-card">
            <i class="fa-solid fa-envelope-open-text fa-3x mb-2 opacity-50"></i>
            <p>{{ i18n.isRtl() ? 'لا توجد دعوات معايشة واردة حتى الآن. استمر في تحديث ملفك الرياضي ومقاطع الأداء.' : 'No trial invitations received yet. Keep your athletic profile and performance clips updated.' }}</p>
          </div>
        } @else {
          <div class="offers-grid">
            @for (offer of myOffers; track offer.id) {
              <div class="glass-card p-3 mb-3 border-emerald">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge" [class.badge-academy]="offer.scoutRole === 'ACADEMY'" [class.badge-club]="offer.scoutRole === 'CLUB'">
                    <i class="fa-solid fa-building"></i> {{ offer.scoutName }} ({{ offer.scoutRole === 'ACADEMY' ? (i18n.isRtl() ? 'أكاديمية' : 'Academy') : (i18n.isRtl() ? 'نادي' : 'Club') }})
                  </span>
                  <span class="badge" [class.bg-warning]="offer.status === 'PENDING'" [class.bg-success]="offer.status === 'ACCEPTED'" [class.bg-danger]="offer.status === 'REJECTED'">
                    {{ offer.status === 'PENDING' ? (i18n.isRtl() ? 'قيد الانتظار' : 'Pending') : (offer.status === 'ACCEPTED' ? (i18n.isRtl() ? 'تم القبول ✅' : 'Accepted ✅') : (i18n.isRtl() ? 'تم الرفض ❌' : 'Declined ❌')) }}
                  </span>
                </div>

                <p class="mb-1 text-sm"><strong>{{ i18n.isRtl() ? 'التاريخ المحدد:' : 'Scheduled Date:' }}</strong> {{ offer.trialDate }}</p>
                <p class="mb-1 text-sm"><strong>{{ i18n.isRtl() ? 'العنوان والمكان:' : 'Location:' }}</strong> {{ offer.location }}</p>
                @if (offer.details) {
                  <p class="text-muted text-xs mt-2 p-2 bg-dark rounded">{{ offer.details }}</p>
                }

                @if (offer.status === 'PENDING') {
                  <div class="d-flex gap-2 mt-3">
                    <button type="button" (click)="statusChange.emit({ offerId: offer.id, status: 'ACCEPTED' })" class="btn btn-primary btn-sm flex-grow-1">
                      <i class="fa-solid fa-check"></i> {{ i18n.isRtl() ? 'قبول الدعوة' : 'Accept Invitation' }}
                    </button>
                    <button type="button" (click)="statusChange.emit({ offerId: offer.id, status: 'REJECTED' })" class="btn btn-outline-danger btn-sm">
                      <i class="fa-solid fa-xmark"></i> {{ i18n.isRtl() ? 'اعتذار' : 'Decline' }}
                    </button>
                  </div>
                }
              </div>
            }
          </div>
        }
      } @else {
        @if (sentOffers.length === 0) {
          <div class="text-center py-5 text-muted glass-card">
            <i class="fa-solid fa-paper-plane fa-3x mb-2 opacity-50"></i>
            <p>{{ i18n.isRtl() ? 'لم يتم إرسال دعوات معايشة للاعبين بعد. تصفح دليل اللاعبين لإرسال دعوات للمواهب.' : 'No trial invitations sent yet. Browse the Players Directory to invite talent.' }}</p>
          </div>
        } @else {
          <div class="offers-grid">
            @for (offer of sentOffers; track offer.id) {
              <div class="glass-card p-3 mb-3">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <strong class="text-emerald"><i class="fa-solid fa-user-ninja"></i> {{ i18n.isRtl() ? 'اللاعب:' : 'Player:' }} {{ offer.playerName }}</strong>
                  <span class="badge" [class.bg-warning]="offer.status === 'PENDING'" [class.bg-success]="offer.status === 'ACCEPTED'" [class.bg-danger]="offer.status === 'REJECTED'">
                    {{ offer.status === 'PENDING' ? (i18n.isRtl() ? 'قيد الانتظار' : 'Pending') : (offer.status === 'ACCEPTED' ? (i18n.isRtl() ? 'تم القبول ✅' : 'Accepted ✅') : (i18n.isRtl() ? 'تم الرفض ❌' : 'Declined ❌')) }}
                  </span>
                </div>
                <p class="mb-1 text-sm"><strong>{{ i18n.isRtl() ? 'تاريخ المعايشة:' : 'Trial Date:' }}</strong> {{ offer.trialDate }}</p>
                <p class="mb-1 text-sm"><strong>{{ i18n.isRtl() ? 'المكان:' : 'Location:' }}</strong> {{ offer.location }}</p>
              </div>
            }
          </div>
        }
      }
    </div>
  `
})
export class ProfileOffersTabComponent {
  @Input() userRole: Role | undefined;
  @Input() myOffers: TrialOffer[] = [];
  @Input() sentOffers: TrialOffer[] = [];
  @Output() statusChange = new EventEmitter<{ offerId: number; status: 'ACCEPTED' | 'REJECTED' }>();
  public readonly i18n = inject(I18nService);
}
