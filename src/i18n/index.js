import en from './en'
import es from './es'
import ar from './ar'
import km from './km'

export const translations = { en, es, ar, km }

export const languages = [
  { code: 'en', label: 'English', dir: 'ltr', locale: 'en-US' },
  { code: 'km', label: 'ខ្មែរ', dir: 'ltr', locale: 'km-KH' },
  { code: 'es', label: 'Español', dir: 'ltr', locale: 'es-ES' },
  { code: 'ar', label: 'العربية', dir: 'rtl', locale: 'ar-EG' },
]

export const DEFAULT_LANGUAGE = 'en'

export function getLanguageMeta(code) {
  return languages.find((language) => language.code === code) || languages[0]
}
