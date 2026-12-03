import { Link } from 'react-router-dom'
import { Facebook, Instagram, Mail, Shirt, Twitter } from 'lucide-react'
import { useTranslation } from '../i18n/LanguageProvider'
import LanguageSwitcher from './LanguageSwitcher'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  const socials = [
    { href: 'https://instagram.com', label: 'Instagram', Icon: Instagram },
    { href: 'https://facebook.com', label: 'Facebook', Icon: Facebook },
    { href: 'https://twitter.com', label: 'Twitter', Icon: Twitter },
  ]

  return (
    <footer className="mt-20 border-t border-slate-100 bg-slate-50">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white">
                <Shirt size={19} aria-hidden="true" />
              </span>
              <span className="font-display text-base font-extrabold tracking-tight text-slate-900">
                {t('brand.name')}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">{t('footer.about')}</p>

            <div className="mt-5 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-brand-300 hover:text-brand-700"
                >
                  <Icon size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">{t('footer.shopTitle')}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <Link to="/products" className="transition-colors hover:text-brand-700">
                  {t('footer.allProducts')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=mens" className="transition-colors hover:text-brand-700">
                  {t('footer.men')}
                </Link>
              </li>
              <li>
                <Link to="/products?category=womens" className="transition-colors hover:text-brand-700">
                  {t('footer.women')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">{t('footer.companyTitle')}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <Link to="/about" className="transition-colors hover:text-brand-700">
                  {t('footer.aboutLink')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-brand-700">
                  {t('footer.contactLink')}
                </Link>
              </li>
              <li>
                <a
                  href="mailto:hello@bluethread.com"
                  className="inline-flex items-center gap-2 transition-colors hover:text-brand-700"
                >
                  <Mail size={14} aria-hidden="true" />
                  hello@bluethread.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">{t('footer.supportTitle')}</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              <li>
                <Link to="/contact#faq" className="transition-colors hover:text-brand-700">
                  {t('footer.faqLink')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-brand-700">
                  {t('footer.shippingLink')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-brand-700">
                  {t('footer.sizeLink')}
                </Link>
              </li>
            </ul>
            <div className="mt-5">
              <LanguageSwitcher align="start" />
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>{t('footer.copyright', { year })}</p>
          <p>{t('footer.demo')}</p>
        </div>
      </div>
    </footer>
  )
}
