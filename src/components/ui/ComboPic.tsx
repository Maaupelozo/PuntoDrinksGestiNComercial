import { useState } from 'react'
import { ProductPic } from './ProductPic'
import { comboImageFrame, productImageUrl } from '../../lib/product-images'
import type { ComboItemRecord } from '../../types/sales'
import type { ProductRecord } from '../../types/inventory'

function ComboBottle({ name }: { name: string }) {
  const image = productImageUrl(name)
  const frame = comboImageFrame(name)
  const [failed, setFailed] = useState<string>()
  if (!image || image === failed) return <ProductPic product={{ name }}/>
  const [x, y, width, height, originalWidth, originalHeight] = frame?.bounds ?? [0, 0, 1, 1, 1, 1]
  return <span className={`combo-bottle${frame?.silhouette ? ' combo-bottle-silhouette' : ''}`} style={{ aspectRatio: `${width}/${height}` }}>
    <img src={image} alt="" loading="lazy" decoding="async" onError={() => setFailed(image)}
      style={{ left: `${-x / width * 100}%`, top: `${-y / height * 100}%`, width: `${originalWidth / width * 100}%`, height: `${originalHeight / height * 100}%` }}/>
  </span>
}

export function ComboPic({ name, items, products, large = false }: {
  name: string
  items: Pick<ComboItemRecord, 'product_id' | 'quantity'>[]
  products: Pick<ProductRecord, 'id' | 'name'>[]
  large?: boolean
}) {
  if (!items.length) return <ProductPic product={{ name }}/>
  const parts = items.map(item => ({ ...item, name: products.find(product => product.id === item.product_id)?.name ?? 'Producto' }))
  const primary = parts.find(part => /^(absolut|smirnoff|sernova|skyy|fernet)\b/i.test(part.name))
  const companions = parts.filter(part => part !== primary)
    .flatMap(part => Array.from({ length: Math.min(part.quantity, 6) }, () => part)).slice(0, 6)
  const layers = primary ? [
    ...companions.map((part, index) => {
      const split = Math.ceil(companions.length / 2)
      const rearRow = companions.length > 3 && index < split
      const row = companions.length > 3 ? (rearRow ? companions.slice(0, split) : companions.slice(split)) : companions
      const position = companions.length > 3 && !rearRow ? index - split : index
      return { part, left: row.length === 1 ? 66 : 25 + position / (row.length - 1) * 50, bottom: rearRow ? 30 : 14, height: rearRow ? 56 : 66, depth: rearRow ? 1 : 2 }
    }),
    { part: primary, left: companions.length === 1 ? 43 : 50, bottom: 1, height: 91, depth: 10 },
  ] : parts.slice(0, 3).map((part, index, peers) => ({
    part, left: peers.length === 1 ? 50 : 40 + index / (peers.length - 1) * 20,
    bottom: index % 2 ? 1 : 5, height: 90, depth: index + 1,
  }))
  return <span className={`combo-pic${large ? ' combo-pic-large' : ''}`} aria-hidden="true">
    <span className="combo-pic-scene">
      {layers.map((layer, index) => <span className="combo-pic-layer" key={`${layer.part.product_id}-${index}`}
        style={{ left: `${layer.left}%`, bottom: `${layer.bottom}%`, height: `${layer.height}%`, zIndex: layer.depth }}>
        <ComboBottle name={layer.part.name}/>
      </span>)}
    </span>
    <span className="combo-pic-counts">{parts.slice(0, 3).map(part =>
      <span className="combo-pic-quantity" key={part.product_id} title={part.name}>×{part.quantity}</span>)}
      {parts.length > 3 && <span className="combo-pic-more">+{parts.length - 3}</span>}
    </span>
  </span>
}
