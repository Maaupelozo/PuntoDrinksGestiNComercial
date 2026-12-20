import { useState } from 'react'
import { productImageUrl } from '../../lib/product-images'

export function ProductPic({ product }: { product: { name: string; tone?: string } }) {
  const image = productImageUrl(product.name)
  const [failedImage, setFailedImage] = useState<string>()
  if (image && failedImage !== image) return <span className="product-pic product-pic-photo" aria-hidden="true">
    <img src={image} alt="" loading="lazy" decoding="async" onError={() => setFailedImage(image)}/>
  </span>
  return (
    <span className="product-pic" aria-hidden="true" style={{ background: product.tone ?? 'var(--red)' }}>
      {product.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")}
    </span>
  )
}
