export interface ClubsPageMessages {
  pageTitle: string;
  metaDescription: string;
  clubsUnavailable: string;
}

export const CLUBS_MESSAGES: Record<'ar' | 'en', ClubsPageMessages> = {
  ar: {
    pageTitle: 'الأندية الرياضية المسجلة | الكورة لعبتنا',
    metaDescription: 'تصفح ملفات الأندية الرياضية المسجلة وفرص استكشاف اللاعبين.',
    clubsUnavailable: 'قائمة الأندية قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.'
  },
  en: {
    pageTitle: 'Registered Sports Clubs | ElKora Le3betna',
    metaDescription: 'Explore registered football clubs and active player recruitment opportunities.',
    clubsUnavailable: 'The clubs directory is currently being updated. Please try again shortly.'
  }
};
