import equipmentLarge from './business-equipment.jpg'
import equipmentSmall from './business-equipment-800.jpg'
import liabilityLarge from './public-liability.jpg'
import liabilitySmall from './public-liability-800.jpg'

export interface Photo {
  src: string
  srcSet: string
  sizes: string
  width: number
  height: number
}

const photo = (small: string, large: string): Photo => ({
  src: small,
  srcSet: `${small} 800w, ${large} 1400w`,
  // Full width on phones, a fixed card width from tablets up.
  sizes: '(min-width: 768px) 360px, 100vw',
  width: 1400,
  height: 788,
})

export const coverPhotos = {
  liability: photo(liabilitySmall, liabilityLarge),
  equipment: photo(equipmentSmall, equipmentLarge),
}

/**
 * Fetches the photos early, so the cover step opens with them ready. It uses
 * the same sizes as the cards, so the browser picks the same file: a phone
 * with a sharp screen needs the large one.
 */
export function preloadCoverPhotos() {
  for (const { src, srcSet, sizes } of Object.values(coverPhotos)) {
    const image = new Image()
    image.sizes = sizes
    image.srcset = srcSet
    image.src = src
  }
}
