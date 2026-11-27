import { Component, OnInit, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { I18nService } from '../../../core/i18n/i18n.service';
import { AuthService } from '../../../core/services/auth.service';
import { PlayerPosition, PlayerPositionLabels, Role } from '../../../core/models/models';
import {
  isSupportedExternalVideoUrl,
  isValidEmailAddress,
  isValidPasswordStrength
} from '../../../core/validators/form-validation.rules';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {
  private readonly title = inject(Title);
  public readonly i18n = inject(I18nService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  public selectedRole: Role = 'PLAYER';
  public step = 1;

  // ── Account ──
  public fullName = '';
  public email = '';
  public password = '';
  public confirmPassword = '';
  public acceptTerms = false;
  public guardianName = '';
  public guardianPhone = '';
  public guardianEmail = '';
  public guardianConsent = false;

  // ── PLAYER ──
  public birthDate = '';
  public nationality = '';
  public cityCountry = '';
  public phone = '';
  public position: PlayerPosition = 'STRIKER';
  public secondaryPosition: PlayerPosition | '' = '';
  public preferredFoot: 'RIGHT' | 'LEFT' | 'BOTH' | '' = '';
  public heightCm: number | null = null;
  public weightKg: number | null = null;
  public currentTeam = '';
  public competitionLevel = '';
  public videoUrl = '';
  public bio = '';
  public availableForTransfer = false;
  public playerGoal = '';

  // ── ACADEMY ──
  public organizationName = '';
  public organizationCity = '';
  public organizationPhone = '';
  public organizationWebsite = '';
  public organizationDescription = '';
  public academyAgeGroups: string[] = [];
  public academyTrainingType = '';

  // ── CLUB ──
  public clubLeagueLevel = '';
  public clubWebsite = '';
  public clubDescription = '';
  public clubActivelyRecruiting = false;

  public readonly playerPositions = Object.keys(PlayerPositionLabels) as PlayerPosition[];
  public readonly playerPositionLabels = PlayerPositionLabels;
  public readonly minBirthDate = this.toDateInputValue(new Date(new Date().getFullYear() - 60, 0, 1));
  public readonly maxBirthDate = this.toDateInputValue(new Date());
  public readonly ageGroups = ['U9', 'U11', 'U13', 'U15', 'U17', 'U19', 'سنيور'];

  public isLoading = false;
  public errorMessage = '';
  public successMessage = '';
  public registrationCompleted = false;

  ngOnInit(): void {
    this.title.setTitle(this.i18n.pages().auth.registerPageTitle);
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/profile']);
      return;
    }
    const roleParam = this.route.snapshot.queryParams['role'];
    if (roleParam === 'PLAYER' || roleParam === 'ACADEMY' || roleParam === 'CLUB') {
      this.selectedRole = roleParam;
    }
  }

  public selectRole(role: Role): void {
    this.selectedRole = role;
    this.step = role === 'PLAYER' ? 1 : 2;
    this.errorMessage = '';
    this.successMessage = '';
    this.registrationCompleted = false;
  }

  public toggleAgeGroup(group: string): void {
    const idx = this.academyAgeGroups.indexOf(group);
    if (idx >= 0) {
      this.academyAgeGroups.splice(idx, 1);
    } else {
      this.academyAgeGroups.push(group);
    }
  }

  public isAgeGroupSelected(group: string): boolean {
    return this.academyAgeGroups.includes(group);
  }

  public isMinor(): boolean {
    if (!this.birthDate) return false;
    const birth = new Date(`${this.birthDate}T00:00:00`);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const beforeBirthday =
      today.getMonth() < birth.getMonth() ||
      (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
    if (beforeBirthday) age--;
    return age < 18;
  }

  public goToProfileDetails(): void {
    this.errorMessage = '';
    if (
      this.selectedRole === 'PLAYER' &&
      (!this.birthDate || !this.nationality.trim() || !this.cityCountry.trim() || !this.phone.trim() || !this.preferredFoot)
    ) {
      this.errorMessage = USER_MESSAGES.AUTH.REGISTER_PLAYER_BASIC_REQUIRED;
      return;
    }
    if (this.selectedRole === 'PLAYER' && !this.playerGoal) {
      this.errorMessage = USER_MESSAGES.AUTH.REGISTER_PLAYER_GOAL_REQUIRED;
      return;
    }
    if (this.selectedRole === 'PLAYER' && this.videoUrl.trim() && !isSupportedExternalVideoUrl(this.videoUrl)) {
      this.errorMessage = USER_MESSAGES.AUTH.REGISTER_VIDEO_URL_INVALID;
      return;
    }
    this.step = 2;
  }

  public goToAccountDetails(): void {
    this.step = 1;
    this.errorMessage = '';
  }

  public onSubmit(): void {
    this.errorMessage = '';
    const validationError = this.validateSubmission();
    if (validationError) {
      this.errorMessage = validationError;
      return;
    }

    const payload = this.buildRegistrationPayload();
    this.isLoading = true;
    this.authService.register(payload).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) {
          this.registrationCompleted = true;
          this.successMessage = USER_MESSAGES.AUTH.REGISTER_SUBMITTED;
        }
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = USER_MESSAGES.AUTH.REGISTER_REJECTED;
      }
    });
  }

  private validateSubmission(): string | null {
    const trimmedName = this.fullName.trim();
    const trimmedEmail = this.email.trim();

    if (!trimmedName || !trimmedEmail || !this.password) {
      return USER_MESSAGES.AUTH.REGISTER_INCOMPLETE_ACCOUNT;
    }
    if (trimmedName.length < 3 || trimmedName.length > 100) {
      return USER_MESSAGES.AUTH.REGISTER_NAME_LENGTH;
    }
    if (!isValidEmailAddress(trimmedEmail)) {
      return USER_MESSAGES.AUTH.INVALID_EMAIL;
    }
    if (!isValidPasswordStrength(this.password)) {
      return USER_MESSAGES.AUTH.REGISTER_PASSWORD_POLICY;
    }
    if (this.password !== this.confirmPassword) {
      return USER_MESSAGES.AUTH.REGISTER_PASSWORD_MISMATCH;
    }
    if (!this.acceptTerms) {
      return USER_MESSAGES.AUTH.REGISTER_TERMS_REQUIRED;
    }
    if (
      this.selectedRole === 'PLAYER' &&
      (!this.birthDate || !this.nationality.trim() || !this.cityCountry.trim() || !this.phone.trim() || !this.preferredFoot || !this.position)
    ) {
      this.step = 1;
      return USER_MESSAGES.AUTH.REGISTER_PLAYER_BASIC_REQUIRED;
    }
    if (this.selectedRole === 'PLAYER' && !this.playerGoal) {
      this.step = 1;
      return USER_MESSAGES.AUTH.REGISTER_PLAYER_GOAL_REQUIRED;
    }
    if (
      this.selectedRole === 'PLAYER' &&
      this.isMinor() &&
      (!this.guardianName.trim() || !this.guardianPhone.trim() || !this.guardianEmail.trim() || !this.guardianConsent)
    ) {
      this.step = 1;
      return USER_MESSAGES.AUTH.REGISTER_MINOR_GUARDIAN_REQUIRED;
    }
    if (this.isMinor() && this.guardianEmail.trim().toLowerCase() === trimmedEmail.toLowerCase()) {
      return USER_MESSAGES.AUTH.REGISTER_GUARDIAN_DISTINCT_EMAIL;
    }
    if (
      this.selectedRole !== 'PLAYER' &&
      (!this.organizationName.trim() || !this.organizationCity.trim() || !this.organizationPhone.trim())
    ) {
      return this.selectedRole === 'ACADEMY'
        ? USER_MESSAGES.AUTH.REGISTER_ACADEMY_REQUIRED
        : USER_MESSAGES.AUTH.REGISTER_CLUB_REQUIRED;
    }
    return null;
  }

  private buildRegistrationPayload(): Record<string, unknown> {
    const payload: Record<string, unknown> = {
      email: this.email.trim(),
      password: this.password,
      fullName: this.fullName.trim(),
      role: this.selectedRole,
      termsAccepted: this.acceptTerms
    };

    if (this.selectedRole === 'PLAYER') {
      const minor = this.isMinor();
      const trimmedVideo = this.videoUrl.trim();
      const profile = {
        birthDate: this.birthDate,
        nationality: this.nationality.trim(),
        cityCountry: this.cityCountry.trim(),
        phone: this.phone.trim(),
        position: this.position,
        secondaryPositions: this.secondaryPosition ? [this.secondaryPosition] : [],
        preferredFoot: this.preferredFoot,
        heightCm: this.heightCm,
        weightKg: this.weightKg,
        currentTeam: this.currentTeam.trim() || null,
        competitionLevel: this.competitionLevel || null,
        videoUrl: trimmedVideo || null,
        videoUrls: trimmedVideo ? [trimmedVideo] : [],
        bio: this.bio.trim() || null,
        availableForTransfer: this.availableForTransfer,
        playerGoal: this.playerGoal || null,
        guardianName: minor ? this.guardianName.trim() : null,
        guardianPhone: minor ? this.guardianPhone.trim() : null,
        guardianEmail: minor ? this.guardianEmail.trim() : null,
        guardianConsent: minor ? this.guardianConsent : null
      };
      Object.assign(payload, profile);
      payload['playerProfile'] = profile;
    } else if (this.selectedRole === 'ACADEMY') {
      payload['academyProfile'] = {
        academyName: this.organizationName.trim(),
        cityCountry: this.organizationCity.trim(),
        phone: this.organizationPhone.trim(),
        websiteOrPageUrl: this.organizationWebsite.trim() || null,
        description: this.organizationDescription.trim() || null,
        ageGroups: this.academyAgeGroups,
        trainingType: this.academyTrainingType || null
      };
    } else {
      payload['clubProfile'] = {
        clubName: this.organizationName.trim(),
        cityCountry: this.organizationCity.trim(),
        phone: this.organizationPhone.trim(),
        websiteOrPageUrl: this.clubWebsite.trim() || null,
        description: this.clubDescription.trim() || null,
        leagueLevel: this.clubLeagueLevel || null,
        activelyRecruiting: this.clubActivelyRecruiting
      };
    }

    return payload;
  }

  private toDateInputValue(date: Date): string {
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
}
