export interface AiChatPageMessages {
  assistantName: string;
  assistantSubtitle: string;
  busyReply: string;
  suggestionChips: readonly string[];
}

export const AI_CHAT_MESSAGES: Record<'ar' | 'en', AiChatPageMessages> = {
  ar: {
    assistantName: 'كاشف',
    assistantSubtitle: 'منظومة التحليل والتكشيف الذكي',
    busyReply:
      'أقوم حاليًا بمراجعة وتحديث المؤشرات الفنية المسجلة على المنصة. يرجى إعادة إرسال استفسارك بعد لحظات للحصول على التحليل الدقيق.',
    suggestionChips: [
      'من هو أفضل مهاجم متاح؟',
      'رشح لي لاعب جناح أيسر',
      'حلل لي أداء اللاعبين',
      'ما هي معايير التكشيف المثلى؟',
      'ما عدد اللاعبين المسجلين؟'
    ]
  },
  en: {
    assistantName: 'Kashif',
    assistantSubtitle: 'Intelligent Scouting & Analytics Engine',
    busyReply:
      'I am currently reviewing and updating the technical metrics registered on the platform. Please resend your inquiry in a moment for an accurate analysis.',
    suggestionChips: [
      'Who is the top available striker?',
      'Recommend a left winger',
      'Analyze registered players performance',
      'What are the optimal scouting criteria?',
      'How many players are registered?'
    ]
  }
};
