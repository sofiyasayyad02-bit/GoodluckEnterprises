import { Link } from 'react-router-dom'
import { products } from '../script.js'

export function ProductPhoto({ product, image = product.images[0], className = '', loading = 'lazy' }) {
  return (
    <div className={`product-placeholder ${className}`}>
      <img src={image} alt={`${product.name} galvanized steel French door`} loading={loading} />
    </div>
  )
}

export function ProductCard({ product }) {
  return (
    <article className="catalog-card">
      <Link className="catalog-card-image" to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
        <ProductPhoto product={product} />
        <span className="catalog-card-index">GE / {String(products.indexOf(product) + 1).padStart(2, '0')}</span>
      </Link>
      <div className="catalog-card-copy">
        <span className="catalog-card-style">{product.style}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="catalog-card-actions">
          <Link className="text-link" to={`/products/${product.id}`}>View details <span>↗</span></Link>
          <a className="text-link" href={`https://wa.me/918208185884?text=${encodeURIComponent(`I would like to enquire about the ${product.name} galvanized steel French door.`)}`} target="_blank" rel="noreferrer">Enquire now <span>↗</span></a>
        </div>
      </div>
    </article>
  )
}

export default ProductCard