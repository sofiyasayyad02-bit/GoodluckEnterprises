import door1 from './assets/Door1.png'
import door2 from './assets/Door2.png'
import door3 from './assets/Door3.jpg'
import door4 from './assets/Door4.jpg'
import door5 from './assets/Door5.jpg'
import door6 from './assets/door6.jpg'
import door7 from './assets/door7.jpg'
import door8 from './assets/door8.jpg'
import door9 from './assets/Door9.jpg'
import door10 from './assets/door10.jpg'
import door11 from './assets/door11.jpg'
import door12 from './assets/door12.avif'

export const products = [
  { id: 'heritage-double-leaf', name: 'Heritage Double-Leaf', style: 'Classic', description: 'A balanced double-leaf French door profile for a distinctive opening.', material: 'Galvanized steel', images: [door1, door2, door3] },
  { id: 'glass-panel', name: 'Glass Panel French Door', style: 'Glazed', description: 'A French door design featuring framed glass panels.', material: 'Galvanized steel', images: [door4, door5, door6] },
  { id: 'grill-design', name: 'Grill Design French Door', style: 'Grill design', description: 'A decorative grill-pattern profile in a French door configuration.', material: 'Galvanized steel', images: [door7, door8, door9] },
  { id: 'modern-double-leaf', name: 'Modern Double-Leaf', style: 'Modern', description: 'A clean-lined double-leaf French door design for contemporary spaces.', material: 'Galvanized steel', images: [door10, door11, door12] },
]

export const galleryImages = products.flatMap((product) => product.images.map((image, index) => ({
  id: `${product.id}-${index + 1}`,
  image,
  product,
  index,
})))