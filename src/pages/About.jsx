import { Link } from 'react-router-dom'
import { ArrowRight, PenTool, ShieldCheck, Tag } from 'lucide-react'
import { fetchClothingProducts } from '../api/fakestore'
import { useAsyncData } from '../hooks/useAsyncData'
import { useTranslation } from '../i18n/LanguageProvider'

const valueIcons = [PenTool, ShieldCheck, Tag]

export default function About() {
  const { t, tm, formatNumber } = useTranslation()
  const { data } = useAsyncData((signal) => fetchClothingProducts(signal), [])

  const products = data || []
  const values = tm('about.values')
  const story = tm('about.story')
  const stats = tm('about.stats')

  const images = products.slice(0, 2)

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50/80 to-white">
        <div className="container-page grid gap-12 py-14 lg:grid-cols-2 lg:items-center lg:py-20">
          <div className="animate-fade-up">
            <p className="eyebrow">{t('about.eyebrow')}</p>
            <h1 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
              {t('about.title')}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              {t('about.subtitle')}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary px-7">
                {t('about.ctaButton')}
                <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
              <Link to="/contact" className="btn-secondary px-7">
                {t('footer.contactLink')}
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {images.length > 0
              ? images.map((product, index) => (
                  <div
                    key={product.id}
                    className={`overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 ${
                      index === 0 ? 'mt-6' : 'mb-6'
                    }`}
                  >
                    <div className="aspect-[4/5]">
                      <img
                        src={product.image}
                        alt={product.title}
                        loading="lazy"
                        className="h-full w-full object-contain p-6"
                      />
                    </div>
                  </div>
                ))
              : [0, 1].map((index) => (
                  <div key={index} className="skeleton aspect-[4/5] rounded-2xl" />
                ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <h2 className="section-title">{t('about.storyTitle')}</h2>
          <div className="space-y-4">
            {Array.isArray(story)
              ? story.map((paragraph, index) => (
                  <p key={index} className="text-sm leading-relaxed text-slate-600 sm:text-base">
                    {paragraph}
                  </p>
                ))
              : null}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-slate-100 bg-slate-50/70">
        <div className="container-page py-16">
          <h2 className="section-title">{t('about.valuesTitle')}</h2>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {Array.isArray(values)
              ? values.map((value, index) => {
                  const Icon = valueIcons[index % valueIcons.length]
                  return (
                    <div key={value.title} className="card h-full p-6">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.text}</p>
                    </div>
                  )
                })
              : null}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="container-page py-16">
        <div className="grid gap-6 rounded-3xl bg-brand-800 px-6 py-10 text-white sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
          {Array.isArray(stats)
            ? stats.map((item) => (
                <div key={item.label} className="text-center sm:text-start">
                  <p className="font-display text-3xl font-extrabold">{item.value}</p>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-brand-200">
                    {item.label}
                  </p>
                </div>
              ))
            : null}
        </div>
      </section>

      {/* CTA */}
      <section className="container-page pb-4">
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-brand-100 bg-brand-50/60 px-6 py-12 text-center">
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            {t('about.ctaTitle')}
          </h2>
          <p className="max-w-xl text-sm text-slate-600">{t('about.ctaSubtitle')}</p>
          <Link to="/products" className="btn-primary mt-2 px-7">
            {t('about.ctaButton')}
            <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" />
          </Link>
          <p className="text-xs text-slate-400">
            {t('categories.items', { count: formatNumber(products.length) })}
          </p>
        </div>
      </section>
    </>
  )
}
