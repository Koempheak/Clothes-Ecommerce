import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { DEFAULT_LANGUAGE, getLanguageMeta, languages, translations } from './index'

const STORAGE_KEY = 'bluethread.language'

const LanguageContext = createContext(null)

function readStoredLanguage() {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return languages.some((language) => language.code === stored) ? stored : DEFAULT_LANGUAGE
}

function resolve(dictionary, path) {
  return path.split('.').reduce((value, key) => (value == null ? value : value[key]), dictionary)
}

function interpolate(template, vars) {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, key) =>
    vars[key] === undefined || vars[key] === null ? match : String(vars[key]),
  )
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(readStoredLanguage)

  const meta = getLanguageMeta(language)
  const dictionary = translations[language] || translations[DEFAULT_LANGUAGE]
  const fallback = translations[DEFAULT_LANGUAGE]

  useEffect(() => {
    document.documentElement.lang = meta.code
    document.documentElement.dir = meta.dir
    window.localStorage.setItem(STORAGE_KEY, meta.code)
  }, [meta])

  /** Translate a string key, with optional `{placeholder}` interpolation. */
  const t = useCallback(
    (key, vars) => {
      const value = resolve(dictionary, key) ?? resolve(fallback, key)
      if (typeof value !== 'string') return key
      return interpolate(value, vars)
    },
    [dictionary, fallback],
  )

  /** Read a raw value (array or object) from the dictionary. */
  const tm = useCallback(
    (key) => resolve(dictionary, key) ?? resolve(fallback, key) ?? [],
    [dictionary, fallback],
  )

  const formatPrice = useCallback(
    (value) =>
      new Intl.NumberFormat(meta.locale, {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(Number(value) || 0),
    [meta.locale],
  )

  const formatNumber = useCallback(
    (value) => new Intl.NumberFormat(meta.locale).format(Number(value) || 0),
    [meta.locale],
  )

  useEffect(() => {
    document.title = t('meta.title')
    const description = document.querySelector('meta[name="description"]')
    if (description) description.setAttribute('content', t('meta.description'))
  }, [t])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      meta,
      languages,
      dir: meta.dir,
      isRtl: meta.dir === 'rtl',
      t,
      tm,
      formatPrice,
      formatNumber,
    }),
    [language, meta, t, tm, formatPrice, formatNumber],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useTranslation() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useTranslation must be used inside a LanguageProvider')
  return context
}
