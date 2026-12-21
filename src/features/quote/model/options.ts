export const premisesOptions = [
  { value: 'leased', label: 'One leased shop with equipment kept on site' },
  { value: 'owned', label: 'One shop I own with equipment kept on site' },
  { value: 'other', label: 'Something else' },
]

export const claimsOptions = [
  { value: 'none', label: 'No, none' },
  { value: 'some', label: 'Yes' },
]

export const optionLabel = (
  options: { value: string; label: string }[],
  value: string,
) => options.find((option) => option.value === value)?.label ?? ''
