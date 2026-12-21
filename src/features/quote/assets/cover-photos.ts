import equipmentLarge from './business-equipment.jpg'
import equipmentSmall from './business-equipment-800.jpg'
import liabilityLarge from './public-liability.jpg'
import liabilitySmall from './public-liability-800.jpg'

export interface Photo {
  src: string
  srcSet: string
  width: number
  height: number
}

const photo = (small: string, large: string): Photo => ({
  src: small,
  srcSet: `${small} 800w, ${large} 1400w`,
  width: 1400,
  height: 788,
})

export const coverPhotos = {
  liability: photo(liabilitySmall, liabilityLarge),
  equipment: photo(equipmentSmall, equipmentLarge),
}

/** Fetches the card-sized photos early, so the cover step opens with them ready. */
export function preloadCoverPhotos() {
  for (const { src } of Object.values(coverPhotos)) new Image().src = src
}
