type ProductImage = {
  names: string[]
  file: string
  source: string
  note?: string
}

// Explicit name matches. Size substitutions authorized as visual references
// are recorded below; photos never change product names or inventory data.
// Originals from public catalogs are served locally.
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
  { names: ['Coca-Cola 2,25 L', 'Coca-Cola 1,5 L'], file: 'coca-cola-reference.jpg', source: 'https://tiendadelidrinkschaco.com/images/products/1652195918Coca-Cola-litro-descartable.jpg', note: 'Foto de 1,5 L utilizada como referencia visual también para 2,25 L.' },
  { names: ['Sprite 1,5 L', 'Sprite 2,25 L'], file: 'sprite-reference.jpg', source: 'https://tiendadelidrinkschaco.com/images/products/1760648698sprite.jpg', note: 'Foto de 1,5 L utilizada como referencia visual también para 2,25 L.' },
  { names: ['Speed 500ml'], file: 'speed-reference.png', source: 'https://tiendadelidrinkschaco.com/images/products/1604571352speed%20473.png', note: 'La ficha dice 500 ml; su foto muestra 473 ml. Referencia visual.' },
  { names: ['Heredero + tonica'], file: 'heredero-tonica.jpg', source: 'https://tiendadelidrinkschaco.com/images/products/176505852890772af9-e06e-46aa-8522-2d9eb148c23e.jpg' },
  { names: ['Aquarius Pera'], file: 'aquarius-pera.jpg', source: 'https://carrefourar.vtexassets.com/arquivos/ids/332328/7790895003295_E01.jpg?v=638211437920170000' },
  { names: ['Aquarius Pomelo Rosado'], file: 'aquarius-pomelo-rosado.jpg', source: 'https://carrefourar.vtexassets.com/arquivos/ids/693096/7790895004971_E01.jpg?v=638918113892070000' },
  { names: ['Baggio 1 L', 'Baggio Multifruta 1 L'], file: 'baggio-multifruta.jpg', source: 'https://elabastecedorar.vtexassets.com/arquivos/ids/155943-150-auto?aspect=true&height=auto&v=638820422259500000&width=150', note: 'Sabor multifruta confirmado por el usuario.' },
  { names: ['Cepita Durazno'], file: 'cepita-durazno.png', source: 'https://acdn.mitiendanube.com/stores/861/458/products/cepita-duraz-7a6465c4cf425147b717147553791877-640-0.png' },
  { names: ['Vino Colón Frutos Rojos'], file: 'colon-frutos-rojos.jpg', source: 'https://jumboargentina.vteximg.com.br/arquivos/ids/918738/7790168904663.jpg?v=639172388620230000' },
]

const normalizeName = (name: string) => name.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLocaleLowerCase('es-AR').trim().replace(/\s+/g, ' ')

const imagesByName = new Map(productImages.flatMap(image => image.names.map(name =>
  [normalizeName(name), image.file] as const)))

export function productImageUrl(name: string): string | undefined {
  const file = imagesByName.get(normalizeName(name))
  return file ? `${import.meta.env.BASE_URL}products/${file}` : undefined
}

// Presentation-only crops for combo compositions: x, y, width, height,
// original width and height in pixels. The source files stay intact.
const comboFrames: Record<string, [number, number, number, number, number, number]> = {
  'absolut-raspberry.jpg': [105, 20, 195, 560, 409, 600],
  'absolut-wildberry.jpg': [182, 28, 195, 510, 560, 560],
  'fernet-branca-750.jpg': [107, 60, 118, 440, 560, 560],
  'monster-blanca.jpg': [0, 0, 253, 600, 261, 600],
  'monster-durazno.jpg': [171, 0, 253, 597, 600, 600],
  'sernova.jpg': [236, 14, 135, 580, 600, 600],
  'skyy-cosmic.jpg': [238, 50, 140, 540, 600, 600],
  'skyy-raspberry.jpg': [217, 28, 131, 506, 560, 560],
  'smirnoff.jpg': [125, 12, 160, 575, 600, 600],
  'smirnoff-frambuesa.jpg': [110, 7, 130, 486, 500, 500],
  'smirnoff-sandia.jpg': [70, 0, 190, 590, 600, 600],
  'colon-durazno.jpg': [85, 12, 155, 565, 600, 600],
  'colon-frutos-rojos.jpg': [405, 102, 194, 795, 1000, 1000],
  'coca-cola-reference.jpg': [472, 72, 244, 854, 1200, 1000],
  'sprite-reference.jpg': [58, 2, 47, 144, 162, 148],
  'speed-reference.png': [98, 59, 81, 180, 280, 280],
  'heredero-tonica.jpg': [258, 84, 609, 1056, 1181, 1181],
  'aquarius-pera.jpg': [231, 11, 300, 980, 1000, 1000],
  'aquarius-pomelo-rosado.jpg': [464, 20, 586, 1955, 2000, 2000],
  'baggio-multifruta.jpg': [52, 10, 44, 128, 150, 150],
  'cepita-durazno.png': [191, 15, 260, 612, 640, 640],
}

export function comboImageFrame(name: string) {
  const file = imagesByName.get(normalizeName(name))
  if (!file || !comboFrames[file]) return undefined
  return { bounds: comboFrames[file], silhouette: file === 'skyy-cosmic.jpg' }
}
