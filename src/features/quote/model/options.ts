/** The usual choices insurers offer. Only a leased shop has an online price for now. */
export const premisesOptions = [
  { value: 'shop', label: 'A shop' },
  { value: 'home', label: 'From home' },
  { value: 'sharedKitchen', label: 'A shared or rented kitchen' },
  { value: 'mobile', label: 'A market stall or food van' },
  { value: 'multiple', label: 'Multiple premises' },
  { value: 'other', label: 'Something else' },
]

/** Asked only about a shop. */
export const shopTenureOptions = [
  { value: 'own', label: 'Own' },
  { value: 'lease', label: 'Lease' },
]

/** Cover levels to choose from. Only £15,000 has an online price for now. */
export const equipmentAmountOptions = [
  { value: '10,000', label: '£10,000' },
  { value: '15,000', label: '£15,000' },
  { value: '25,000', label: '£25,000' },
  { value: '50,000', label: '£50,000' },
]

export const claimsOptions = [
  { value: 'none', label: 'No' },
  { value: 'some', label: 'Yes' },
]

export const optionLabel = (
  options: { value: string; label: string }[],
  value: string,
) => options.find((option) => option.value === value)?.label ?? ''
