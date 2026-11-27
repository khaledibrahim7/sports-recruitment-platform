export interface LayoutPageMessages {
  brandTitleFirst: string;
  brandTitleHighlight: string;
  brandSubtitle: string;
  navHome: string;
  navPlayers: string;
  navAcademies: string;
  navClubs: string;
  rolePlayer: string;
  roleAcademy: string;
  roleClub: string;
  roleUser: string;
  manageAccountTitle: string;
  logout: string;
  logoutTitle: string;
  login: string;
  register: string;
  switchLanguageLabel: string;
  switchLanguageAria: string;
  notificationsTitle: string;
  markAllRead: string;
  noNotifications: string;
  retry: string;
}

export const LAYOUT_MESSAGES: Record<'ar' | 'en', LayoutPageMessages> = {
  ar: {
    brandTitleFirst: 'الكورة',
    brandTitleHighlight: 'لعبتنا',
    brandSubtitle: 'منظومة التكشيف واستكشاف المواهب',
    navHome: 'الرئيسية',
    navPlayers: 'دليل اللاعبين',
    navAcademies: 'دليل الأكاديميات',
    navClubs: 'دليل الأندية',
    rolePlayer: 'لاعب',
    roleAcademy: 'أكاديمية',
    roleClub: 'نادي',
    roleUser: 'مستخدم',
    manageAccountTitle: 'إدارة حسابك والملف الشخصي',
    logout: 'تسجيل الخروج',
    logoutTitle: 'تسجيل الخروج من الحساب',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب',
    switchLanguageLabel: 'EN',
    switchLanguageAria: 'Switch language to English',
    notificationsTitle: 'الإشعارات والتنبيهات',
    markAllRead: 'تحديد الكل كمقروء',
    noNotifications: 'لا توجد إشعارات جديدة حاليًا',
    retry: 'إعادة المحاولة'
  },
  en: {
    brandTitleFirst: 'ElKora',
    brandTitleHighlight: 'Le3betna',
    brandSubtitle: 'National Sports Scouting & Talent Platform',
    navHome: 'Home',
    navPlayers: 'Players Directory',
    navAcademies: 'Academies Directory',
    navClubs: 'Clubs Directory',
    rolePlayer: 'Player',
    roleAcademy: 'Academy',
    roleClub: 'Club',
    roleUser: 'Member',
    manageAccountTitle: 'Manage your account and profile',
    logout: 'Sign Out',
    logoutTitle: 'Sign out of your account',
    login: 'Sign In',
    register: 'Create Account',
    switchLanguageLabel: 'عربي',
    switchLanguageAria: 'التبديل إلى اللغة العربية',
    notificationsTitle: 'Notifications & Alerts',
    markAllRead: 'Mark all as read',
    noNotifications: 'No new notifications at the moment',
    retry: 'Try Again'
  }
};
