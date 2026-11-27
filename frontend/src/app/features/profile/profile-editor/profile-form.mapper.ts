import { USER_MESSAGES } from '../../../core/config/user-messages.catalog';
import { AcademyProfile, ClubProfile, PlayerProfile } from '../../../core/models/models';
import { isValidOptionalHttpUrl } from '../../../core/validators/form-validation.rules';
import { AcademyFormModel } from './profile-academy-form.component';
import { ClubFormModel } from './profile-club-form.component';
import { PlayerFormModel } from './profile-player-form.component';

/**
 * Factory and Data Mapper functions for initializing, hydrating, and validating
 * role-specific profile forms.
 */
export function createDefaultPlayerForm(): PlayerFormModel {
  return {
    fullName: '',
    age: 18,
    birthDate: '',
    nationality: '',
    cityCountry: '',
    currentTeam: '',
    competitionLevel: '',
    playerGoal: '',
    availableForTransfer: false,
    position: 'STRIKER',
    secondaryPositions: [],
    videoUrl: '',
    videoUrls: [],
    uploadedVideoUrls: [],
    removedUploadedVideoUrls: [],
    phone: '',
    bio: '',
    avatarUrl: '',
    heightCm: 175,
    weightKg: 70,
    preferredFoot: 'RIGHT',
    pace: 75,
    shooting: 70,
    passing: 70,
    dribbling: 75,
    defending: 65,
    physicality: 70
  };
}

export function createDefaultAcademyForm(): AcademyFormModel {
  return {
    academyName: '',
    websiteOrPageUrl: '',
    cityCountry: '',
    contactPhone: '',
    logoUrl: '',
    description: '',
    ageGroups: '',
    trainingType: ''
  };
}

export function createDefaultClubForm(): ClubFormModel {
  return {
    clubName: '',
    logoUrl: '',
    cityCountry: '',
    contactPhone: '',
    websiteOrPageUrl: '',
    description: '',
    leagueLevel: '',
    activelyRecruiting: false
  };
}

export function mapPlayerProfileToForm(profile: PlayerProfile, fallbackFullName = ''): PlayerFormModel {
  return {
    fullName: profile.fullName || fallbackFullName || '',
    age: profile.age || 18,
    birthDate: profile.birthDate || '',
    nationality: profile.nationality || '',
    cityCountry: profile.cityCountry || '',
    currentTeam: profile.currentTeam || '',
    competitionLevel: profile.competitionLevel || '',
    playerGoal: profile.playerGoal || '',
    availableForTransfer: profile.availableForTransfer || false,
    position: profile.position || 'STRIKER',
    secondaryPositions: profile.secondaryPositions ? [...profile.secondaryPositions] : [],
    videoUrl: profile.videoUrl || '',
    videoUrls: profile.videoUrls && profile.videoUrls.length > 0
      ? [...profile.videoUrls]
      : (profile.videoUrl ? [profile.videoUrl] : []),
    uploadedVideoUrls: profile.uploadedVideoUrls ? [...profile.uploadedVideoUrls] : [],
    removedUploadedVideoUrls: [],
    phone: profile.phone || '',
    bio: profile.bio || '',
    avatarUrl: profile.avatarUrl || '',
    heightCm: profile.heightCm || 175,
    weightKg: profile.weightKg || 70,
    preferredFoot: profile.preferredFoot || 'RIGHT',
    pace: profile.pace || 75,
    shooting: profile.shooting || 70,
    passing: profile.passing || 70,
    dribbling: profile.dribbling || 75,
    defending: profile.defending || 65,
    physicality: profile.physicality || 70
  };
}

export function mapAcademyProfileToForm(profile: AcademyProfile, fallbackFullName = ''): AcademyFormModel {
  return {
    academyName: profile.academyName || fallbackFullName || '',
    websiteOrPageUrl: profile.websiteOrPageUrl || '',
    cityCountry: profile.cityCountry || '',
    contactPhone: profile.contactPhone || '',
    logoUrl: profile.logoUrl || '',
    description: profile.description || '',
    ageGroups: (profile.ageGroups || []).join(', '),
    trainingType: profile.trainingType || ''
  };
}

export function mapClubProfileToForm(profile: ClubProfile, fallbackFullName = ''): ClubFormModel {
  return {
    clubName: profile.clubName || fallbackFullName || '',
    logoUrl: profile.logoUrl || '',
    cityCountry: profile.cityCountry || '',
    contactPhone: profile.contactPhone || '',
    websiteOrPageUrl: profile.websiteOrPageUrl || '',
    description: profile.description || '',
    leagueLevel: profile.leagueLevel || '',
    activelyRecruiting: profile.activelyRecruiting || false
  };
}

export function validatePlayerProfileForm(form: PlayerFormModel): string | null {
  if (!form.fullName.trim() || form.fullName.trim().length < 3) {
    return USER_MESSAGES.PROFILE.VALIDATION_NAME_MIN;
  }
  if (form.age < 6 || form.age > 60) {
    return USER_MESSAGES.PROFILE.VALIDATION_AGE_RANGE;
  }
  if (form.heightCm && (form.heightCm < 100 || form.heightCm > 230)) {
    return USER_MESSAGES.PROFILE.VALIDATION_HEIGHT_RANGE;
  }
  if (form.weightKg && (form.weightKg < 30 || form.weightKg > 200)) {
    return USER_MESSAGES.PROFILE.VALIDATION_WEIGHT_RANGE;
  }
  return null;
}

export function validateAcademyProfileForm(form: AcademyFormModel): string | null {
  if (!form.academyName.trim() || form.academyName.trim().length < 2) {
    return USER_MESSAGES.PROFILE.VALIDATION_ACADEMY_NAME;
  }
  if (!isValidOptionalHttpUrl(form.websiteOrPageUrl)) {
    return USER_MESSAGES.PROFILE.VALIDATION_WEBSITE_URL;
  }
  return null;
}

export function validateClubProfileForm(form: ClubFormModel): string | null {
  if (!form.clubName.trim() || form.clubName.trim().length < 2) {
    return USER_MESSAGES.PROFILE.VALIDATION_CLUB_NAME;
  }
  if (!isValidOptionalHttpUrl(form.websiteOrPageUrl)) {
    return USER_MESSAGES.PROFILE.VALIDATION_WEBSITE_URL;
  }
  return null;
}
