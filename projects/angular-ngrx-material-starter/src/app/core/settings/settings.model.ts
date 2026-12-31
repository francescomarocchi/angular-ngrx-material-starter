import type { AppState } from '../core.state';

export const NIGHT_MODE_THEME = 'BLACK-THEME';

export const LANGUAGES = [
  'en',
  'de',
  'sk',
  'fr',
  'es',
  'pt-br',
  'zh-cn',
  'he',
  'ar'
] as const;

export type Language = (typeof LANGUAGES)[number];

export const RTL_LANGUAGES: readonly Language[] = ['he', 'ar'];

export interface SettingsState {
  language: Language;
  theme: string;
  autoNightMode: boolean;
  nightTheme: string;
  stickyHeader: boolean;
  pageAnimations: boolean;
  elementsAnimations: boolean;
  hour: number;
}

export interface State extends AppState {
  settings: SettingsState;
}
