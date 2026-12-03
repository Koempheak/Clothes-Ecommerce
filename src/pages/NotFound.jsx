import { Link } from 'react-router-dom'
import { ArrowLeft, SearchX } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageProvider'

export default function NotFound() {
  const { t } = useTranslation()

  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50 text-brand-600">
        <SearchX size={28} aria-hidden="true" />
      </span>
      <p className="mt-6 font-display text-5xl font-extrabold tracking-tight text-brand-700">404</p>
      <h1 className="mt-3 font-display text-2xl font-bold text-slate-900">{t('notFound.title')}</h1>
      <p className="mt-2 max-w-md text-sm text-slate-600">{t('notFound.desc')}</p>
      <Link to="/" className="btn-primary mt-7">
        <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
        {t('notFound.cta')}
      </Link>
    </section>
  )
}
