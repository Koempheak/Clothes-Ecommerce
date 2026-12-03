import { AlertTriangle, RefreshCw } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageProvider'

export default function ErrorState({ onRetry }) {
  const { t } = useTranslation()

  return (
    <div className="card flex flex-col items-center gap-4 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-500">
        <AlertTriangle size={24} aria-hidden="true" />
      </span>
      <div>
        <h2 className="font-display text-lg font-bold text-slate-900">{t('common.errorTitle')}</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{t('common.errorDesc')}</p>
      </div>
      <button type="button" onClick={onRetry} className="btn-primary">
        <RefreshCw size={16} aria-hidden="true" />
        {t('common.retry')}
      </button>
    </div>
  )
}
