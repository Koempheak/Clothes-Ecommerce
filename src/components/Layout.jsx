import { Outlet } from 'react-router-dom'
import { useTranslation } from '../i18n/LanguageProvider'
import CartDrawer from './CartDrawer'
import Footer from './Footer'
import Navbar from './Navbar'

export default function Layout() {
  const { t } = useTranslation()

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-brand-700 focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t('nav.skipToContent')}
      </a>

      <Navbar />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer />
      <CartDrawer />
    </div>
  )
}
