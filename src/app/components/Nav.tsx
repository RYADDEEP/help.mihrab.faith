import { NavLink } from 'react-router'
import { useTranslation } from 'react-i18next'
import { PAGES } from '../pages'

// Horizontal page nav. Scrolls sideways on narrow screens so all seven
// pages stay reachable without wrapping awkwardly.
export default function Nav() {
  const { t } = useTranslation()
  return (
    <nav className="-mx-4 overflow-x-auto px-4">
      <ul className="flex w-max gap-1 sm:gap-2">
        {PAGES.map((p) => (
          <li key={p.path}>
            <NavLink
              to={p.path}
              end={p.path === '/'}
              className={({ isActive }) =>
                [
                  'block whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors',
                  isActive
                    ? 'bg-gold/15 font-medium text-ink'
                    : 'text-muted hover:text-ink hover:bg-line/60',
                ].join(' ')
              }
            >
              {t(p.navKey)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
