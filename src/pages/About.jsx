import { Link } from 'react-router-dom'
import { ProductPhoto } from '../components/ProductCatalog.jsx'
import PageIntro from '../components/PageIntro.jsx'
import { products } from '../script.js'

function About() {
  return (
    <main className="route-page">
      <PageIntro eyebrow="ABOUT GOODLUCK ENTERPRISES" title={<>Steel doors with<br /><em>a clear purpose.</em></>} copy="A Pune-based manufacturer focused on galvanized steel French doors for modern spaces." />
      <section className="about-story route-split section-pad"><div className="route-image"><ProductPhoto product={products[0]} image={products[0].images[2]} /><span>GOODLUCK FRENCH DOOR COLLECTION</span></div><div><span className="eyebrow">WHO WE ARE</span><h2>Rooted in Pune.<br /><em>Focused on craft.</em></h2><p>GOODLUCK ENTERPRISES manufactures galvanized steel French doors in Yewlewadi, Kondhwa, Pune. Our work is dedicated to door designs that bring durable steel construction together with considered architectural detail.</p><p>We welcome conversations about your space, design preferences and the product details you need to make an informed choice.</p></div></section>
      <section className="about-pillars section-pad"><div className="route-section-heading"><div><span className="eyebrow">WHAT GUIDES OUR WORK</span><h2>Our purpose, <em>in practice.</em></h2></div></div><div className="pillar-grid"><article><span>01 / MISSION</span><h3>Make doors with purpose.</h3><p>To create galvanized steel French door designs with care for material, form and the needs of each customer.</p></article><article><span>02 / VISION</span><h3>Bring better design home.</h3><p>To be a trusted choice for customers looking for thoughtfully made galvanized steel French doors.</p></article><article><span>03 / COMMITMENT</span><h3>Be clear and attentive.</h3><p>To offer helpful communication and quality-focused manufacturing at every stage of an enquiry.</p></article></div></section>
      <section className="about-close section-pad"><div><span className="eyebrow">OUR MATERIAL</span><h2>Galvanized steel.<br /><em>Made the GOODLUCK way.</em></h2><p>Our manufacturing focus is galvanized steel French doors. Product configurations and design details can be discussed directly with our team.</p><Link className="button button-dark" to="/products">Explore our products <span>↗</span></Link></div><div className="material-panel"><span>GE</span><strong>GALVANIZED<br />STEEL</strong><i>GOODLUCK ENTERPRISES · PUNE</i></div></section>
    </main>
  )
}

export default About