import { useState } from 'react'
import '../styles/components/header.css'

const navigation = [
  { label: 'Home', page: 'home' },
  { label: 'Projects', page: 'projects' },
  { label: 'Blog', page: 'blog' },
  { label: 'Contact', page: 'contact' },
]
const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

function getPageHref(page) {
  return `${basePath}${page === 'home' ? '/' : `/${page}`}`
}

export default function Header({ currentPage, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false)

  function handleNavigation(event, href) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }

    event.preventDefault()
    onNavigate(href)
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          className="site-header__brand"
          href={getPageHref('home')}
          onClick={(event) => handleNavigation(event, getPageHref('home'))}
        >
          Telvin Muriuki
        </a>

        <nav className="site-nav site-nav--desktop" aria-label="Primary">
          {navigation.map(({ label, page }) => (
            <a
              aria-current={page === currentPage ? 'page' : undefined}
              className={page === currentPage ? 'site-nav__link is-active' : 'site-nav__link'}
              href={getPageHref(page)}
              onClick={(event) => handleNavigation(event, getPageHref(page))}
              key={label}
            >
              {label}
            </a>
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
          {navigation.map(({ label, page }) => (
            <a
              aria-current={page === currentPage ? 'page' : undefined}
              className={page === currentPage ? 'site-nav__link is-active' : 'site-nav__link'}
              href={getPageHref(page)}
              key={label}
              onClick={(event) => handleNavigation(event, getPageHref(page))}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}