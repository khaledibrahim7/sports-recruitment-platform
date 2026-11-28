import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { I18nService } from '../../../core/i18n/i18n.service';

export interface AcademyFormModel {
  academyName: string;
  websiteOrPageUrl: string;
  cityCountry: string;
  contactPhone: string;
  logoUrl: string;
  description: string;
  ageGroups: string;
  trainingType: string;
}

@Component({
  selector: 'app-profile-academy-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'اسم الأكاديمية *' : 'Official Academy Name *' }}</label>
      <input type="text" [(ngModel)]="form.academyName" name="academyName" required class="form-control" />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'المقر: المدينة والدولة' : 'Location: City & Country' }}</label>
      <input type="text" [(ngModel)]="form.cityCountry" name="academyCityCountry" class="form-control" />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'رقم هاتف الأكاديمية' : 'Academy Contact Phone' }}</label>
      <input type="tel" [(ngModel)]="form.contactPhone" name="academyContactPhone" class="form-control" />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'رابط صفحة الأكاديمية الرسمية *' : 'Official Website or Page URL *' }}</label>
      <input type="url" [(ngModel)]="form.websiteOrPageUrl" name="websiteOrPageUrl" required class="form-control" />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'رابط اللوجو / الشعار' : 'Academy Logo / Crest' }}</label>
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
        [attr.aria-label]="i18n.isRtl() ? 'رفع شعار الأكاديمية' : 'Upload academy logo'"
      />
    </div>

    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'وصف عن الأكاديمية' : 'Academy Description' }}</label>
      <textarea [(ngModel)]="form.description" name="description" class="form-control"></textarea>
    </div>
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'الفئات العمرية' : 'Accepted Age Groups' }}</label>
      <input
        type="text"
        [(ngModel)]="form.ageGroups"
        name="academyAgeGroups"
        class="form-control"
        [placeholder]="i18n.isRtl() ? 'مثال: U13, U15, U17' : 'e.g. U13, U15, U17'"
      />
    </div>
    <div class="form-group">
      <label>{{ i18n.isRtl() ? 'نوع التدريب' : 'Training Program Type' }}</label>
      <input type="text" [(ngModel)]="form.trainingType" name="academyTrainingType" class="form-control" />
    </div>
  `
})
export class ProfileAcademyFormComponent {
  @Input({ required: true }) form!: AcademyFormModel;
  @Output() logoUpload = new EventEmitter<Event>();
  public readonly i18n = inject(I18nService);
}
