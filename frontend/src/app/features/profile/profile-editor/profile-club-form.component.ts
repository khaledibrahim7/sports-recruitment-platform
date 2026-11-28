import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../../core/i18n/i18n.service';

export interface ClubFormModel {
  clubName: string;
  logoUrl: string;
  cityCountry: string;
  contactPhone: string;
  websiteOrPageUrl: string;
  description: string;
  leagueLevel: string;
  activelyRecruiting: boolean;
}

@Component({
  selector: 'app-profile-club-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'اسم النادي *' : 'Official Club Name *' }}</label>
      <input type="text" [(ngModel)]="form.clubName" name="clubName" required class="form-control" />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'رابط اللوجو / الشعار الرسمي للنادي *' : 'Official Club Crest / Logo *' }}</label>
      <input
        type="text"
        [(ngModel)]="form.logoUrl"
        name="logoUrl"
        [placeholder]="i18n.isRtl() ? 'رابط خارجي اختياري أو ارفع الشعار بالأسفل' : 'Optional image link or upload crest below'"
        class="form-control"
      />
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        (change)="logoUpload.emit($event)"
        class="form-control mt-2"
        [attr.aria-label]="i18n.isRtl() ? 'رفع شعار النادي' : 'Upload club crest'"
      />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'المدينة / الدولة' : 'City & Country' }}</label>
      <input type="text" [(ngModel)]="form.cityCountry" name="cityCountry" class="form-control" />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'رقم هاتف النادي' : 'Club Contact Phone' }}</label>
      <input type="tel" [(ngModel)]="form.contactPhone" name="clubContactPhone" class="form-control" />
    </div>
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'موقع أو صفحة النادي' : 'Official Website or Page URL' }}</label>
      <input type="url" [(ngModel)]="form.websiteOrPageUrl" name="clubWebsite" class="form-control" />
    </div>
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'مستوى الدوري' : 'League / Competition Level' }}</label>
      <input type="text" [(ngModel)]="form.leagueLevel" name="clubLeagueLevel" class="form-control" />
    </div>
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'نبذة عن النادي' : 'Club Overview & Vision' }}</label>
      <textarea [(ngModel)]="form.description" name="clubDescription" class="form-control"></textarea>
    </div>
    <label class="form-check-label mb-3">
      <input type="checkbox" [(ngModel)]="form.activelyRecruiting" name="clubActivelyRecruiting" />
      {{ i18n.isRtl() ? 'النادي يبحث عن لاعبين حالياً' : 'Club is actively recruiting players' }}
    </label>
  `
})
export class ProfileClubFormComponent {
  @Input({ required: true }) form!: ClubFormModel;
  @Output() logoUpload = new EventEmitter<Event>();
  public readonly i18n = inject(I18nService);
}
