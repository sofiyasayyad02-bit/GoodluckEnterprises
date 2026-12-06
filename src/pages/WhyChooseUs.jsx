import { Link } from 'react-router-dom'
import PageIntro from '../components/PageIntro.jsx'

const values = [
  ['01', 'Galvanized steel focus', 'Our product range is centered on French doors manufactured from galvanized steel.'],
  ['02', 'Design variety', 'Explore classic, glass-panel, grill-design and modern double-leaf French door profiles.'],
  ['03', 'Craftsmanship', 'We give attention to the details that shape a door, from its profile to its finish.'],
  ['04', 'Quality-focused work', 'Our manufacturing approach puts care into the material and the finished product.'],
  ['05', 'Customer-focused service', 'Talk directly with our team about your opening, preferences and product enquiry.'],
]

function WhyChooseUs() {
  return (
    <main className="route-page why-page">
      <PageIntro eyebrow="WHY GOODLUCK ENTERPRISES" title={<>Good material.<br /><em>Thoughtful making.</em></>} copy="A straightforward approach to galvanized steel French doors, design and customer service." />
      <section className="why-route section-pad"><div className="why-route-intro"><span className="eyebrow">WHAT MATTERS TO US</span><h2>Confidence begins<br />with <em>the details.</em></h2><p>Choosing a French door means considering how it looks, how it fits your space and what it is made from. We are here to help you discuss those details clearly.</p><Link className="button button-dark" to="/contact">Talk to our team <span>↗</span></Link></div><div className="why-route-list">{values.map(([number, title, copy]) => <article key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div><b>↗</b></article>)}</div></section>
      <section className="why-cta"><span className="eyebrow">MADE WITH GALVANIZED STEEL</span><h2>Find a design for<br /><em>your next doorway.</em></h2><Link className="button button-gold" to="/products">Browse products <span>↗</span></Link></section>
    </main>
  )
}

export default WhyChooseUs