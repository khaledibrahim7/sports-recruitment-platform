export interface AcademiesPageMessages {
  pageTitle: string;
  metaDescription: string;
  academiesUnavailable: string;
}

export const ACADEMIES_MESSAGES: Record<'ar' | 'en', AcademiesPageMessages> = {
  ar: {
    pageTitle: 'الأكاديميات الرياضية المسجلة | الكورة لعبتنا',
    metaDescription: 'تصفح ملفات الأكاديميات الرياضية وبرامجها التدريبية المسجلة على المنصة.',
    academiesUnavailable: 'قائمة الأكاديميات قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.'
  },
  en: {
    pageTitle: 'Registered Sports Academies | ElKora Le3betna',
    metaDescription: 'Explore registered sports academies and training programs on the platform.',
    academiesUnavailable: 'The academies directory is currently being updated. Please try again shortly.'
  }
};
