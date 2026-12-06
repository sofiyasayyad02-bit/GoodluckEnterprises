import { Outlet } from 'react-router-dom'
import SiteFooter from './SiteFooter.jsx'
import SiteHeader from './SiteHeader.jsx'

const whatsappUrl = 'https://wa.me/918208185884?text=Hello%20GOODLUCK%20ENTERPRISES%2C%20I%20would%20like%20to%20enquire%20about%20galvanized%20steel%20French%20doors.'

function SiteLayout() {
  return (
    <div className="app-shell container-fluid px-0">
      <SiteHeader />
      <Outlet />
      <SiteFooter />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Enquire on WhatsApp" title="Enquire on WhatsApp">◉</a>
    </div>
  )
}

export default SiteLayout