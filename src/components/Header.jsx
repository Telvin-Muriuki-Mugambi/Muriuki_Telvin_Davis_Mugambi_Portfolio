import { useState } from 'react'
import RouteLink from './RouteLink'
import '../styles/components/header.css'

const navigation = [
  { label: 'Home', page: 'home', to: '/' },
  { label: 'Projects', page: 'projects', to: '/projects' },
  { label: 'Blog', page: 'blog', to: '/blog' },
  { label: 'Contact', page: 'contact', to: '/contact' },
]

export default function Header({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <RouteLink
          className="site-header__brand"
          to="/"
          onNavigate={onNavigate}
        >
          Telvin Muriuki
        </RouteLink>

        <nav className="site-nav site-nav--desktop" aria-label="Primary">
          {navigation.map(({ label, page, to }) => (
            <RouteLink
              aria-current={page === currentPage ? 'page' : undefined}
              className={page === currentPage ? 'site-nav__link is-active' : 'site-nav__link'}
              to={to}
              onNavigate={onNavigate}
              key={label}
            >
              {label}
            </RouteLink>
          ))}
        </nav>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="site-header__menu-button"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
          type="button"
        >
          <span aria-hidden="true">{menuOpen ? '×' : '☰'}</span>
        </button>
      </div>

      {menuOpen && (
        <nav className="site-nav site-nav--mobile" id="mobile-navigation" aria-label="Mobile navigation">
          {navigation.map(({ label, page, to }) => (
            <RouteLink
              aria-current={page === currentPage ? 'page' : undefined}
              className={page === currentPage ? 'site-nav__link is-active' : 'site-nav__link'}
              to={to}
              onNavigate={onNavigate}
              onClick={() => setMenuOpen(false)}
              key={label}
            >
              {label}
            </RouteLink>
          ))}
        </nav>
      )}
    </header>
  )
}