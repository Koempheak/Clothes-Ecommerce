import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageProvider'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export default function NewsletterForm({ tone = 'light' }) {
  const { t } = useTranslation()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError(t('newsletter.invalid'))
      setStatus('error')
      return
    }
    setError('')
    setStatus('success')
    setEmail('')
  }

  const isDark = tone === 'dark'

  return (
    <div className="w-full max-w-md">
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          {t('newsletter.placeholder')}
        </label>
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status !== 'idle') setStatus('idle')
            setError('')
          }}
          placeholder={t('newsletter.placeholder')}
          aria-invalid={status === 'error'}
          className={`field flex-1 ${
            isDark
              ? 'border-white/25 bg-white/10 text-white placeholder:text-white/60 focus:border-white focus:ring-white/25'
              : ''
          } ${status === 'error' ? 'field-error' : ''}`}
        />
        <button
          type="submit"
          className={`btn whitespace-nowrap ${
            isDark ? 'bg-white text-brand-800 hover:bg-brand-50' : 'bg-brand-600 text-white hover:bg-brand-700'
          }`}
        >
          {t('newsletter.button')}
          <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
        </button>
      </form>

      {status === 'error' ? (
        <p className="mt-2 text-xs font-medium text-red-500" role="alert">
          {error}
        </p>
      ) : null}

      {status === 'success' ? (
        <p
          className={`mt-2 flex items-center gap-1.5 text-xs font-medium ${
            isDark ? 'text-brand-100' : 'text-emerald-600'
          }`}
          role="status"
        >
          <Check size={14} aria-hidden="true" />
          {t('newsletter.success')}
        </p>
      ) : null}

      <p className={`mt-3 text-xs leading-relaxed ${isDark ? 'text-brand-100/80' : 'text-slate-500'}`}>
        {t('newsletter.note')}
      </p>
    </div>
  )
}
