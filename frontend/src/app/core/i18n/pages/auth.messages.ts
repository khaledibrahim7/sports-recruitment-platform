export interface AuthPageMessages {
  loginPageTitle: string;
  registerPageTitle: string;
  verifyPageTitle: string;
  loginHeading: string;
  loginSubtitle: string;
  loginResendActivation: string;
  loginEmailLabel: string;
  loginEmailPlaceholder: string;
  loginPasswordLabel: string;
  loginPasswordPlaceholder: string;
  loginSigningInBtn: string;
  loginSubmitBtn: string;
  loginNoAccountPrompt: string;
  loginCreateAccountLink: string;
  requiredCredentials: string;
  invalidEmail: string;
  loginRejected: string;
  sessionExpired: string;
  forbiddenAction: string;
  registerIncompleteAccount: string;
  registerNameLength: string;
  registerPasswordPolicy: string;
  registerPasswordMismatch: string;
  registerTermsRequired: string;
  registerPlayerBasicRequired: string;
  registerPlayerGoalRequired: string;
  registerMinorGuardianRequired: string;
  registerGuardianDistinctEmail: string;
  registerAcademyRequired: string;
  registerClubRequired: string;
  registerVideoUrlInvalid: string;
  registerSubmitted: string;
  registerRejected: string;
  verifyChecking: string;
  verifyPromptEmail: string;
  verifyGuardianSuccess: string;
  verifyEmailSuccess: string;
  verifyLinkExpired: string;
  verifyResendAccepted: string;
  verifyResendBusy: string;
}

export const AUTH_MESSAGES: Record<'ar' | 'en', AuthPageMessages> = {
  ar: {
    loginPageTitle: 'تسجيل الدخول | الكورة لعبتنا',
    registerPageTitle: 'إنشاء حساب جديد | الكورة لعبتنا',
    verifyPageTitle: 'تأكيد الحساب | الكورة لعبتنا',
    loginHeading: 'تسجيل الدخول',
    loginSubtitle: 'مرحباً بعودتك! ادخل إلى حسابك لمتابعة استكشاف المواهب الرياضية',
    loginResendActivation: 'إعادة إرسال رابط تفعيل الحساب',
    loginEmailLabel: 'البريد الإلكتروني',
    loginEmailPlaceholder: 'example@domain.com',
    loginPasswordLabel: 'كلمة المرور',
    loginPasswordPlaceholder: '••••••••',
    loginSigningInBtn: 'جارٍ تسجيل الدخول...',
    loginSubmitBtn: 'تسجيل الدخول',
    loginNoAccountPrompt: 'ليس لديك حساب بعد؟',
    loginCreateAccountLink: 'إنشاء حساب جديد',
    requiredCredentials: 'يرجى إدخال البريد الإلكتروني وكلمة المرور للمتابعة.',
    invalidEmail: 'يرجى إدخال عنوان بريد إلكتروني بصيغة صحيحة.',
    loginRejected:
      'تعذر تسجيل الدخول بالبيانات المدخلة. يرجى التأكد من صحة البريد الإلكتروني وكلمة المرور، أو استكمال تفعيل الحساب إذا كان جديدًا.',
    sessionExpired: 'انتهت جلسة العمل الحالية حفاظًا على أمان حسابك. يرجى تسجيل الدخول مجددًا.',
    forbiddenAction: 'هذه الصلاحية غير متاحة لنوع حسابك الحالي.',
    registerIncompleteAccount: 'يرجى استكمال الاسم الكامل والبريد الإلكتروني وكلمة المرور.',
    registerNameLength: 'يرجى إدخال الاسم الكامل بحيث يتكون من 3 إلى 100 حرف.',
    registerPasswordPolicy: 'يرجى اختيار كلمة مرور قوية لا تقل عن 12 حرفًا وتلتزم بمعايير الأمان المعتمدة.',
    registerPasswordMismatch: 'كلمتا المرور المدخلتان غير متطابقتين.',
    registerTermsRequired: 'يرجى الموافقة على شروط الاستخدام وسياسة الخصوصية للمتابعة.',
    registerPlayerBasicRequired:
      'يرجى استكمال تاريخ الميلاد والجنسية ومحل الإقامة ورقم التواصل والقدم المفضلة للمتابعة.',
    registerPlayerGoalRequired: 'يرجى تحديد هدفك الرياضي من الانضمام للمنصة.',
    registerMinorGuardianRequired:
      'تتطلب حسابات اللاعبين دون 18 عامًا استكمال بيانات ولي الأمر وبريده الإلكتروني والموافقة الرسمية.',
    registerGuardianDistinctEmail: 'يرجى إدخال بريد إلكتروني مستقل لولي الأمر يختلف عن بريد اللاعب.',
    registerAcademyRequired: 'يرجى استكمال اسم الأكاديمية ومقرها ورقم التواصل الرسمي للمتابعة.',
    registerClubRequired: 'يرجى استكمال اسم النادي ومقره ورقم التواصل الرسمي للمتابعة.',
    registerVideoUrlInvalid: 'يرجى إدخال رابط فيديو أداء صالح ومعتمد.',
    registerSubmitted:
      'تم استلام طلب التسجيل بنجاح. في حال استيفاء البريد الإلكتروني للشروط، ستصلك رسالة التفعيل، كما يتم إرسال طلب موافقة مستقل لولي الأمر للاعبين دون 18 عامًا، وتخضع حسابات الأندية والأكاديميات للمراجعة المعتمدة.',
    registerRejected: 'لم يكتمل إرسال طلب التسجيل. يرجى مراجعة البيانات المدخلة والمحاولة مجددًا.',
    verifyChecking: 'جارٍ مراجعة طلب تفعيل الحساب...',
    verifyPromptEmail: 'أدخل البريد الإلكتروني المسجل لإرسال رابط تفعيل جديد.',
    verifyGuardianSuccess:
      'تم توثيق موافقة ولي الأمر بنجاح. يمكن تسجيل الدخول فور استكمال تفعيل البريد الإلكتروني للحساب.',
    verifyEmailSuccess:
      'تم تفعيل البريد الإلكتروني بنجاح. تخضع حسابات الأندية والأكاديميات للاعتماد الإداري قبل التفعيل الكامل.',
    verifyLinkExpired:
      'انتهت صلاحية رابط التفعيل أو تم استخدامه مسبقًا. يمكنك طلب رابط تفعيل جديد عبر إدخال بريدك الإلكتروني.',
    verifyResendAccepted:
      'تم استلام طلبك. في حال كان الحساب بحاجة إلى تفعيل، سيتم إرسال رابط جديد إلى البريد الإلكتروني المسجل.',
    verifyResendBusy: 'يرجى الانتظار قليلًا قبل طلب رابط تفعيل جديد.'
  },
  en: {
    loginPageTitle: 'Sign In | ElKora Le3betna',
    registerPageTitle: 'Create Account | ElKora Le3betna',
    verifyPageTitle: 'Account Verification | ElKora Le3betna',
    loginHeading: 'Sign In',
    loginSubtitle: 'Welcome back! Sign in to your account to continue sports talent scouting',
    loginResendActivation: 'Request a new account activation link',
    loginEmailLabel: 'Email Address',
    loginEmailPlaceholder: 'example@domain.com',
    loginPasswordLabel: 'Password',
    loginPasswordPlaceholder: '••••••••',
    loginSigningInBtn: 'Signing in...',
    loginSubmitBtn: 'Sign In',
    loginNoAccountPrompt: "Don't have an account yet?",
    loginCreateAccountLink: 'Create Account',
    requiredCredentials: 'Please enter your email address and password to continue.',
    invalidEmail: 'Please enter a valid email address.',
    loginRejected:
      'Unable to sign in with the provided credentials. Please verify your email and password, or complete account activation if newly registered.',
    sessionExpired: 'Your session has ended for your account security. Please sign in again.',
    forbiddenAction: 'This action is not permitted for your current account role.',
    registerIncompleteAccount: 'Please complete your full name, email address, and password.',
    registerNameLength: 'Full name must be between 3 and 100 characters.',
    registerPasswordPolicy: 'Please choose a strong password of at least 12 characters that meets security standards.',
    registerPasswordMismatch: 'The entered passwords do not match.',
    registerTermsRequired: 'Please accept the Terms of Use and Privacy Policy to continue.',
    registerPlayerBasicRequired:
      'Please complete your birth date, nationality, residence location, contact number, and preferred foot.',
    registerPlayerGoalRequired: 'Please select your athletic goal for joining the platform.',
    registerMinorGuardianRequired:
      'Accounts for players under 18 require guardian details, guardian email, and official parental consent.',
    registerGuardianDistinctEmail: 'Please provide a dedicated guardian email distinct from the player email.',
    registerAcademyRequired: 'Please provide the official academy name, location, and contact phone number.',
    registerClubRequired: 'Please provide the official club name, location, and contact phone number.',
    registerVideoUrlInvalid: 'Please enter a valid and supported performance video link.',
    registerSubmitted:
      'Your registration request has been received. If eligible, activation instructions will be sent to your email. Players under 18 will also receive a separate guardian consent request, and organization accounts undergo official review.',
    registerRejected: 'Registration request could not be completed. Please review your details and try again.',
    verifyChecking: 'Reviewing account activation request...',
    verifyPromptEmail: 'Enter your registered email address to request a new activation link.',
    verifyGuardianSuccess:
      'Guardian consent has been verified. Sign-in will be enabled once the player email is also activated.',
    verifyEmailSuccess:
      'Email verified successfully. Club and academy accounts undergo administrative approval prior to full activation.',
    verifyLinkExpired:
      'This activation link has expired or has already been used. You may request a new link using your email address.',
    verifyResendAccepted:
      'Your request has been received. If the account requires activation, a new link will be sent to the registered email.',
    verifyResendBusy: 'Please wait a moment before requesting another activation link.'
  }
};
