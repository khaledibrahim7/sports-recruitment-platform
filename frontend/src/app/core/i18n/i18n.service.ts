import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { ACADEMIES_MESSAGES, AcademiesPageMessages } from './pages/academies.messages';
import { AI_CHAT_MESSAGES, AiChatPageMessages } from './pages/ai-chat.messages';
import { AUTH_MESSAGES, AuthPageMessages } from './pages/auth.messages';
import { CLUBS_MESSAGES, ClubsPageMessages } from './pages/clubs.messages';
import { HOME_MESSAGES, HomePageMessages } from './pages/home.messages';
import { LAYOUT_MESSAGES, LayoutPageMessages } from './pages/layout.messages';
import { PLAYERS_MESSAGES, PlayersPageMessages } from './pages/players.messages';
import { PROFILE_MESSAGES, ProfilePageMessages } from './pages/profile.messages';

export type AppLanguage = 'ar' | 'en';

export interface PlatformPageMessages {
  readonly layout: LayoutPageMessages;
  readonly auth: AuthPageMessages;
  readonly home: HomePageMessages;
  readonly players: PlayersPageMessages;
  readonly academies: AcademiesPageMessages;
  readonly clubs: ClubsPageMessages;
  readonly profile: ProfilePageMessages;
  readonly aiChat: AiChatPageMessages;
}

export const PAGE_MESSAGES_BY_LANG: Record<AppLanguage, PlatformPageMessages> = {
  ar: {
    layout: LAYOUT_MESSAGES.ar,
    auth: AUTH_MESSAGES.ar,
    home: HOME_MESSAGES.ar,
    players: PLAYERS_MESSAGES.ar,
    academies: ACADEMIES_MESSAGES.ar,
    clubs: CLUBS_MESSAGES.ar,
    profile: PROFILE_MESSAGES.ar,
    aiChat: AI_CHAT_MESSAGES.ar
  },
  en: {
    layout: LAYOUT_MESSAGES.en,
    auth: AUTH_MESSAGES.en,
    home: HOME_MESSAGES.en,
    players: PLAYERS_MESSAGES.en,
    academies: ACADEMIES_MESSAGES.en,
    clubs: CLUBS_MESSAGES.en,
    profile: PROFILE_MESSAGES.en,
    aiChat: AI_CHAT_MESSAGES.en
  }
};

const activeLanguageSignal = signal<AppLanguage>('ar');

export function getActiveLanguage(): AppLanguage {
  return activeLanguageSignal();
}

export function getActivePageMessages(): PlatformPageMessages {
  return PAGE_MESSAGES_BY_LANG[activeLanguageSignal()];
}

@Injectable({
  providedIn: 'root'
})
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);

  public readonly lang = activeLanguageSignal.asReadonly();
  public readonly isRtl = computed(() => activeLanguageSignal() === 'ar');
  public readonly pages = computed(() => PAGE_MESSAGES_BY_LANG[activeLanguageSignal()]);

  public setLanguage(lang: AppLanguage): void {
    activeLanguageSignal.set(lang);
    this.applyDocumentDirection(lang);
  }

  public toggleLanguage(): void {
    const nextLang: AppLanguage = activeLanguageSignal() === 'ar' ? 'en' : 'ar';
    this.setLanguage(nextLang);
  }

  private applyDocumentDirection(lang: AppLanguage): void {
    if (!isPlatformBrowser(this.platformId) || !this.document?.documentElement) {
      return;
    }
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const html = this.document.documentElement;
    html.lang = lang;
    html.dir = dir;
    if (this.document.body) {
      this.document.body.dir = dir;
    }
    const layout = LAYOUT_MESSAGES[lang];
    this.document.title = `${layout.brandTitleFirst} ${layout.brandTitleHighlight} — ${layout.brandSubtitle}`;
  }
}
