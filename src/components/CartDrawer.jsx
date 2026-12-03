import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/LanguageProvider'
import { categoryLabelKey } from '../api/fakestore'

export default function CartDrawer() {
  const { isOpen, closeCart, items, count, subtotal, updateQuantity, removeItem } = useCart()
  const { t, formatPrice, formatNumber } = useTranslation()

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKey(event) {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', handleKey)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, closeCart])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-[60]">
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={closeCart}
        aria-label={t('common.close')}
        tabIndex={-1}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t('cart.title')}
        className="animate-drawer absolute inset-y-0 end-0 flex w-full max-w-md flex-col bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">{t('cart.title')}</h2>
            <p className="text-xs text-slate-500">
              {count === 1
                ? t('cart.itemSingular')
                : t('cart.itemCount', { count: formatNumber(count) })}
            </p>
          </div>
          <button type="button" onClick={closeCart} className="icon-btn" aria-label={t('common.close')}>
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <ShoppingBag size={24} aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-slate-900">{t('cart.empty')}</p>
              <p className="mt-1 text-sm text-slate-500">{t('cart.emptyDesc')}</p>
            </div>
            <Link to="/products" onClick={closeCart} className="btn-primary">
              {t('common.shopNow')}
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-slate-100 overflow-y-auto px-5">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4">
                  <Link
                    to={`/products/${item.id}`}
                    onClick={closeCart}
                    className="h-20 w-16 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-slate-50"
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-contain p-1.5"
                      loading="lazy"
                    />
                  </Link>

                  <div className="min-w-0 flex-1">
                    <Link
                      to={`/products/${item.id}`}
                      onClick={closeCart}
                      className="line-clamp-2 text-sm font-medium text-slate-900 hover:text-brand-700"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {t(categoryLabelKey(item.category))} / {t('common.size')} {item.size}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center rounded-full border border-slate-200">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:text-brand-700"
                          aria-label={t('common.decrease')}
                        >
                          <Minus size={13} aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold text-slate-900">
                          {formatNumber(item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:text-brand-700"
                          aria-label={t('common.increase')}
                        >
                          <Plus size={13} aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-sm font-semibold text-slate-900">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-slate-400 transition-colors hover:text-red-500"
                          aria-label={t('common.remove')}
                        >
                          <Trash2 size={15} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <footer className="border-t border-slate-100 px-5 py-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-slate-600">{t('cart.subtotal')}</span>
                <span className="font-display text-lg font-bold text-slate-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">{t('cart.shippingNote')}</p>

              <button type="button" className="btn-primary mt-4 w-full">
                {t('cart.checkout')}
              </button>
              <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500">
                {t('cart.demoNote')}
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-2 w-full py-2 text-sm font-medium text-brand-700 hover:text-brand-800"
              >
                {t('cart.continueShopping')}
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  )
}
