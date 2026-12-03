import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Headphones,
  Quote,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react'
import { fetchClothingProducts } from '../api/fakestore'
import ErrorState from '../components/ErrorState'
import NewsletterForm from '../components/NewsletterForm'
import ProductCard from '../components/ProductCard'
import ProductGridSkeleton from '../components/ProductGridSkeleton'
import SectionHeading from '../components/SectionHeading'
import { useAsyncData } from '../hooks/useAsyncData'
import { useTranslation } from '../i18n/LanguageProvider'

const benefitIcons = [Truck, RotateCcw, ShieldCheck, Headphones]

export default function Home() {
  const { t, tm, formatPrice, formatNumber } = useTranslation()
  const { data, loading, error, reload } = useAsyncData((signal) => fetchClothingProducts(signal), [])

  const products = data || []

  const heroProduct = useMemo(() => {
    if (!products.length) return null
    return [...products].sort((a, b) => b.rating.count - a.rating.count)[0]
  }, [products])

  const featured = useMemo(
    () => [...products].sort((a, b) => b.rating.rate - a.rating.rate).slice(0, 8),
    [products],
  )

  const categories = useMemo(() => {
    const men = products.filter((product) => product.category === "men's clothing")
    const women = products.filter((product) => product.category === "women's clothing")
    return [
      {
        slug: 'mens',
        title: t('categories.men'),
        description: t('categories.menDesc'),
        image: men[0]?.image,
        count: men.length,
        accent: 'from-brand-700/90 to-brand-900/95',
      },
      {
        slug: 'womens',
        title: t('categories.women'),
        description: t('categories.womenDesc'),
        image: women[0]?.image,
        count: women.length,
        accent: 'from-slate-800/85 to-slate-900/95',
      },
    ]
  }, [products, t])

  const benefits = tm('benefits.items')
  const testimonials = tm('testimonials.items')
  const promoPoints = tm('promo.points')
  const stats = tm('hero.stats')

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 via-white to-white">
        <div className="container-page grid gap-12 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div className="animate-fade-up">
            <span className="badge-soft">
              <Sparkles size={14} aria-hidden="true" />
              {t('hero.eyebrow')}
            </span>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {t('hero.title')}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              {t('hero.subtitle')}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/products" className="btn-primary px-7">
                {t('hero.primary')}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
              <Link to="/about" className="btn-secondary px-7">
                {t('hero.secondary')}
              </Link>
            </div>

            {Array.isArray(stats) ? (
              <dl className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-200/70 pt-6">
                {stats.map((item) => (
                  <div key={item.label}>
                    <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      {item.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-extrabold text-slate-900">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>

          <div className="relative pb-8">
            <div className="overflow-hidden rounded-3xl border border-white bg-brand-50 shadow-card">
              <div className="aspect-[4/3] sm:aspect-[5/4]">
                {heroProduct ? (
                  <img
                    src={heroProduct.image}
                    alt={heroProduct.title}
                    className="h-full w-full object-contain p-10 sm:p-14"
                  />
                ) : (
                  <div className="skeleton h-full w-full rounded-none" />
                )}
              </div>
            </div>

            {heroProduct ? (
              <div className="absolute -bottom-1 start-4 w-64 rounded-2xl border border-slate-100 bg-white p-4 shadow-card-hover sm:start-6">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={14}
                      aria-hidden="true"
                      className="fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-brand-700">
                  {t('hero.badgeTitle')}
                </p>
                <p className="mt-1 line-clamp-2 text-sm font-medium text-slate-900">
                  {heroProduct.title}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  {t('hero.badgeText', {
                    rate: formatNumber(heroProduct.rating.rate.toFixed(1)),
                    count: formatNumber(heroProduct.rating.count),
                  })}
                </p>
                <p className="mt-2 text-sm font-bold text-slate-900">
                  {formatPrice(heroProduct.price)}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="container-page pt-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.isArray(benefits)
            ? benefits.map((benefit, index) => {
                const Icon = benefitIcons[index % benefitIcons.length]
                return (
                  <div key={benefit.title} className="card flex items-start gap-3 p-5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon size={19} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">{benefit.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500">{benefit.text}</p>
                    </div>
                  </div>
                )
              })
            : null}
        </div>
      </section>

      {/* Categories */}
      <section className="container-page pt-20">
        <SectionHeading title={t('categories.title')} subtitle={t('categories.subtitle')} />

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {categories.map((category) => (
            <Link
              key={category.slug}
              to={`/products?category=${category.slug}`}
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50"
            >
              <div className="aspect-[16/10] w-full">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-contain p-10 transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="skeleton h-full w-full rounded-none" />
                )}
              </div>

              <div
                className={`absolute inset-x-0 bottom-0 bg-gradient-to-t ${category.accent} p-6 text-white`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
                  {t('categories.items', { count: formatNumber(category.count) })}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold">{category.title}</h3>
                <p className="mt-1 max-w-sm text-sm text-white/85">{category.description}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                  {t('categories.explore')}
                  <ArrowRight size={15} aria-hidden="true" className="rtl:rotate-180" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="container-page pt-20">
        <SectionHeading
          title={t('featured.title')}
          subtitle={t('featured.subtitle')}
          to="/products"
          ctaLabel={t('featured.cta')}
        />

        <div className="mt-8">
          {error ? (
            <ErrorState onRetry={reload} />
          ) : loading ? (
            <ProductGridSkeleton count={4} />
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promo banner */}
      <section className="container-page pt-20">
        <div className="relative overflow-hidden rounded-3xl bg-brand-800 px-6 py-12 text-white sm:px-12">
          <div
            className="pointer-events-none absolute -end-16 -top-20 h-64 w-64 rounded-full bg-brand-500/30 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
                {t('promo.eyebrow')}
              </p>
              <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {t('promo.title')}
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-brand-100">
                {t('promo.subtitle')}
              </p>
              <Link
                to="/products"
                className="btn mt-6 bg-white px-7 text-brand-800 hover:bg-brand-50"
              >
                {t('promo.cta')}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>

            <ul className="grid gap-3 sm:grid-cols-1">
              {Array.isArray(promoPoints)
                ? promoPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium"
                    >
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-brand-700">
                        <Sparkles size={13} aria-hidden="true" />
                      </span>
                      {point}
                    </li>
                  ))
                : null}
            </ul>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-page pt-20">
        <SectionHeading title={t('testimonials.title')} subtitle={t('testimonials.subtitle')} />

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {Array.isArray(testimonials)
            ? testimonials.map((item) => (
                <figure key={item.name} className="card flex h-full flex-col p-6">
                  <Quote size={22} aria-hidden="true" className="text-brand-200" />
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-slate-700">
                    {item.quote}
                  </blockquote>
                  <figcaption className="mt-5 border-t border-slate-100 pt-4">
                    <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.role}</p>
                  </figcaption>
                </figure>
              ))
            : null}
        </div>
      </section>

      {/* Newsletter */}
      <section className="container-page pt-20">
        <div className="grid items-center gap-8 rounded-3xl border border-brand-100 bg-brand-50/60 px-6 py-10 sm:px-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title">{t('newsletter.title')}</h2>
            <p className="section-subtitle">{t('newsletter.subtitle')}</p>
          </div>
          <div className="lg:justify-self-end">
            <NewsletterForm />
          </div>
        </div>
      </section>

    </>
  )
}
