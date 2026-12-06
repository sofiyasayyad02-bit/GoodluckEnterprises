import { useMemo, useState } from 'react'
import PageIntro from '../components/PageIntro.jsx'
import ProductCard from '../components/ProductCatalog.jsx'
import { products } from '../script.js'

const filters = ['All designs', 'Classic', 'Glazed', 'Grill design', 'Modern']

function Products() {
  const [activeFilter, setActiveFilter] = useState('All designs')
  const [query, setQuery] = useState('')
  const shownProducts = useMemo(() => products.filter((product) => {
    const matchesStyle = activeFilter === 'All designs' || product.style === activeFilter
    const matchesQuery = `${product.name} ${product.style} ${product.description}`.toLowerCase().includes(query.toLowerCase().trim())
    return matchesStyle && matchesQuery
  }), [activeFilter, query])

  return (
    <main className="route-page products-page">
      <PageIntro eyebrow="GOODLUCK PRODUCT RANGE" title={<>A better frame<br /><em>for every space.</em></>} copy="Explore galvanized steel French door design profiles. Product photographs and configuration details will be added as original company materials become available." />
      <section className="catalog-section section-pad"><div className="catalog-toolbar"><label className="catalog-search"><span aria-hidden="true">⌕</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search the collection" aria-label="Search the collection" /></label><div className="catalog-filters" aria-label="Filter products by style">{filters.map((filter) => <button key={filter} type="button" className={activeFilter === filter ? 'is-active' : ''} aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}</div></div>{shownProducts.length ? <div className="catalog-grid">{shownProducts.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <p className="catalog-empty">No designs match this search. Try another product name or category.</p>}<p className="catalog-disclaimer">The designs shown represent product categories. Please contact GOODLUCK ENTERPRISES to discuss available configurations and details.</p></section>
    </main>
  )
}

export default Products