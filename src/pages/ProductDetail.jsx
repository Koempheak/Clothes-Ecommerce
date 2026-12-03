import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Truck,
} from 'lucide-react'
import { categoryLabelKey, fetchProduct, fetchRelatedProducts } from '../api/fakestore'
import ErrorState from '../components/ErrorState'
import ProductCard from '../components/ProductCard'
import Rating from '../components/Rating'
import { useCart } from '../context/CartContext'
import { useAsyncData } from '../hooks/useAsyncData'
import { useTranslation } from '../i18n/LanguageProvider'

const shippingIcons = [Truck, RotateCcw, ShieldCheck]

export default function ProductDetail() {
  const { productId } = useParams()
  const { t, tm, formatPrice, formatNumber } = useTranslation()
  const { addItem } = useCart()

  const [size, setSize] = useState('M')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const { data: product, loading, error, reload } = useAsyncData(
    (signal) => fetchProduct(productId, signal),
    [productId],
  )

  const { data: related } = useAsyncData(
    (signal) =>
      product
        ? fetchRelatedProducts(product.category, product.id, 4, signal)
        : Promise.resolve([]),
    [product?.id, product?.category],
  )

  const sizes = tm('product.availableSizes')
  const shipping = tm('product.shipping')

  useEffect(() => {
    setSize('M')
    setQuantity(1)
    setAdded(false)
  }, [productId])

  useEffect(() => {
    if (!added) return undefined
    const timer = window.setTimeout(() => setAdded(false), 2200)
    return () => window.clearTimeout(timer)
  }, [added])

  const breadcrumb = useMemo(
    () => (
      <div className="border-b border-slate-100 bg-slate-50/70">
        <nav
          className="container-page flex items-center gap-2 py-4 text-xs text-slate-500"
          aria-label="Breadcrumb"
        >
          <Link to="/" className="transition-colors hover:text-brand-700">
            {t('nav.home')}
          </Link>
          <ChevronRight size={13} aria-hidden="true" className="rtl:rotate-180" />
          <Link to="/products" className="transition-colors hover:text-brand-700">
            {t('nav.shop')}
          </Link>
          <ChevronRight size={13} aria-hidden="true" className="rtl:rotate-180" />
          <span className="max-w-[16rem] truncate font-medium text-slate-700">
            {product?.title || t('common.loading')}
          </span>
        </nav>
      </div>
    ),
    [product, t],
  )

  if (loading) {
    return (
      <>
        {breadcrumb}
        <section className="container-page grid gap-10 py-10 lg:grid-cols-2 lg:gap-14">
          <div className="skeleton aspect-square rounded-3xl" />
          <div className="space-y-4">
            <div className="skeleton h-4 w-24 rounded-md" />
            <div className="skeleton h-8 w-4/5 rounded-md" />
            <div className="skeleton h-4 w-1/3 rounded-md" />
            <div className="skeleton h-6 w-28 rounded-md" />
            <div className="skeleton h-24 w-full rounded-xl" />
            <div className="skeleton h-12 w-48 rounded-full" />
          </div>
        </section>
      </>
    )
  }

  if (error) {
    return (
      <>
        {breadcrumb}
        <section className="container-page py-14">
          <ErrorState onRetry={reload} />
        </section>
      </>
    )
  }

  if (!product) {
    return (
      <>
        {breadcrumb}
        <section className="container-page py-20 text-center">
          <h1 className="font-display text-2xl font-bold text-slate-900">
            {t('product.notFoundTitle')}
          </h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">{t('product.notFoundDesc')}</p>
          <Link to="/products" className="btn-primary mt-6">
            <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
            {t('common.backToShop')}
          </Link>
        </section>
      </>
    )
  }

  const sizeOptions = Array.isArray(sizes) && sizes.length ? sizes : ['S', 'M', 'L', 'XL']

  return (
    <>
      {breadcrumb}

      <section className="container-page grid gap-10 py-10 lg:grid-cols-2 lg:gap-14 lg:py-14">
        <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-slate-50">
          <div className="aspect-square">
            <img
              src={product.image}
              alt={product.title}
              className="h-full w-full object-contain p-8 sm:p-12"
            />
          </div>
          <span className="badge-soft absolute start-5 top-5 shadow-sm">
            {t(categoryLabelKey(product.category))}
          </span>
        </div>

        <div>
          <p className="eyebrow">{t(categoryLabelKey(product.category))}</p>

          <h1 className="mt-2 font-display text-2xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Rating value={product.rating.rate} count={product.rating.count} size={16} />
            <span className="text-xs text-slate-400">
              {t('product.reviews', { count: formatNumber(product.rating.count) })}
            </span>
          </div>

          <p className="mt-5 font-display text-3xl font-extrabold text-brand-700">
            {formatPrice(product.price)}
          </p>

          <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
            <Check size={14} aria-hidden="true" />
            {t('product.stock')}
          </p>

          <div className="mt-6 border-t border-slate-100 pt-6">
            <h2 className="text-sm font-semibold text-slate-900">{t('product.description')}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.description}</p>
          </div>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-900">{t('product.selectSize')}</span>
              <span className="text-xs text-slate-400">{t('common.size')}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {sizeOptions.map((option) => {
                const active = size === option
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSize(option)}
                    aria-pressed={active}
                    className={`h-11 w-11 rounded-xl border text-sm font-semibold transition-colors ${
                      active
                        ? 'border-brand-600 bg-brand-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700'
                    }`}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">{t('product.sizeNote')}</p>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="inline-flex items-center justify-between rounded-full border border-slate-200 sm:w-32">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-brand-700"
                aria-label={t('common.decrease')}
              >
                <Minus size={15} aria-hidden="true" />
              </button>
              <span className="min-w-6 text-center text-sm font-semibold text-slate-900">
                {formatNumber(quantity)}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(99, value + 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full text-slate-600 transition-colors hover:text-brand-700"
                aria-label={t('common.increase')}
              >
                <Plus size={15} aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addItem(product, { size, quantity })
                setAdded(true)
              }}
              className="btn-primary flex-1"
            >
              {added ? (
                <>
                  <Check size={17} aria-hidden="true" />
                  {t('common.addedToCart')}
                </>
              ) : (
                <>
                  <Plus size={17} aria-hidden="true" />
                  {t('common.addToCart')}
                </>
              )}
            </button>
          </div>

          <ul className="mt-8 space-y-3 rounded-2xl bg-slate-50 p-5">
            {Array.isArray(shipping)
              ? shipping.map((item, index) => {
                  const Icon = shippingIcons[index % shippingIcons.length]
                  return (
                    <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                      <Icon size={17} aria-hidden="true" className="shrink-0 text-brand-600" />
                      {item}
                    </li>
                  )
                })
              : null}
          </ul>

          <Link
            to="/products"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-brand-700"
          >
            <ArrowLeft size={15} aria-hidden="true" className="rtl:rotate-180" />
            {t('common.backToShop')}
          </Link>
        </div>
      </section>

      {related && related.length > 0 ? (
        <section className="container-page pb-16">
          <div className="border-t border-slate-100 pt-10">
            <h2 className="section-title">{t('product.related')}</h2>
            <p className="section-subtitle">{t('product.relatedSubtitle')}</p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  )
}

