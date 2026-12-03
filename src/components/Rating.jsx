import { Star } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageProvider'

export default function Rating({ value = 0, count, size = 14, showValue = true }) {
  const { t, formatNumber } = useTranslation()
  const rounded = Math.round(value)
  const rate = Number(value).toFixed(1)

  return (
    <div className="flex items-center gap-1.5">
      <div
        className="flex items-center gap-0.5"
        role="img"
        aria-label={t('product.rating', { rate })}
      >
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            aria-hidden="true"
            className={star <= rounded ? 'fill-amber-400 text-amber-400' : 'fill-slate-200 text-slate-200'}
          />
        ))}
      </div>
      {showValue ? (
        <span className="text-xs font-semibold text-slate-700">{formatNumber(rate)}</span>
      ) : null}
      {count != null ? (
        <span className="text-xs text-slate-400">({formatNumber(count)})</span>
      ) : null}
    </div>
  )
}
