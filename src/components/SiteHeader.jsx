import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

const links = [
  ['About Us', '/about', false],
  ['Products', '/products', false],
  ['Product Details', '/products/heritage-double-leaf', false],
  ['Gallery', '/gallery', false],
  ['Why Choose Us', '/why-choose-us', false],
  ['Contact Us', '/contact', false],
]

function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const location = useLocation()

  function toggleTheme() {
    const nextMode = !darkMode
    setDarkMode(nextMode)
    document.documentElement.dataset.theme = nextMode ? 'dark' : 'light'
  }

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="GOODLUCK ENTERPRISES home" onClick={() => setMenuOpen(false)}>
        <span className="brand-mark">GE</span>
        <span className="brand-copy"><strong>GOODLUCK</strong><small>ENTERPRISES · PUNE</small></span>
      </Link>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span />
      </button>
      <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
        {links.map(([label, href]) => <NavLink key={href} to={href} end={href === '/'} className={({ isActive }) => isActive || (href === '/products' && location.pathname.startsWith('/products/')) ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</NavLink>)}
      </nav>
      <div className="header-actions">
        <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`} title={`Switch to ${darkMode ? 'light' : 'dark'} mode`}>
          {darkMode ? '☼' : '◐'}
        </button>
        <Link className="button button-dark header-cta" to="/contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk <span aria-hidden="true">↗</span></Link>
      </div>
    </header>
  )
}

export default SiteHeader