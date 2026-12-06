import { Link, Navigate, useParams } from 'react-router-dom'
import { ProductPhoto } from '../components/ProductCatalog.jsx'
import { products } from '../script.js'

function ProductDetails() {
  const { id } = useParams()
  const product = products.find((item) => item.id === id)
  if (!product) return <Navigate to="/products" replace />

  const enquiry = `https://wa.me/918208185884?text=${encodeURIComponent(`Hello GOODLUCK ENTERPRISES, I would like to enquire about the ${product.name}.`)}`
  return (
    <main className="route-page product-details-page">
      <div className="detail-breadcrumb"><Link to="/products">Products</Link><span>/</span><span>{product.name}</span></div>
      <section className="product-detail-layout"><div className="product-detail-main-photo"><ProductPhoto product={product} loading="eager" /><span>GOODLUCK ENTERPRISES · {product.style.toUpperCase()}</span></div><div className="product-detail-copy"><span className="eyebrow">GOODLUCK · {product.style.toUpperCase()}</span><h1>{product.name}</h1><p>{product.description}</p><div className="spec-list"><div><span>MATERIAL</span><strong>{product.material}</strong></div><div><span>DESIGN</span><strong>French door profile · {product.style}</strong></div><div><span>CONFIGURATION</span><strong>Discuss your requirements with our team</strong></div></div><div className="detail-actions"><a className="button button-dark" href={enquiry} target="_blank" rel="noreferrer">Enquire on WhatsApp <span>↗</span></a><Link className="button button-outline-dark" to="/contact">Contact us <span>↗</span></Link></div><p className="detail-disclaimer">Specific sizes, finishes and configuration options are confirmed directly with GOODLUCK ENTERPRISES.</p></div></section>
      <section className="detail-gallery section-pad"><div className="route-section-heading"><div><span className="eyebrow">DESIGN PROFILE</span><h2>Closer to the <em>details.</em></h2><p>More photographs of this French door design.</p></div></div><div className="detail-gallery-grid">{product.images.map((image) => <ProductPhoto key={image} product={product} image={image} />)}</div></section>
    </main>
  )
}

export default ProductDetails