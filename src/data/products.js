// Static placeholder data.
// When the backend/DB is ready, replace this with a fetch('/api/products')
// call and keep the same shape: { id, name, category, price, image }.

import tshirt1 from '../assets/tshirt1.jpg'
import tshirt2 from '../assets/tshirt2.jpg'
import tshirt3 from '../assets/tshirt3.jpg'
import tshirt4 from '../assets/tshirt4.jpg'
import mug1 from '../assets/mug1.jpg'
import mug2 from '../assets/mug2.jpg'
import mug3 from '../assets/mug3.jpg'
import id1 from '../assets/id1.jpg'
import id2 from '../assets/id2.jpg'

export const CATEGORIES = ['All', 'T-Shirts', 'Mugs', 'ID Cards']

export const PRODUCTS = [
  { id: 'ts-1', name: 'Splatter graphic hoodie tee', category: 'T-Shirts', price: 1299.0, image: tshirt1 },
  { id: 'ts-2', name: 'Tropical parrot print tee', category: 'T-Shirts', price: 999.0, image: tshirt2 },
  { id: 'ts-3', name: 'Illustrated back-print tee', category: 'T-Shirts', price: 1399.0, image: tshirt3 },
  { id: 'ts-4', name: 'Minimal blank fit tee', category: 'T-Shirts', price: 799.0, image: tshirt4 },
  { id: 'mg-1', name: 'Bicycle coffee mug', category: 'Mugs', price: 399.0, image: mug1 },
  { id: 'mg-2', name: 'The most beautiful time mug', category: 'Mugs', price: 429.0, image: mug2 },
  { id: 'mg-3', name: 'Make things happen mug', category: 'Mugs', price: 449.0, image: mug3 },
  { id: 'id-1', name: 'Lanyard ID badge', category: 'ID Cards', price: 149.0, image: id1 },
  { id: 'id-2', name: 'Conference lanyard set', category: 'ID Cards', price: 129.0, image: id2 },
]
