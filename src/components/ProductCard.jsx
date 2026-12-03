import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { categoryLabelKey } from '../api/fakestore'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/LanguageProvider'
import Rating from './Rating'

export default function ProductCard({ product, defaultSize = 'M' }) {
  const { t, formatPrice } = useTranslation()
  const { addItem } = useCart()

  return (
    <article className="card group flex h-full flex-col overflow-hidden transition-shadow duration-300 hover:shadow-card-hover">
      <Link to={`/products/${product.id}`} className="relative block overflow-hidden bg-slate-50">
        <div className="aspect-[4/5]">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
          />
        </div>
        <span className="badge-soft absolute start-3 top-3 shadow-sm">
          {t(categoryLabelKey(product.category))}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2 border-t border-slate-50 p-4">
        <Link
          to={`/products/${product.id}`}
          className="line-clamp-2 text-sm font-semibold leading-snug text-slate-900 transition-colors hover:text-brand-700"
        >
          {product.title}
        </Link>

        <Rating value={product.rating?.rate || 0} count={product.rating?.count} />

        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <span className="text-base font-bold text-slate-900">{formatPrice(product.price)}</span>
          <button
            type="button"
            onClick={() => addItem(product, { size: defaultSize })}
            className="btn-soft !px-3.5 !py-2 text-xs whitespace-nowrap"
            aria-label={`${t('common.addToCart')}: ${product.title}`}
          >
            <Plus size={14} aria-hidden="true" />
            <span className="hidden sm:inline">{t('common.addToCart')}</span>
          </button>
        </div>
      </div>
    </article>
  )
}
