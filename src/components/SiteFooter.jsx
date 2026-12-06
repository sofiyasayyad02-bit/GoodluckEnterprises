import { Link } from 'react-router-dom'

const currentYear = new Date().getFullYear()

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="brand footer-brand" to="/">
          <span className="brand-mark">GE</span>
          <span className="brand-copy"><strong>GOODLUCK</strong><small>ENTERPRISES · PUNE</small></span>
        </Link>
        <p>Galvanized steel French doors.<br />Designed for modern spaces.</p>
        <Link className="footer-top" to="/">Back to home ↑</Link>
      </div>
      <div className="footer-bottom">
        <span>© {currentYear} GOODLUCK ENTERPRISES</span>
        <span>GOODLUCK ENTERPRISES · Pune, Maharashtra</span>
        <Link to="/contact">Get in touch ↗</Link>
      </div>
    </footer>
  )
}

export default SiteFooter