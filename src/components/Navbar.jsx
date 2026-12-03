import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, RotateCcw, ShoppingBag, Shirt, Truck, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useTranslation } from '../i18n/LanguageProvider'
import LanguageSwitcher from './LanguageSwitcher'

const links = [
  { to: '/', key: 'nav.home', end: true },
  { to: '/products', key: 'nav.shop' },
  { to: '/about', key: 'nav.about' },
  { to: '/contact', key: 'nav.contact' },
]

export default function Navbar() {
  const { t, formatNumber } = useTranslation()
  const { count, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const linkClass = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors ${
      isActive ? 'text-brand-700' : 'text-slate-600 hover:text-brand-700'
    }`

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-brand-700 text-white sm:block">
        <div className="container-page flex h-9 items-center justify-between text-xs font-medium">
          <p className="flex items-center gap-2">
            <Truck size={14} aria-hidden="true" />
            {t('common.benefitShipping')}
          </p>
          <p className="flex items-center gap-2">
            <RotateCcw size={14} aria-hidden="true" />
            {t('common.benefitReturns')}
          </p>
        </div>
      </div>

      <div className="border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="container-page flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label={t('brand.name')}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-700 text-white">
              <Shirt size={19} aria-hidden="true" />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-base font-extrabold tracking-tight text-slate-900">
                {t('brand.name')}
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400 sm:block">
                {t('brand.tagline')}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label={t('nav.menu')}>
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.end} className={linkClass}>
                {({ isActive }) => (
                  <span className="relative">
                    {t(link.key)}
                    {isActive ? (
                      <span className="absolute -bottom-1 start-0 h-0.5 w-full rounded-full bg-brand-600" />
                    ) : null}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>

            <button
              type="button"
              onClick={openCart}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700"
              aria-label={`${t('nav.openCart')} (${formatNumber(count)})`}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              {count > 0 ? (
                <span className="absolute -end-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
                  {formatNumber(count)}
                </span>
              ) : null}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-brand-300 hover:text-brand-700 md:hidden"
              aria-label={mobileOpen ? t('nav.closeMenu') : t('nav.openMenu')}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="border-t border-slate-100 bg-white md:hidden">
            <nav className="container-page flex flex-col py-3" aria-label={t('nav.menu')}>
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-3 text-sm font-medium transition-colors ${
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-slate-600 hover:bg-slate-50'
                    }`
                  }
                >
                  {t(link.key)}
                </NavLink>
              ))}
              <div className="mt-3 border-t border-slate-100 px-1 pt-4">
                <LanguageSwitcher align="start" />
              </div>
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  )
}
