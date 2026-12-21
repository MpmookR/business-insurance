export interface Activity {
  id: string
  label: string
  keywords: string
}

export const BAKERY_ID = 'bakery'

export const activities: Activity[] = [
  {
    id: BAKERY_ID,
    label: 'Retail bakery selling bread, cakes and pastries',
    keywords: 'baker cake shop patisserie',
  },
  { id: 'coffee-shop', label: 'Coffee shop or café', keywords: 'cafe tea' },
  { id: 'restaurant', label: 'Restaurant', keywords: 'food dining' },
  { id: 'takeaway', label: 'Takeaway', keywords: 'food delivery' },
  { id: 'butcher', label: 'Butcher', keywords: 'meat' },
  { id: 'greengrocer', label: 'Greengrocer', keywords: 'fruit vegetables' },
  {
    id: 'convenience-store',
    label: 'Convenience store',
    keywords: 'corner shop newsagent',
  },
  { id: 'florist', label: 'Florist', keywords: 'flowers' },
  { id: 'gift-shop', label: 'Gift shop', keywords: 'cards' },
  { id: 'clothes-shop', label: 'Clothes shop', keywords: 'fashion boutique' },
  { id: 'hairdresser', label: 'Hairdresser or barber', keywords: 'hair salon' },
  { id: 'other', label: 'Something else', keywords: '' },
]

export const activityLabel = (id: string) =>
  activities.find((activity) => activity.id === id)?.label ?? ''

/** "Something else" always stays in the list, so nobody reaches a dead end. */
export function searchActivities(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  return activities.filter(({ id, label, keywords }) => {
    const text = `${label} ${keywords}`.toLowerCase()
    return id === 'other' || words.every((word) => text.includes(word))
  })
}
