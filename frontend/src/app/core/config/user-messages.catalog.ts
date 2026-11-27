/**
 * Centralized catalog of all user-facing messages across the platform.
 *
 * Security & Privacy Design Principles (Government-Grade):
 * 1. First-Party Voice: The system speaks directly to the user as a single unified platform.
 *    Never imply that the platform is calling, waiting on, or failing to reach an external service.
 * 2. Zero Technology Fingerprinting: Never mention servers, databases, cloud storage, buckets,
 *    CORS, byte limits (e.g. 72-byte BCrypt), protocols, or third-party providers.
 * 3. Anti-Enumeration: Authentication and verification messages never reveal whether an email
 *    exists, whether a password matched an unverified account, or internal validation schemas.
 */
export const USER_MESSAGES = {
  AUTH: {
    REQUIRED_CREDENTIALS: 'يرجى إدخال البريد الإلكتروني وكلمة المرور للمتابعة.',
    INVALID_EMAIL: 'يرجى إدخال عنوان بريد إلكتروني بصيغة صحيحة.',
    LOGIN_REJECTED:
      'تعذر تسجيل الدخول بالبيانات المدخلة. يرجى التأكد من صحة البريد الإلكتروني وكلمة المرور، أو استكمال تفعيل الحساب إذا كان جديدًا.',
    SESSION_EXPIRED: 'انتهت جلسة العمل الحالية حفاظًا على أمان حسابك. يرجى تسجيل الدخول مجددًا.',
    FORBIDDEN_ACTION: 'هذه الصلاحية غير متاحة لنوع حسابك الحالي.',
    REGISTER_INCOMPLETE_ACCOUNT: 'يرجى استكمال الاسم الكامل والبريد الإلكتروني وكلمة المرور.',
    REGISTER_NAME_LENGTH: 'يرجى إدخال الاسم الكامل بحيث يتكون من 3 إلى 100 حرف.',
    REGISTER_PASSWORD_POLICY: 'يرجى اختيار كلمة مرور قوية لا تقل عن 12 حرفًا وتلتزم بمعايير الأمان المعتمدة.',
    REGISTER_PASSWORD_MISMATCH: 'كلمتا المرور المدخلتان غير متطابقتين.',
    REGISTER_TERMS_REQUIRED: 'يرجى الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة.',
    REGISTER_PLAYER_BASIC_REQUIRED:
      'يرجى استكمال تاريخ الميلاد والجنسية ومحل الإقامة ورقم التواصل والقدم المفضلة للمتابعة.',
    REGISTER_PLAYER_GOAL_REQUIRED: 'يرجى تحديد هدفك الرياضي من الانضمام للمنصة.',
    REGISTER_MINOR_GUARDIAN_REQUIRED:
      'تتطلب حسابات اللاعبين دون 18 عامًا استكمال بيانات ولي الأمر وبريده الإلكتروني والموافقة الرسمية.',
    REGISTER_GUARDIAN_DISTINCT_EMAIL: 'يرجى إدخال بريد إلكتروني مستقل لولي الأمر يختلف عن بريد اللاعب.',
    REGISTER_ACADEMY_REQUIRED: 'يرجى استكمال اسم الأكاديمية ومقرها ورقم التواصل الرسمي للمتابعة.',
    REGISTER_CLUB_REQUIRED: 'يرجى استكمال اسم النادي ومقره ورقم التواصل الرسمي للمتابعة.',
    REGISTER_VIDEO_URL_INVALID: 'يرجى إدخال رابط فيديو أداء صالح ومعتمد.',
    REGISTER_SUBMITTED:
      'تم استلام طلب التسجيل بنجاح. في حال استيفاء البريد الإلكتروني للشروط، ستصلك رسالة التفعيل، كما يتم إرسال طلب موافقة مستقل لولي الأمر للاعبين دون 18 عامًا، وتخضع حسابات الأندية والأكاديميات للمراجعة المعتمدة.',
    REGISTER_REJECTED: 'لم يكتمل إرسال طلب التسجيل. يرجى مراجعة البيانات المدخلة والمحاولة مجددًا.',
    VERIFY_CHECKING: 'جارٍ مراجعة طلب تفعيل الحساب...',
    VERIFY_PROMPT_EMAIL: 'أدخل البريد الإلكتروني المسجل لإرسال رابط تفعيل جديد.',
    VERIFY_GUARDIAN_SUCCESS:
      'تم توثيق موافقة ولي الأمر بنجاح. يمكن تسجيل الدخول فور استكمال تفعيل البريد الإلكتروني للحساب.',
    VERIFY_EMAIL_SUCCESS:
      'تم تفعيل البريد الإلكتروني بنجاح. تخضع حسابات الأندية والأكاديميات للاعتماد الإداري قبل التفعيل الكامل.',
    VERIFY_LINK_EXPIRED:
      'انتهت صلاحية رابط التفعيل أو تم استخدامه مسبقًا. يمكنك طلب رابط تفعيل جديد عبر إدخال بريدك الإلكتروني.',
    VERIFY_RESEND_ACCEPTED:
      'تم استلام طلبك. في حال كان الحساب بحاجة إلى تفعيل، سيتم إرسال رابط جديد إلى البريد الإلكتروني المسجل.',
    VERIFY_RESEND_BUSY: 'يرجى الانتظار قليلًا قبل طلب رابط تفعيل جديد.'
  },
  CATALOG: {
    DATA_REFRESH_NEEDED: 'البيانات المطلوبة قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    HOME_PARTIAL_REFRESH: 'بعض البيانات المعروضة قيد التحديث حاليًا. يمكنك إعادة المحاولة بعد لحظات.',
    PLAYERS_UNAVAILABLE: 'قائمة اللاعبين قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    ACADEMIES_UNAVAILABLE: 'قائمة الأكاديميات قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    CLUBS_UNAVAILABLE: 'قائمة الأندية قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    PLAYER_PROFILE_INVALID_LINK: 'الرابط المطلوب غير مكتمل. يرجى اختيار الملف من دليل اللاعبين.',
    PLAYER_PROFILE_NOT_FOUND: 'الملف المطلوب غير متاح للعرض حاليًا.',
    PLAYER_PROFILE_UNAVAILABLE: 'بيانات الملف الرياضي قيد التحديث حاليًا. يرجى إعادة المحاولة بعد قليل.'
  },
  PROFILE: {
    LOAD_UNAVAILABLE: 'بيانات الملف الشخصي قيد التحديث حاليًا. يرجى إعادة المحاولة بعد لحظات.',
    SAVE_PLAYER_SUCCESS: 'تم حفظ وتحديث ملفك الرياضي ومؤشرات الأداء بنجاح.',
    SAVE_ACADEMY_SUCCESS: 'تم حفظ وتحديث بيانات الأكاديمية المعتمدة بنجاح.',
    SAVE_CLUB_SUCCESS: 'تم حفظ وتحديث بيانات النادي المعتمدة بنجاح.',
    SAVE_REJECTED: 'لم يكتمل حفظ التعديلات. يرجى مراجعة الحقول المدخلة والمحاولة مجددًا.',
    VALIDATION_NAME_MIN: 'يرجى إدخال الاسم الكامل بحيث لا يقل عن 3 أحرف.',
    VALIDATION_AGE_RANGE: 'يرجى إدخال عمر صحيح بين 6 و 60 عامًا.',
    VALIDATION_HEIGHT_RANGE: 'يرجى إدخال الطول الصحيح بالسنتيمتر (بين 100 و 230 سم).',
    VALIDATION_WEIGHT_RANGE: 'يرجى إدخال الوزن الصحيح بالكيلوجرام (بين 30 و 200 كجم).',
    VALIDATION_ACADEMY_NAME: 'يرجى إدخال الاسم الرسمي للأكاديمية (حرفان على الأقل).',
    VALIDATION_CLUB_NAME: 'يرجى إدخال الاسم الرسمي للنادي (حرفان على الأقل).',
    VALIDATION_WEBSITE_URL: 'يرجى إدخال رابط إلكتروني صحيح للموقع أو الصفحة الرسمية.',
    MEDIA_IMAGE_VALIDATION: 'يرجى اختيار ملف صورة معتمد وبحجم مناسب.',
    MEDIA_VIDEO_SIZE_VALIDATION: 'حجم ملف الفيديو المختار يتجاوز الحد المسموح به.',
    MEDIA_VIDEO_FORMAT_VALIDATION: 'يرجى اختيار ملف فيديو بصيغة معتمدة.',
    MEDIA_VIDEO_LIMIT_REACHED: 'تم الوصول إلى الحد الأقصى المسموح به لعدد مقاطع الفيديو (3 مقاطع).',
    MEDIA_VIDEO_DUPLICATE: 'مقطع الفيديو المدخل مضاف بالفعل في ملفك.',
    MEDIA_VIDEO_URL_INVALID: 'يرجى إدخال رابط فيديو أداء صالح ومعتمد.',
    MEDIA_IMAGE_UPLOAD_SUCCESS: 'تم تحديث الصورة بنجاح.',
    MEDIA_IMAGE_UPLOAD_FAILED: 'لم يكتمل إرفاق الصورة. يرجى التأكد من سلامة الملف والمحاولة مجددًا.',
    MEDIA_VIDEO_UPLOAD_SUCCESS: 'تم إرفاق مقطع الفيديو بنجاح.',
    MEDIA_VIDEO_UPLOAD_FAILED: 'لم يكتمل إرفاق مقطع الفيديو. يرجى التأكد من سلامة الملف والمحاولة مجددًا.',
    OFFERS_LOAD_UNAVAILABLE: 'قائمة دعوات المعايشة قيد التحديث حاليًا. يرجى المحاولة بعد قليل.',
    OFFERS_UPDATE_SUCCESS: 'تم تسجيل قرارك بشأن دعوة المعايشة بنجاح.',
    OFFERS_UPDATE_FAILED: 'لم يكتمل تحديث حالة الدعوة. يرجى المحاولة مجددًا.',
    WATCHLIST_LOAD_UNAVAILABLE: 'قائمة المتابعة قيد التحديث حاليًا. يرجى المحاولة بعد قليل.',
    NOTIFICATIONS_UNAVAILABLE: 'التنبيهات قيد التحديث حاليًا. يرجى المحاولة بعد قليل.'
  },
  TRIAL_OFFER: {
    REQUIRED_FIELDS: 'يرجى استكمال تاريخ ومكان المعايشة قبل إرسال الدعوة.',
    SENT_SUCCESS: 'تم تسجيل وإرسال دعوة المعايشة للاعب بنجاح.',
    SENT_FAILED: 'لم يكتمل إرسال دعوة المعايشة. يرجى مراجعة البيانات والمحاولة مجددًا.'
  },
  AI_ASSISTANT: {
    BUSY_REPLY:
      'أقوم حاليًا بمراجعة وتحديث المؤشرات الفنية المسجلة على المنصة. يرجى إعادة إرسال استفسارك بعد لحظات للحصول على التحليل الدقيق.'
  }
} as const;
