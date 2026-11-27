export interface PlayersPageMessages {
  directoryPageTitle: string;
  directoryMetaDescription: string;
  playersUnavailable: string;
  publicProfileInvalidLink: string;
  publicProfileNotFound: string;
  publicProfileUnavailable: string;
  publicProfileTitleSuffix: string;
  trialOfferRequiredFields: string;
  trialOfferSentSuccess: string;
  trialOfferSentFailed: string;
}

export const PLAYERS_MESSAGES: Record<'ar' | 'en', PlayersPageMessages> = {
  ar: {
    directoryPageTitle: 'دليل اللاعبين | الكورة لعبتنا',
    directoryMetaDescription: 'ابحث في ملفات اللاعبين المسجلين حسب المركز والعمر والمهارات.',
    playersUnavailable: 'قائمة اللاعبين قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    publicProfileInvalidLink: 'الرابط المطلوب غير مكتمل. يرجى اختيار الملف من دليل اللاعبين.',
    publicProfileNotFound: 'الملف المطلوب غير متاح للعرض حاليًا.',
    publicProfileUnavailable: 'بيانات الملف الرياضي قيد التحديث حاليًا. يرجى إعادة المحاولة بعد قليل.',
    publicProfileTitleSuffix: 'ملف لاعب | الكورة لعبتنا',
    trialOfferRequiredFields: 'يرجى استكمال تاريخ ومكان المعايشة قبل إرسال الدعوة.',
    trialOfferSentSuccess: 'تم تسجيل وإرسال دعوة المعايشة للاعب بنجاح.',
    trialOfferSentFailed: 'لم يكتمل إرسال دعوة المعايشة. يرجى مراجعة البيانات والمحاولة مجددًا.'
  },
  en: {
    directoryPageTitle: 'Players Directory | ElKora Le3betna',
    directoryMetaDescription: 'Browse registered football players by position, age, and technical metrics.',
    playersUnavailable: 'The players directory is currently being updated. Please try again shortly.',
    publicProfileInvalidLink: 'The requested profile link is incomplete. Please select a profile from the players directory.',
    publicProfileNotFound: 'The requested profile is currently unavailable.',
    publicProfileUnavailable: 'Athletic profile data is currently being updated. Please try again shortly.',
    publicProfileTitleSuffix: 'Player Profile | ElKora Le3betna',
    trialOfferRequiredFields: 'Please provide both the trial date and venue location before sending the invitation.',
    trialOfferSentSuccess: 'The trial invitation has been recorded and sent to the player.',
    trialOfferSentFailed: 'The trial invitation could not be sent. Please review the details and try again.'
  }
};
