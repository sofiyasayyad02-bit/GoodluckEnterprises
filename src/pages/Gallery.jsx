import { useEffect, useState } from 'react'
import { ProductPhoto } from '../components/ProductCatalog.jsx'
import PageIntro from '../components/PageIntro.jsx'
import { galleryImages } from '../script.js'

function Gallery() {
  const [activeItem, setActiveItem] = useState(null)
  const galleryItems = galleryImages

  useEffect(() => {
    if (!activeItem) return undefined
    function closeOnEscape(event) {
      if (event.key === 'Escape') setActiveItem(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    document.body.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.classList.remove('modal-open')
    }
  }, [activeItem])

  return (
    <main className="route-page gallery-page">
      <PageIntro eyebrow="GOODLUCK GALLERY" title={<>A closer look<br /><em>at the collection.</em></>} copy="French door designs from the GOODLUCK ENTERPRISES collection." />
      <section className="gallery-route-grid section-pad" aria-label="Product design gallery">{galleryItems.map((item, index) => <button className={`gallery-tile gallery-tile-${index + 1}`} type="button" key={item.id} onClick={() => setActiveItem(item)} aria-label={`Open ${item.product.name} image ${index + 1}`}><ProductPhoto product={item.product} image={item.image} /><span className="gallery-tile-caption"><small>GE / {String(index + 1).padStart(2, '0')}</small><strong>{item.product.name}</strong><i>↗</i></span></button>)}</section>
      {activeItem && <div className="lightbox" role="presentation" onClick={() => setActiveItem(null)}><section className="lightbox-panel" role="dialog" aria-modal="true" aria-label={`${activeItem.product.name} photo preview`} onClick={(event) => event.stopPropagation()}><button className="lightbox-close" type="button" onClick={() => setActiveItem(null)} aria-label="Close gallery preview">×</button><ProductPhoto product={activeItem.product} image={activeItem.image} loading="eager" /><div className="lightbox-caption"><span>GOODLUCK ENTERPRISES · FRENCH DOOR</span><strong>{activeItem.product.name}</strong></div></section></div>}
    </main>
  )
}

export default Gallery