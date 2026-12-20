type ProductImage = {
  names: string[]
  file: string
  source: string
}

// Explicit matches only: similar names can refer to a different flavor or size.
// Originals downloaded from the public Argenwines catalog; served locally.
export const productImages: ProductImage[] = [
  { names: ['Absolut raspberry', 'Absolut Raspberri'], file: 'absolut-raspberry.jpg', source: 'https://argenwines.shop/img/mro74samiiyuh.jpg?v=mvwmncaw' },
  { names: ['Absolut wild', 'Absolut Wildberry'], file: 'absolut-wildberry.jpg', source: 'https://argenwines.shop/img/mr4b9b3p1gaaw.jpg?v=mvwmnbns' },
  { names: ['Fernet Branca 750', 'Fernet Branca 750 ml'], file: 'fernet-branca-750.jpg', source: 'https://argenwines.shop/img/mqsp0rup2n897.jpg?v=mvwmnbdo' },
  { names: ['Monster Blanca', 'Monster Ultra White'], file: 'monster-blanca.jpg', source: 'https://argenwines.shop/img/mqsp0rxgdqwni.jpg?v=mvwmnbdp' },
  { names: ['Monster Durazno', 'Monster Ultra Peachy Keen'], file: 'monster-durazno.jpg', source: 'https://argenwines.shop/img/mqsp0rxvfxgr0.jpg?v=mvwmnbdr' },
  { names: ['Sernova', 'Sernova Clásico'], file: 'sernova.jpg', source: 'https://argenwines.shop/img/mrm7ni49tzvkp.jpg?v=mvwmncau' },
  { names: ['SKYY Cosmic'], file: 'skyy-cosmic.jpg', source: 'https://argenwines.shop/img/mqso5oglrh3u3.jpg?v=mvwmnbbl' },
  { names: ['SKYY Raspberry'], file: 'skyy-raspberry.jpg', source: 'https://argenwines.shop/img/mrbiyisqjamyn.jpg?v=mvwmnbs9' },
  { names: ['Smirnoff', 'Smirnoff 21'], file: 'smirnoff.jpg', source: 'https://argenwines.shop/img/mqsp0s4yguoow.jpg?v=mvwmnbet' },
  { names: ['Smirnoff Frambuesa', 'Smirnoff Raspberry'], file: 'smirnoff-frambuesa.jpg', source: 'https://argenwines.shop/img/mqsp0s59e7t6b.jpg?v=mvwmnbg5' },
  { names: ['Smirnoff Sandía', 'Smirnoff Watermelon'], file: 'smirnoff-sandia.jpg', source: 'https://argenwines.shop/img/mqsp0s5d5ucpy.jpg?v=mvwmnbgw' },
  { names: ['Vino Colón Durazno'], file: 'colon-durazno.jpg', source: 'https://argenwines.shop/img/mwzprzw82ts7u.jpg?v=mwzps03u' },
]

const normalizeName = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('es-AR').trim().replace(/\s+/g, ' ')

const imagesByName = new Map(productImages.flatMap(image => image.names.map(name =>
  [normalizeName(name), image.file] as const)))

export function productImageUrl(name: string): string | undefined {
  const file = imagesByName.get(normalizeName(name))
  return file ? `${import.meta.env.BASE_URL}products/${file}` : undefined
}
