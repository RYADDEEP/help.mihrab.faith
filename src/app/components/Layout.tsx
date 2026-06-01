import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { useTranslation } from 'react-i18next'
import { useEffect } from 'react'
import Nav from './Nav'
import LanguageSwitcher from './LanguageSwitcher'
import { PAGES } from '../pages'

export default function Layout() {
  const { t } = useTranslation()
  const location = useLocation()

  // Calm scroll-to-top on each page change.
  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [location.pathname])

  const idx = PAGES.findIndex((p) => p.path === location.pathname)
  const prev = idx > 0 ? PAGES[idx - 1] : null
  const next = idx >= 0 && idx < PAGES.length - 1 ? PAGES[idx + 1] : null

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-line">
        <div className="mx-auto w-full max-w-[680px] px-4 py-5">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-baseline gap-2 no-underline">
              <span className="text-xl font-semibold tracking-tight text-ink">
                {t('Help_Site_Title')}
              </span>
              <span className="text-sm text-muted">{t('Help_Site_Subtitle')}</span>
            </Link>
            <LanguageSwitcher />
          </div>
          <div className="mt-4">
            <Nav />
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[680px] px-4 py-10 sm:py-12">
        <Outlet />

        {(prev || next) && (
          <nav className="mt-14 flex items-center justify-between gap-4 border-t border-line pt-6 text-sm">
            <span>
              {prev && (
                <NavLink to={prev.path} className="text-muted hover:text-ink">
                  {t('Help_Prev')}: {t(prev.navKey)}
                </NavLink>
              )}
            </span>
            <span className="text-end">
              {next && (
                <NavLink to={next.path} className="text-muted hover:text-ink">
                  {t('Help_Next')}: {t(next.navKey)}
                </NavLink>
              )}
            </span>
          </nav>
        )}
      </main>

      <footer className="border-t border-line">
        <div className="mx-auto w-full max-w-[680px] px-4 py-8 text-sm text-muted">
          <span className="font-medium text-ink">{t('Help_Site_Title')}</span>
          {' · '}
          {t('Help_Footer_Note')}
        </div>
      </footer>
    </div>
  )
}
