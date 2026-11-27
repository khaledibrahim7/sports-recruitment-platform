import { getActivePageMessages } from '../i18n/i18n.service';

/**
 * Dynamic bilingual Facade over the dedicated per-page message catalogs
 * (`src/app/core/i18n/pages/*.messages.ts`).
 * Automatically resolves every message in the active language ('ar' or 'en').
 */
export const USER_MESSAGES = {
  get AUTH() {
    const auth = getActivePageMessages().auth;
    return {
      REQUIRED_CREDENTIALS: auth.requiredCredentials,
      INVALID_EMAIL: auth.invalidEmail,
      LOGIN_REJECTED: auth.loginRejected,
      SESSION_EXPIRED: auth.sessionExpired,
      FORBIDDEN_ACTION: auth.forbiddenAction,
      REGISTER_INCOMPLETE_ACCOUNT: auth.registerIncompleteAccount,
      REGISTER_NAME_LENGTH: auth.registerNameLength,
      REGISTER_PASSWORD_POLICY: auth.registerPasswordPolicy,
      REGISTER_PASSWORD_MISMATCH: auth.registerPasswordMismatch,
      REGISTER_TERMS_REQUIRED: auth.registerTermsRequired,
      REGISTER_PLAYER_BASIC_REQUIRED: auth.registerPlayerBasicRequired,
      REGISTER_PLAYER_GOAL_REQUIRED: auth.registerPlayerGoalRequired,
      REGISTER_MINOR_GUARDIAN_REQUIRED: auth.registerMinorGuardianRequired,
      REGISTER_GUARDIAN_DISTINCT_EMAIL: auth.registerGuardianDistinctEmail,
      REGISTER_ACADEMY_REQUIRED: auth.registerAcademyRequired,
      REGISTER_CLUB_REQUIRED: auth.registerClubRequired,
      REGISTER_VIDEO_URL_INVALID: auth.registerVideoUrlInvalid,
      REGISTER_SUBMITTED: auth.registerSubmitted,
      REGISTER_REJECTED: auth.registerRejected,
      VERIFY_CHECKING: auth.verifyChecking,
      VERIFY_PROMPT_EMAIL: auth.verifyPromptEmail,
      VERIFY_GUARDIAN_SUCCESS: auth.verifyGuardianSuccess,
      VERIFY_EMAIL_SUCCESS: auth.verifyEmailSuccess,
      VERIFY_LINK_EXPIRED: auth.verifyLinkExpired,
      VERIFY_RESEND_ACCEPTED: auth.verifyResendAccepted,
      VERIFY_RESEND_BUSY: auth.verifyResendBusy
    };
  },
  get CATALOG() {
    const { home, players, academies, clubs } = getActivePageMessages();
    return {
      DATA_REFRESH_NEEDED: home.partialRefreshNeeded,
      HOME_PARTIAL_REFRESH: home.partialRefreshNeeded,
      PLAYERS_UNAVAILABLE: players.playersUnavailable,
      ACADEMIES_UNAVAILABLE: academies.academiesUnavailable,
      CLUBS_UNAVAILABLE: clubs.clubsUnavailable,
      PLAYER_PROFILE_INVALID_LINK: players.publicProfileInvalidLink,
      PLAYER_PROFILE_NOT_FOUND: players.publicProfileNotFound,
      PLAYER_PROFILE_UNAVAILABLE: players.publicProfileUnavailable
    };
  },
  get PROFILE() {
    const profile = getActivePageMessages().profile;
    return {
      LOAD_UNAVAILABLE: profile.loadUnavailable,
      SAVE_PLAYER_SUCCESS: profile.savePlayerSuccess,
      SAVE_ACADEMY_SUCCESS: profile.saveAcademySuccess,
      SAVE_CLUB_SUCCESS: profile.saveClubSuccess,
      SAVE_REJECTED: profile.saveRejected,
      VALIDATION_NAME_MIN: profile.validationNameMin,
      VALIDATION_AGE_RANGE: profile.validationAgeRange,
      VALIDATION_HEIGHT_RANGE: profile.validationHeightRange,
      VALIDATION_WEIGHT_RANGE: profile.validationWeightRange,
      VALIDATION_ACADEMY_NAME: profile.validationAcademyName,
      VALIDATION_CLUB_NAME: profile.validationClubName,
      VALIDATION_WEBSITE_URL: profile.validationWebsiteUrl,
      MEDIA_IMAGE_VALIDATION: profile.mediaImageValidation,
      MEDIA_VIDEO_SIZE_VALIDATION: profile.mediaVideoSizeValidation,
      MEDIA_VIDEO_FORMAT_VALIDATION: profile.mediaVideoFormatValidation,
      MEDIA_VIDEO_LIMIT_REACHED: profile.mediaVideoLimitReached,
      MEDIA_VIDEO_DUPLICATE: profile.mediaVideoDuplicate,
      MEDIA_VIDEO_URL_INVALID: profile.mediaVideoUrlInvalid,
      MEDIA_IMAGE_UPLOAD_SUCCESS: profile.mediaImageUploadSuccess,
      MEDIA_IMAGE_UPLOAD_FAILED: profile.mediaImageUploadFailed,
      MEDIA_VIDEO_UPLOAD_SUCCESS: profile.mediaVideoUploadSuccess,
      MEDIA_VIDEO_UPLOAD_FAILED: profile.mediaVideoUploadFailed,
      OFFERS_LOAD_UNAVAILABLE: profile.offersLoadUnavailable,
      OFFERS_UPDATE_SUCCESS: profile.offersUpdateSuccess,
      OFFERS_UPDATE_FAILED: profile.offersUpdateFailed,
      WATCHLIST_LOAD_UNAVAILABLE: profile.watchlistLoadUnavailable,
      NOTIFICATIONS_UNAVAILABLE: profile.notificationsUnavailable
    };
  },
  get TRIAL_OFFER() {
    const players = getActivePageMessages().players;
    return {
      REQUIRED_FIELDS: players.trialOfferRequiredFields,
      SENT_SUCCESS: players.trialOfferSentSuccess,
      SENT_FAILED: players.trialOfferSentFailed
    };
  },
  get AI_ASSISTANT() {
    const aiChat = getActivePageMessages().aiChat;
    return {
      BUSY_REPLY: aiChat.busyReply
    };
  }
};
