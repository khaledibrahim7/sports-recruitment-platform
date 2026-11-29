export interface HomePageMessages {
  pageTitle: string;
  metaDescription: string;
  partialRefreshNeeded: string;
  defaultUserLabel: string;
  tryAgain: string;
  loadingPlatformData: string;
  playersDirectoryBtn: string;
  createAccountBtn: string;
  playerHeroTag: string;
  playerHeroTitleFirst: string;
  playerHeroTitleHighlight: string;
  playerHeroSubtitle: string;
  playerManageProfileBtn: string;
  academyHeroTag: string;
  academyHeroTitleFirst: string;
  academyHeroTitleHighlight: string;
  academyHeroSubtitle: string;
  academyOfficialRecordBtn: string;
  clubHeroTag: string;
  clubHeroTitleFirst: string;
  clubHeroTitleHighlight: string;
  clubHeroSubtitle: string;
  clubProfileBtn: string;
  guestHeroTag: string;
  guestHeroTitleFirst: string;
  guestHeroTitleHighlight: string;
  guestHeroSubtitle: string;
  statPlayersLabel: string;
  statAcademiesLabel: string;
  statClubsLabel: string;
  bentoSectionTitle: string;
  bentoSectionSubtitle: string;
  bentoPlayersBadge: string;
  bentoPlayersTitle: string;
  bentoPlayersDesc: string;
  bentoPlayersTagPositions: string;
  bentoPlayersTagRadar: string;
  bentoPlayersTagVideo: string;
  bentoTrialsBadge: string;
  bentoTrialsTitle: string;
  bentoTrialsDesc: string;
  bentoTrialsBtn: string;
  bentoWatchlistBadge: string;
  bentoWatchlistTitle: string;
  bentoWatchlistDesc: string;
  bentoWatchlistBtn: string;
  bentoInstitutionsBadge: string;
  bentoInstitutionsTitle: string;
  bentoInstitutionsDesc: string;
  bentoInstitutionsTagAcademies: string;
  bentoInstitutionsTagClubs: string;
  bentoInstitutionsBtn: string;
  showcaseTitle: string;
  showcaseSubtitle: string;
  showcaseViewAllBtn: string;
  playerAgePrefix: string;
  playerAgeUnit: string;
  playerDefaultBio: string;
  playerWatchClipsBtn: string;
}

export const HOME_MESSAGES: Record<'ar' | 'en', HomePageMessages> = {
  ar: {
    pageTitle: 'الكورة لعبتنا | منظومة التكشيف واستكشاف المواهب الرياضية',
    metaDescription: 'منصة متخصصة في توثيق السجلات البدنية والفنية للاعبين وتسهيل عمليات التكشيف الفني بين اللاعبين والأكاديميات والأندية.',
    partialRefreshNeeded: 'بعض البيانات المعروضة قيد التحديث حاليًا. يمكنك إعادة المحاولة بعد لحظات.',
    defaultUserLabel: 'المستخدم',
    tryAgain: 'إعادة المحاولة',
    loadingPlatformData: 'جارٍ تحميل بيانات المنصة…',
    playersDirectoryBtn: 'دليل اللاعبين',
    createAccountBtn: 'إنشاء حساب جديد',
    playerHeroTag: 'السجل الفني والبدني للاعب:',
    playerHeroTitleFirst: 'إدارة السيرة الكروية',
    playerHeroTitleHighlight: 'والمقاطع التحليلية',
    playerHeroSubtitle:
      'تحديث المؤشرات البدنية، إضافة المقاطع المهارية والتكتيكية، ومتابعة دعوات المعايشة الواردة من الأندية والأكاديميات.',
    playerManageProfileBtn: 'إدارة الملف الشخصي',
    academyHeroTag: 'لوحة الأكاديمية:',
    academyHeroTitleFirst: 'استكشاف وتقييم',
    academyHeroTitleHighlight: 'العناصر الواعدة',
    academyHeroSubtitle:
      'تصفح السجلات الفنية للاعبين الشبان، معاينة الأداء الراداري، وتنسيق فترات الاختبار والمعايشة الميدانية.',
    academyOfficialRecordBtn: 'السجل الرسمي',
    clubHeroTag: 'منظومة التكشيف الفني:',
    clubHeroTitleFirst: 'منظومة التكشيف',
    clubHeroTitleHighlight: 'والتقييم الميداني',
    clubHeroSubtitle:
      'تصفية العناصر حسب المراكز الأساسية والثانوية، تحليل مؤشرات الأداء، وإرسال طلبات المعايشة الرسمية.',
    clubProfileBtn: 'ملف النادي',
    guestHeroTag: 'المنظومة الرقمية لتكشيف واستكشاف المواهب الرياضية',
    guestHeroTitleFirst: 'الربط المباشر بين',
    guestHeroTitleHighlight: 'اللاعبين والأكاديميات والأندية',
    guestHeroSubtitle:
      'منصة متخصصة في توثيق السجلات البدنية والفنية للاعبين وتسهيل عمليات التكشيف الفني وفق أعلى المعايير.',
    statPlayersLabel: 'لاعب مسجل',
    statAcademiesLabel: 'أكاديمية مسجلة',
    statClubsLabel: 'نادي رياضي',
    bentoSectionTitle: 'منظومة التكشيف والاستكشاف الرياضي',
    bentoSectionSubtitle: 'بنية رقمية متكاملة لربط كافة أطراف المنظومة الرياضية',
    bentoPlayersBadge: 'تصفية متقدمة',
    bentoPlayersTitle: 'دليل اللاعبين والتحليل الفني',
    bentoPlayersDesc:
      'تتيح لك المنظومة تصفية العناصر حسب المراكز الأساسية والثانوية مع التحليل الراداري للقدرات وتصفح المقاطع التحليلية المباشرة.',
    bentoPlayersTagPositions: 'البحث بالمراكز',
    bentoPlayersTagRadar: 'رادار القدرات البدنية',
    bentoPlayersTagVideo: 'مقاطع الفيديو HD',
    bentoTrialsBadge: 'المعايشة الميدانية',
    bentoTrialsTitle: 'طلبات المعايشة الرسمية',
    bentoTrialsDesc:
      'إرسال ومتابعة طلبات الاختبارات الميدانية بين الأندية واللاعبين بنظام إشعارات فوري ومباشر.',
    bentoTrialsBtn: 'إرسال طلب معايشة',
    bentoWatchlistBadge: 'المتابعة الفنية',
    bentoWatchlistTitle: 'قائمة متابعة الكشافين',
    bentoWatchlistDesc:
      'حفظ العناصر المتميزة في قائمة متابعة خاصة بمسؤولي الأندية والأكاديميات لمتابعة تطورهم.',
    bentoWatchlistBtn: 'قائمة المتابعة',
    bentoInstitutionsBadge: 'الشبكة الرياضية',
    bentoInstitutionsTitle: 'دليل الأكاديميات والأندية',
    bentoInstitutionsDesc:
      'تصفح ملفات الأكاديميات والأندية المسجلة للتواصل واستكشاف فرص الاستقطاب.',
    bentoInstitutionsTagAcademies: 'ملفات أكاديميات مسجلة',
    bentoInstitutionsTagClubs: 'ملفات أندية مسجلة',
    bentoInstitutionsBtn: 'تصفح المؤسسات',
    showcaseTitle: 'أحدث العناصر المضافة',
    showcaseSubtitle: 'تصفح السجلات الفنية المضافة حديثًا لفرق التكشيف',
    showcaseViewAllBtn: 'عرض كافة العناصر',
    playerAgePrefix: 'العمر:',
    playerAgeUnit: 'سنة',
    playerDefaultBio: 'سجل بدني وفني مسجل حديثًا في منصة التكشيف.',
    playerWatchClipsBtn: 'المقاطع التحليلية'
  },
  en: {
    pageTitle: 'ElKora Le3betna | National Sports Scouting & Talent Platform',
    metaDescription:
      'National sports platform connecting football players with academies and clubs through verified technical profiles and trial opportunities.',
    partialRefreshNeeded: 'Some displayed records are currently being updated. You may try again shortly.',
    defaultUserLabel: 'Member',
    tryAgain: 'Try Again',
    loadingPlatformData: 'Loading platform data…',
    playersDirectoryBtn: 'Players Directory',
    createAccountBtn: 'Create Account',
    playerHeroTag: 'Player Athletic Record:',
    playerHeroTitleFirst: 'Manage Your Athletic Profile',
    playerHeroTitleHighlight: '& Performance Clips',
    playerHeroSubtitle:
      'Update your physical metrics, attach tactical performance clips, and track trial invitations from clubs and academies.',
    playerManageProfileBtn: 'Manage Profile',
    academyHeroTag: 'Academy Console:',
    academyHeroTitleFirst: 'Discover & Evaluate',
    academyHeroTitleHighlight: 'Promising Talent',
    academyHeroSubtitle:
      'Browse youth technical records, inspect radar performance metrics, and coordinate field trial assessments.',
    academyOfficialRecordBtn: 'Official Record',
    clubHeroTag: 'Club Scouting Console:',
    clubHeroTitleFirst: 'Technical Scouting',
    clubHeroTitleHighlight: '& Field Assessment',
    clubHeroSubtitle:
      'Filter players by primary and secondary positions, analyze performance metrics, and dispatch official trial invitations.',
    clubProfileBtn: 'Club Profile',
    guestHeroTag: 'National Digital Platform for Sports Scouting & Talent Discovery',
    guestHeroTitleFirst: 'Direct Connection Between',
    guestHeroTitleHighlight: 'Players, Academies & Clubs',
    guestHeroSubtitle:
      'Dedicated platform documenting verified physical and technical player records and streamlining official talent recruitment.',
    statPlayersLabel: 'Registered Players',
    statAcademiesLabel: 'Registered Academies',
    statClubsLabel: 'Sports Clubs',
    bentoSectionTitle: 'Sports Scouting & Discovery Ecosystem',
    bentoSectionSubtitle: 'Integrated digital infrastructure connecting all stakeholders of the sports ecosystem',
    bentoPlayersBadge: 'Advanced Filtering',
    bentoPlayersTitle: 'Players Directory & Technical Analytics',
    bentoPlayersDesc:
      'Filter athletes by primary and secondary positions with radar capability analytics and verified performance clips.',
    bentoPlayersTagPositions: 'Position Filtering',
    bentoPlayersTagRadar: 'Capability Radar',
    bentoPlayersTagVideo: 'HD Performance Clips',
    bentoTrialsBadge: 'Field Trials',
    bentoTrialsTitle: 'Official Trial Invitations',
    bentoTrialsDesc:
      'Send and track official field trial invitations between clubs, academies, and players with direct notifications.',
    bentoTrialsBtn: 'Send Trial Invitation',
    bentoWatchlistBadge: 'Scouting Watchlist',
    bentoWatchlistTitle: 'Scouts Watchlist',
    bentoWatchlistDesc:
      'Bookmark standout athletes into a dedicated watchlist for club and academy officials to track development.',
    bentoWatchlistBtn: 'Watchlist',
    bentoInstitutionsBadge: 'Institutions Network',
    bentoInstitutionsTitle: 'Academies & Clubs Directory',
    bentoInstitutionsDesc:
      'Explore verified profiles of registered academies and clubs to connect and discover recruitment opportunities.',
    bentoInstitutionsTagAcademies: 'Verified Academies',
    bentoInstitutionsTagClubs: 'Verified Clubs',
    bentoInstitutionsBtn: 'Browse Institutions',
    showcaseTitle: 'Recently Registered Athletes',
    showcaseSubtitle: 'Browse the latest technical profiles added for scouting teams',
    showcaseViewAllBtn: 'View All Players',
    playerAgePrefix: 'Age:',
    playerAgeUnit: 'yrs',
    playerDefaultBio: 'Newly registered physical and technical record on the scouting platform.',
    playerWatchClipsBtn: 'Performance Clips'
  }
};
