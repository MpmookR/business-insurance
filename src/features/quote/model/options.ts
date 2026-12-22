/** The usual choices insurers offer. Only one leased shop has an online price for now. */
export const premisesOptions = [
  { value: 'leased', label: 'One shop I lease' },
  { value: 'owned', label: 'One shop I own' },
  { value: 'home', label: 'I work from home' },
  { value: 'sharedKitchen', label: 'A shared or rented kitchen' },
  { value: 'mobile', label: 'A market stall or food van' },
  { value: 'multiple', label: 'More than one premises' },
  { value: 'other', label: 'Something else' },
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
