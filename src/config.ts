// Application-wide constants and default settings.

export const APP_DEFAULT_PATH = '/';

/** Width of the navigation drawer when expanded and when collapsed to icons. */
export const DRAWER_WIDTH = 264;
export const MINI_DRAWER_WIDTH = 64;

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark'
}

export enum LangCodes {
  en = 'English',
  lv = 'Latvian',
  et = 'Estonian',
  lt = 'Lithuanian',
  fi = 'Finnish',
  sv = 'Swedish'
}

export type I18n = keyof typeof LangCodes;

export interface AppConfig {
  /** CSS font stack used by the theme. */
  fontFamily: string;
  /** Default UI language (the active language is managed by i18next). */
  i18n: I18n;
  /** Default color mode; the user's choice is persisted (see `contexts/ConfigContext`). */
  mode: ThemeMode;
  baseURL: string;
  socketURL: string;
  hCaptchaSiteKey: string;
  refreshTokenInMin: number;
}

const config: AppConfig = {
  fontFamily: `'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`,
  i18n: 'en',
  mode: ThemeMode.LIGHT,
  baseURL: import.meta.env.VITE_APP_BASE_URL ?? '',
  socketURL: import.meta.env.VITE_APP_SOCKET_URL ?? '',
  hCaptchaSiteKey: import.meta.env.VITE_APP_HCAPTCHA_SITEKEY ?? '',
  refreshTokenInMin: 1
};

export default config;
