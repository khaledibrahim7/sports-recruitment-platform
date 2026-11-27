export interface ProfilePageMessages {
  pageTitle: string;
  loadUnavailable: string;
  savePlayerSuccess: string;
  saveAcademySuccess: string;
  saveClubSuccess: string;
  saveRejected: string;
  validationNameMin: string;
  validationAgeRange: string;
  validationHeightRange: string;
  validationWeightRange: string;
  validationAcademyName: string;
  validationClubName: string;
  validationWebsiteUrl: string;
  mediaImageValidation: string;
  mediaVideoSizeValidation: string;
  mediaVideoFormatValidation: string;
  mediaVideoLimitReached: string;
  mediaVideoDuplicate: string;
  mediaVideoUrlInvalid: string;
  mediaImageUploadSuccess: string;
  mediaImageUploadFailed: string;
  mediaVideoUploadSuccess: string;
  mediaVideoUploadFailed: string;
  offersLoadUnavailable: string;
  offersUpdateSuccess: string;
  offersUpdateFailed: string;
  watchlistLoadUnavailable: string;
  notificationsUnavailable: string;
}

export const PROFILE_MESSAGES: Record<'ar' | 'en', ProfilePageMessages> = {
  ar: {
    pageTitle: 'لوحة التحكم والملف الشخصي | الكورة لعبتنا',
    loadUnavailable: 'بيانات الملف الشخصي قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    savePlayerSuccess: 'تم حفظ وتحديث ملفك الرياضي ومؤشرات الأداء بنجاح.',
    saveAcademySuccess: 'تم حفظ وتحديث بيانات الأكاديمية المعتمدة بنجاح.',
    saveClubSuccess: 'تم حفظ وتحديث بيانات النادي المعتمدة بنجاح.',
    saveRejected: 'لم يكتمل حفظ التعديلات. يرجى مراجعة الحقول المدخلة والمحاولة مجددًا.',
    validationNameMin: 'يرجى إدخال الاسم الكامل بحيث لا يقل عن 3 أحرف.',
    validationAgeRange: 'يرجى إدخال عمر صحيح بين 6 و 60 عامًا.',
    validationHeightRange: 'يرجى إدخال الطول الصحيح بالسنتيمتر (بين 100 و 230 سم).',
    validationWeightRange: 'يرجى إدخال الوزن الصحيح بالكيلوجرام (بين 30 و 200 كجم).',
    validationAcademyName: 'يرجى إدخال الاسم الرسمي للأكاديمية (حرفان على الأقل).',
    validationClubName: 'يرجى إدخال الاسم الرسمي للنادي (حرفان على الأقل).',
    validationWebsiteUrl: 'يرجى إدخال رابط إلكتروني صحيح للموقع أو الصفحة الرسمية.',
    mediaImageValidation: 'يرجى اختيار ملف صورة معتمد وبحجم مناسب.',
    mediaVideoSizeValidation: 'حجم ملف الفيديو المختار يتجاوز الحد المسموح به.',
    mediaVideoFormatValidation: 'يرجى اختيار ملف فيديو بصيغة معتمدة.',
    mediaVideoLimitReached: 'تم الوصول إلى الحد الأقصى المسموح به لعدد مقاطع الفيديو (3 مقاطع).',
    mediaVideoDuplicate: 'مقطع الفيديو المدخل مضاف بالفعل في ملفك.',
    mediaVideoUrlInvalid: 'يرجى إدخال رابط فيديو أداء صالح ومعتمد.',
    mediaImageUploadSuccess: 'تم تحديث الصورة بنجاح.',
    mediaImageUploadFailed: 'لم يكتمل إرفاق الصورة. يرجى التأكد من سلامة الملف والمحاولة مجددًا.',
    mediaVideoUploadSuccess: 'تم إرفاق مقطع الفيديو بنجاح.',
    mediaVideoUploadFailed: 'لم يكتمل إرفاق مقطع الفيديو. يرجى التأكد من سلامة الملف والمحاولة مجددًا.',
    offersLoadUnavailable: 'قائمة دعوات المعايشة قيد التحديث حاليًا. يرجى المحاولة بعد قليل.',
    offersUpdateSuccess: 'تم تسجيل قرارك بشأن دعوة المعايشة بنجاح.',
    offersUpdateFailed: 'لم يكتمل تحديث حالة الدعوة. يرجى المحاولة مجددًا.',
    watchlistLoadUnavailable: 'قائمة المتابعة قيد التحديث حاليًا. يرجى المحاولة بعد قليل.',
    notificationsUnavailable: 'التنبيهات قيد التحديث حاليًا. يرجى المحاولة بعد قليل.'
  },
  en: {
    pageTitle: 'Dashboard & Profile | ElKora Le3betna',
    loadUnavailable: 'Profile records are currently being updated. Please try again shortly.',
    savePlayerSuccess: 'Your athletic profile and performance metrics have been saved and updated.',
    saveAcademySuccess: 'Official academy profile details have been saved and updated.',
    saveClubSuccess: 'Official club profile details have been saved and updated.',
    saveRejected: 'Changes could not be saved. Please review your entries and try again.',
    validationNameMin: 'Please enter a full name of at least 3 characters.',
    validationAgeRange: 'Please enter a valid age between 6 and 60 years.',
    validationHeightRange: 'Please enter a valid height in centimeters (between 100 and 230 cm).',
    validationWeightRange: 'Please enter a valid weight in kilograms (between 30 and 200 kg).',
    validationAcademyName: 'Please enter the official academy name (at least 2 characters).',
    validationClubName: 'Please enter the official club name (at least 2 characters).',
    validationWebsiteUrl: 'Please enter a valid official website or page URL.',
    mediaImageValidation: 'Please select a valid image file within the permitted size.',
    mediaVideoSizeValidation: 'The selected video file exceeds the maximum allowed size.',
    mediaVideoFormatValidation: 'Please select a video file in a supported format.',
    mediaVideoLimitReached: 'You have reached the maximum limit of 3 performance videos.',
    mediaVideoDuplicate: 'This video link is already included in your profile.',
    mediaVideoUrlInvalid: 'Please enter a valid and supported performance video link.',
    mediaImageUploadSuccess: 'Profile image updated successfully.',
    mediaImageUploadFailed: 'Image attachment could not be completed. Please verify the file and try again.',
    mediaVideoUploadSuccess: 'Performance video attached successfully.',
    mediaVideoUploadFailed: 'Video attachment could not be completed. Please verify the file and try again.',
    offersLoadUnavailable: 'Trial invitations are currently being updated. Please try again shortly.',
    offersUpdateSuccess: 'Your decision on the trial invitation has been recorded.',
    offersUpdateFailed: 'Invitation status could not be updated. Please try again.',
    watchlistLoadUnavailable: 'Watchlist records are currently being updated. Please try again shortly.',
    notificationsUnavailable: 'Notifications are currently being updated. Please try again shortly.'
  }
};
