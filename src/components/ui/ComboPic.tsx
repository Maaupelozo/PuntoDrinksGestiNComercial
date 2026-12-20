import { ProductPic } from './ProductPic'
import type { ComboItemRecord } from '../../types/sales'
import type { ProductRecord } from '../../types/inventory'

export function ComboPic({ name, items, products, large = false }: {
  name: string
  items: Pick<ComboItemRecord, 'product_id' | 'quantity'>[]
  products: Pick<ProductRecord, 'id' | 'name'>[]
  large?: boolean
}) {
  if (!items.length) return <ProductPic product={{ name }}/>
  return <span className={`combo-pic${large ? ' combo-pic-large' : ''}`} aria-hidden="true">
    {items.slice(0, 3).map(item => <span className="combo-pic-item" key={item.product_id}>
      <ProductPic product={{ name: products.find(product => product.id === item.product_id)?.name ?? 'Producto' }}/>
      <span className="combo-pic-quantity">×{item.quantity}</span>
    </span>)}
    {items.length > 3 && <span className="combo-pic-more">+{items.length - 3}</span>}
  </span>
}
