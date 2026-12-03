import { useState } from 'react'
import { Check, ChevronDown, Clock, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageProvider'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const { t, tm } = useTranslation()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const faqs = tm('contact.faq')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
    if (sent) setSent(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = {}
    if (!form.name.trim()) nextErrors.name = t('contact.errorName')
    if (!form.email.trim()) nextErrors.email = t('contact.errorEmail')
    else if (!EMAIL_PATTERN.test(form.email.trim()))
      nextErrors.email = t('contact.errorEmailInvalid')
    if (!form.subject.trim()) nextErrors.subject = t('contact.errorSubject')
    if (!form.message.trim()) nextErrors.message = t('contact.errorMessage')
    else if (form.message.trim().length < 10)
      nextErrors.message = t('contact.errorMessageShort')

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSent(true)
    setForm(EMPTY_FORM)
  }

  const info = [
    {
      Icon: Mail,
      label: t('contact.emailLabel'),
      value: t('contact.emailValue'),
      href: 'mailto:hello@bluethread.com',
    },
    {
      Icon: Phone,
      label: t('contact.phoneLabel'),
      value: t('contact.phoneValue'),
      href: 'tel:+15550134477',
    },
    { Icon: MapPin, label: t('contact.addressLabel'), value: t('contact.addressValue') },
    { Icon: Clock, label: t('contact.hoursLabel'), value: t('contact.hoursValue') },
  ]

  return (
    <>
      <section className="border-b border-slate-100 bg-slate-50/70">
        <div className="container-page py-10 sm:py-14">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t('contact.title')}
          </h1>
          <p className="section-subtitle">{t('contact.subtitle')}</p>
        </div>
      </section>

      <section className="container-page py-12">
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="card p-6 sm:p-8 lg:col-span-3">
            <h2 className="font-display text-xl font-bold text-slate-900">
              {t('contact.formTitle')}
            </h2>

            {sent ? (
              <div
                className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
                role="status"
              >
                <Check size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                <p>{t('contact.success')}</p>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="contact-name">
                  {t('contact.name')}
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t('contact.namePlaceholder')}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                  className={`field ${errors.name ? 'field-error' : ''}`}
                />
                {errors.name ? (
                  <p id="error-name" className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.name}
                  </p>
                ) : null}
              </div>

              <div>
                <label className="label" htmlFor="contact-email">
                  {t('contact.email')}
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t('contact.emailPlaceholder')}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                  className={`field ${errors.email ? 'field-error' : ''}`}
                />
                {errors.email ? (
                  <p id="error-email" className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="contact-subject">
                  {t('contact.subject')}
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder={t('contact.subjectPlaceholder')}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  className={`field ${errors.subject ? 'field-error' : ''}`}
                />
                {errors.subject ? (
                  <p id="error-subject" className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.subject}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <label className="label" htmlFor="contact-message">
                  {t('contact.message')}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t('contact.messagePlaceholder')}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  className={`field resize-y ${errors.message ? 'field-error' : ''}`}
                />
                {errors.message ? (
                  <p id="error-message" className="mt-1.5 text-xs font-medium text-red-500">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary px-7">
                  <Send size={16} aria-hidden="true" className="rtl:-scale-x-100" />
                  {t('contact.submit')}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-2">
            <div className="card h-full p-6 sm:p-8">
              <h2 className="font-display text-lg font-bold text-slate-900">
                {t('contact.infoTitle')}
              </h2>

              <ul className="mt-5 space-y-5">
                {info.map(({ Icon, label, value, href }) => (
                  <li key={label} className="flex gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="mt-0.5 block break-words text-sm font-medium text-slate-800 transition-colors hover:text-brand-700"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="mt-0.5 break-words text-sm text-slate-700">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 rounded-2xl bg-brand-800 p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-200">
                {t('brand.tagline')}
              </p>
              <p className="mt-2 font-display text-xl font-bold">{t('brand.name')}</p>
              <p className="mt-2 text-sm leading-relaxed text-brand-100">{t('footer.about')}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="container-page pb-16">
        <h2 className="section-title">{t('contact.faqTitle')}</h2>

        <div className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white">
          {Array.isArray(faqs)
            ? faqs.map((item, index) => (
                <details key={item.q} className="group p-5" open={index === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-4 text-sm font-semibold text-slate-900">
                    <span>{item.q}</span>
                    <ChevronDown
                      size={17}
                      aria-hidden="true"
                      className="shrink-0 text-slate-400 transition-transform duration-200 group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))
            : null}
        </div>
      </section>
    </>
  )
}
