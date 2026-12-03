import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PackageSearch, Search, SlidersHorizontal, X } from 'lucide-react'
import { categoryFromSlug, fetchClothingProducts } from '../api/fakestore'
import ErrorState from '../components/ErrorState'
import ProductCard from '../components/ProductCard'
import ProductGridSkeleton from '../components/ProductGridSkeleton'
import { useAsyncData } from '../hooks/useAsyncData'
import { useTranslation } from '../i18n/LanguageProvider'

const SORT_KEYS = ['featured', 'priceAsc', 'priceDesc', 'rating', 'name']

const SORT_LABEL_KEYS = {
  featured: 'products.sortFeatured',
  priceAsc: 'products.sortPriceAsc',
  priceDesc: 'products.sortPriceDesc',
  rating: 'products.sortRating',
  name: 'products.sortName',
}

export default function Products() {
  const { t, meta, formatNumber } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()

  const categorySlug = searchParams.get('category') || 'all'
  const sort = searchParams.get('sort') || 'featured'
  const query = searchParams.get('q') || ''

  const [searchInput, setSearchInput] = useState(query)

  const { data, loading, error, reload } = useAsyncData(
    (signal) => fetchClothingProducts(signal),
    [],
  )

  const activeCategory = categoryFromSlug(categorySlug)

  useEffect(() => {
    setSearchInput(query)
  }, [query])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = new URLSearchParams(searchParams)
      const value = searchInput.trim()
      if (value) next.set('q', value)
      else next.delete('q')
      if (next.toString() !== searchParams.toString()) {
        setSearchParams(next, { replace: true })
      }
    }, 300)

    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput])

  function updateParam(key, value) {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all') next.delete(key)
    else next.set(key, value)
    setSearchParams(next, { replace: true })
  }

  function clearFilters() {
    setSearchInput('')
    setSearchParams({}, { replace: true })
  }

  const products = data || []

  const visibleProducts = useMemo(() => {
    let items = products

    if (activeCategory) {
      items = items.filter((product) => product.category === activeCategory)
    }

    if (query) {
      const needle = query.toLowerCase()
      items = items.filter(
        (product) =>
          product.title.toLowerCase().includes(needle) ||
          product.description.toLowerCase().includes(needle),
      )
    }

    const collator = new Intl.Collator(meta.locale)
    const sorted = [...items]

    if (sort === 'priceAsc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'priceDesc') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') sorted.sort((a, b) => b.rating.rate - a.rating.rate)
    else if (sort === 'name') sorted.sort((a, b) => collator.compare(a.title, b.title))
    else sorted.sort((a, b) => b.rating.rate * b.rating.count - a.rating.rate * a.rating.count)

    return sorted
  }, [products, activeCategory, query, sort, meta.locale])

  const categoryOptions = [
    { value: 'all', label: t('products.allCategories') },
    { value: 'mens', label: t('categories.men') },
    { value: 'womens', label: t('categories.women') },
  ]

  const hasFilters = Boolean(query) || categorySlug !== 'all' || sort !== 'featured'

  return (
    <>
      <section className="border-b border-slate-100 bg-slate-50/70">
        <div className="container-page py-10 sm:py-14">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t('products.title')}
          </h1>
          <p className="section-subtitle">{t('products.subtitle')}</p>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="card mb-8 flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center">
          <div className="relative w-full lg:max-w-xs">
            <label className="sr-only" htmlFor="product-search">
              {t('products.searchLabel')}
            </label>
            <Search
              size={16}
              aria-hidden="true"
              className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              id="product-search"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder={t('products.searchPlaceholder')}
              className="field ps-10"
            />
          </div>

          <div className="flex flex-1 flex-wrap items-center gap-2">
            {categoryOptions.map((option) => {
              const active = categorySlug === option.value
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => updateParam('category', option.value)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-brand-600 text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700'
                  }`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={16}
              aria-hidden="true"
              className="hidden text-slate-400 sm:block"
            />
            <label className="sr-only" htmlFor="product-sort">
              {t('products.sortLabel')}
            </label>
            <select
              id="product-sort"
              value={sort}
              onChange={(event) => updateParam('sort', event.target.value)}
              className="field !w-auto py-2.5 pe-8 text-sm"
            >
              {SORT_KEYS.map((key) => (
                <option key={key} value={key}>
                  {t(SORT_LABEL_KEYS[key])}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-slate-600">
            {t('products.results', {
              count: formatNumber(visibleProducts.length),
              total: formatNumber(products.length),
            })}
          </p>
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-brand-800"
            >
              <X size={14} aria-hidden="true" />
              {t('products.clearFilters')}
            </button>
          ) : null}
        </div>

        {error ? (
          <ErrorState onRetry={reload} />
        ) : loading ? (
          <ProductGridSkeleton count={8} />
        ) : visibleProducts.length === 0 ? (
          <div className="card flex flex-col items-center gap-4 px-6 py-16 text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-50 text-brand-600">
              <PackageSearch size={24} aria-hidden="true" />
            </span>
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t('products.emptyTitle')}
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                {t('products.emptyDesc')}
              </p>
            </div>
            <button type="button" onClick={clearFilters} className="btn-secondary">
              {t('products.clearFilters')}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  )

}

