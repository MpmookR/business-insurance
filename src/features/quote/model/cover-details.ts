import { formatPounds } from '@/lib/format'

import { EQUIPMENT_EXCESS } from './quote'

export interface CoverDetails {
  title: string
  summary: string
  story: { title: string; text: string }
  limitNote: string
  excess?: { label: string; amount: string; note: string }
  covered: { title: string; example: string }[]
  notCovered: string[]
}

/** Longer explanations of each cover. Examples only, never a promise to pay. */
export const coverDetails: Record<'liability' | 'equipment', CoverDetails> = {
  liability: {
    title: 'Public liability insurance',
    summary:
      'Protection when someone is injured or their belongings are damaged because of your business, and you’re legally responsible.',
    story: {
      title: 'Accidents happen',
      text: 'A customer slips on a wet floor in your shop and makes a claim against your business. Public liability insurance can help pay the compensation and eligible legal costs.',
    },
    limitNote: 'The most we’d pay, subject to policy terms.',
    covered: [
      {
        title: 'Customer injuries',
        example: 'A customer slips on your floor and asks for compensation.',
      },
      {
        title: 'Damage to someone’s belongings',
        example: 'You accidentally spill coffee on a customer’s laptop.',
      },
      {
        title: 'Legal costs',
        example: 'Eligible costs of defending a claim that’s covered.',
      },
    ],
    notCovered: [
      'Injuries to your own employees',
      'Damage to your own business equipment',
      'Spoiled ingredients or stock you can’t sell',
    ],
  },
  equipment: {
    title: 'Business equipment insurance',
    summary:
      'Help to repair or replace the equipment you keep at your premises and need to run your business.',
    story: {
      title: 'When something you rely on is damaged',
      text: 'Your mixer is damaged and you can’t make dough until it’s fixed. Business equipment insurance can help pay to repair or replace it.',
    },
    limitNote: 'The most we’d pay, subject to policy terms.',
    excess: {
      label: 'Excess',
      amount: formatPounds(EQUIPMENT_EXCESS),
      note: 'The part you pay first on each equipment claim.',
    },
    covered: [
      {
        title: 'Repairs',
        example: 'Your mixer is damaged, but it can be fixed.',
      },
      {
        title: 'Replacements',
        example: 'Your oven is damaged beyond repair and you need another.',
      },
    ],
    notCovered: [
      `The first ${formatPounds(EQUIPMENT_EXCESS)} of each claim`,
      'Anything above your cover limit',
      'Spoiled ingredients or stock you can’t sell',
      'Damage to a customer’s belongings, which public liability is for',
    ],
  },
}
