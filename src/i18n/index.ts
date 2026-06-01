import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'

// The 12 supported UI languages, mirroring the Mihrab app's coverage.
// Codes follow ISO 639-1; each maps to src/i18n/locales/<code>.json.
export const SUPPORTED_LANGUAGES = [
  'en',
  'ar',
  'ms',
  'id',
  'fr',
  'tr',
  'ur',
  'fa',
  'hi',
  'ru',
  'sw',
  'bn',
] as const

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]

// Languages that render right-to-left. Hindi/Bengali/Russian use their own
// scripts but render LTR, so they stay out of this set.
const RTL_LANGUAGES = new Set<SupportedLanguage>(['ar', 'ur', 'fa'])

export function isRtlLanguage(code: string): boolean {
  return RTL_LANGUAGES.has(code as SupportedLanguage)
}

// Autonyms — each language's own name in its own script. Used by the language
// picker, independent of the active UI language.
export interface LanguageEntry {
  code: SupportedLanguage
  autonym: string
}

export const LANGUAGE_ENTRIES: LanguageEntry[] = [
  { code: 'en', autonym: 'English' },
  { code: 'ar', autonym: 'العربية' },
  { code: 'ms', autonym: 'Bahasa Melayu' },
  { code: 'id', autonym: 'Bahasa Indonesia' },
  { code: 'fr', autonym: 'Français' },
  { code: 'tr', autonym: 'Türkçe' },
  { code: 'ur', autonym: 'اردو' },
  { code: 'fa', autonym: 'فارسی' },
  { code: 'hi', autonym: 'हिन्दी' },
  { code: 'ru', autonym: 'Русский' },
  { code: 'sw', autonym: 'Kiswahili' },
  { code: 'bn', autonym: 'বাংলা' },
]

export const LANG_STORAGE_KEY = 'mihrab_help_lang'

import en from './locales/en.json'
import ar from './locales/ar.json'
import ms from './locales/ms.json'
import id from './locales/id.json'
import fr from './locales/fr.json'
import tr from './locales/tr.json'
import ur from './locales/ur.json'
import fa from './locales/fa.json'
import hi from './locales/hi.json'
import ru from './locales/ru.json'
import sw from './locales/sw.json'
import bn from './locales/bn.json'

const resources = {
  en: { translation: en },
  ar: { translation: ar },
  ms: { translation: ms },
  id: { translation: id },
  fr: { translation: fr },
  tr: { translation: tr },
  ur: { translation: ur },
  fa: { translation: fa },
  hi: { translation: hi },
  ru: { translation: ru },
  sw: { translation: sw },
  bn: { translation: bn },
} as const

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    supportedLngs: SUPPORTED_LANGUAGES,
    nonExplicitSupportedLngs: true,
    detection: {
      order: ['localStorage', 'navigator'],
      lookupLocalStorage: LANG_STORAGE_KEY,
      caches: ['localStorage'],
    },
    interpolation: {
      escapeValue: false,
    },
    returnNull: false,
  })

// Reflect the active language on <html lang> / <html dir>. The browser's
// native bidi handling keys off `dir`, which mirrors the whole layout.
function applyDocumentDirection(lng: string) {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('lang', lng)
  document.documentElement.setAttribute('dir', isRtlLanguage(lng) ? 'rtl' : 'ltr')
}

applyDocumentDirection(i18n.language)
i18n.on('languageChanged', applyDocumentDirection)

export default i18n
