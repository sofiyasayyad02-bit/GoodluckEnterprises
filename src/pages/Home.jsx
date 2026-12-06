import { Link } from 'react-router-dom'
import { ProductCard, ProductPhoto } from '../components/ProductCatalog.jsx'
import { products } from '../script.js'

function Home() {
  return (
    <main>
      <section className="home-hero">
        <div className="home-hero-copy">
          <span className="eyebrow"><i /> GOODLUCK ENTERPRISES · PUNE</span>
          <h1>Strength Meets<br /><em>Elegance.</em></h1>
          <p>Premium Galvanized French Doors Crafted for Modern Spaces.</p>
          <div className="hero-actions"><Link className="button button-gold" to="/products">Explore products <span>↗</span></Link><Link className="button button-outline" to="/contact">Contact us</Link></div>
          <div className="home-hero-note"><span>GALVANIZED STEEL</span><i /><span>MADE FOR YOUR SPACE</span></div>
        </div>
        <div className="home-hero-photo"><ProductPhoto product={products[1]} loading="eager" /><span className="hero-photo-label">GOODLUCK FRENCH DOOR COLLECTION</span></div>
        <span className="home-hero-index">01 <i /> 04</span>
      </section>
      <div className="quality-ribbon"><span>GALVANIZED STEEL</span><i /><span>FRENCH DOOR DESIGNS</span><i /><span>PUNE, MAHARASHTRA</span><i /><span>PERSONAL ENQUIRIES</span></div>
      <section className="home-intro section-pad">
        <div className="home-intro-photo"><ProductPhoto product={products[0]} image={products[0].images[1]} /><span>GALVANIZED STEEL FRENCH DOOR</span></div>
        <div className="home-intro-copy"><span className="eyebrow">A DOORWAY TO GOOD DESIGN</span><h2>Considered steel.<br /><em>Distinctive entrances.</em></h2><p>GOODLUCK ENTERPRISES is a Pune-based manufacturer focused on galvanized steel French doors. Our collection brings together classic, glass-panel, grill-design and modern double-leaf profiles.</p><p>Tell us about your opening and the style you have in mind. We will help you discuss a suitable design and the details of your enquiry.</p><Link className="text-link text-link-large" to="/about">Discover GOODLUCK <span>↗</span></Link></div>
      </section>
      <section className="featured-section section-pad"><div className="route-section-heading"><div><span className="eyebrow">THE COLLECTION</span><h2>French doors, <em>reimagined.</em></h2><p>Explore galvanized steel door design profiles from GOODLUCK ENTERPRISES.</p></div><Link className="text-link" to="/products">View all products <span>↗</span></Link></div><div className="catalog-grid">{products.slice(0, 3).map((product) => <ProductCard key={product.id} product={product} />)}</div></section>
      <section className="home-quality"><div className="home-quality-copy"><span className="eyebrow">OUR APPROACH</span><h2>Made with care.<br /><em>Made of steel.</em></h2><p>Our work is centered on galvanized steel French doors, attentive workmanship and a straightforward conversation about your requirements.</p><Link className="button button-gold" to="/why-choose-us">Why choose GOODLUCK <span>↗</span></Link></div><div className="quality-points"><article><span>01</span><div><h3>Material focus</h3><p>Galvanized steel is at the heart of our French door range.</p></div></article><article><span>02</span><div><h3>Design variety</h3><p>Choose from classic, glass-panel, grill-design and modern profiles.</p></div></article><article><span>03</span><div><h3>Direct conversation</h3><p>Discuss your space, preferences and product enquiry with our team.</p></div></article></div></section>
      <section className="customer-note section-pad"><span className="quote-mark">“</span><div><span className="eyebrow">CUSTOMER STORIES</span><blockquote>Customer feedback will be featured here as it becomes available.</blockquote><p>WE LOOK FORWARD TO SHARING OUR CUSTOMERS' EXPERIENCES</p></div><Link className="text-link" to="/contact">Start a conversation <span>↗</span></Link></section>
      <section className="home-cta"><span className="eyebrow">HAVE A PROJECT IN MIND?</span><h2>Let’s find the right<br /><em>door for your space.</em></h2><Link className="button button-gold" to="/contact">Talk to our team <span>↗</span></Link></section>
    </main>
  )
}

export default Home