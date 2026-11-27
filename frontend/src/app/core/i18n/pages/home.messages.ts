export interface HomePageMessages {
  pageTitle: string;
  metaDescription: string;
  partialRefreshNeeded: string;
  defaultUserLabel: string;
}

export const HOME_MESSAGES: Record<'ar' | 'en', HomePageMessages> = {
  ar: {
    pageTitle: 'الكورة لعبتنا | اكتشاف المواهب الرياضية',
    metaDescription: 'منصة تربط لاعبي كرة القدم بالأكاديميات والأندية، مع ملفات فنية وبدنية وفرص معايشة.',
    partialRefreshNeeded: 'بعض البيانات المعروضة قيد التحديث حاليًا. يمكنك إعادة المحاولة بعد لحظات.',
    defaultUserLabel: 'المستخدم'
  },
  en: {
    pageTitle: 'ElKora Le3betna | Sports Talent Discovery Platform',
    metaDescription:
      'National sports platform connecting football players with academies and clubs through verified technical profiles and trial opportunities.',
    partialRefreshNeeded: 'Some displayed records are currently being updated. You may try again shortly.',
    defaultUserLabel: 'Member'
  }
};
