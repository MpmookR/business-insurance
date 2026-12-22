import { z } from 'zod'

import { parsePounds } from '@/lib/format'
import { TODAY } from '@/lib/today'

import { equipmentAmountOptions } from './options'

/** Answers stay as typed, so an invalid entry is still there to correct. */
export const answersSchema = z.object({
  activity: z.string(),
  businessName: z.string(),
  addressLine: z.string(),
  town: z.string(),
  postcode: z.string(),
  premises: z.enum([
    '',
    'leased',
    'owned',
    'home',
    'sharedKitchen',
    'mobile',
    'multiple',
    'other',
  ]),
  tradingSince: z.string(),
  notTradingYet: z.boolean().default(false),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  liability: z.boolean(),
  equipment: z.boolean(),
  equipmentAmount: z.string(),
  startDate: z.string(),
  employees: z.string(),
  turnover: z.string(),
  claims: z.enum(['', 'none', 'some']),
})

export type Answers = z.infer<typeof answersSchema>

export const emptyAnswers: Answers = {
  activity: '',
  businessName: '',
  addressLine: '',
  town: '',
  postcode: '',
  premises: '',
  tradingSince: '',
  notTradingYet: false,
  firstName: '',
  lastName: '',
  email: '',
  liability: false,
  equipment: false,
  equipmentAmount: '15,000',
  startDate: TODAY,
  employees: '',
  turnover: '',
  claims: '',
}

const required = (message: string) => z.string().trim().min(1, message)

const pounds = (message: string) =>
  z.string().refine((text) => parsePounds(text) > 0, message)

const currentYear = Number(TODAY.slice(0, 4))

const tradingYear = required('Enter the year you started trading')
  .regex(/^\d{4}$/, 'Enter the year as 4 digits, such as 2020')
  .refine(
    (year) => Number(year) >= 1800 && Number(year) <= currentYear,
    `Enter a year between 1800 and ${currentYear}`,
  )

const employees = required('Enter how many employees you have')
  .refine(
    (text) => !Number.isNaN(Number(text)),
    'Enter the number of employees in digits, such as 3',
  )
  .refine((text) => !(Number(text) < 0), 'Employees can’t be a minus number')
  .refine(
    (text) => !(Number(text) >= 0) || /^\d+$/.test(text),
    'Enter a whole number of employees, such as 3',
  )

export const stepSchemas = {
  activity: z.object({
    activity: required('Choose the type of business from the list'),
  }),
  business: z
    .object({
      businessName: required('Enter your business name'),
      addressLine: required('Enter the building and street'),
      town: required('Enter the town or city'),
      postcode: required('Enter the postcode').regex(
        /^[a-z]{1,2}\d[a-z\d]? ?\d[a-z]{2}$/i,
        'Enter a full UK postcode, such as BS1 4QA',
      ),
      premises: z.string().min(1, 'Choose the option closest to your premises'),
      tradingSince: z.string(),
      notTradingYet: z.boolean(),
    })
    .superRefine(({ tradingSince, notTradingYet }, context) => {
      if (notTradingYet) return
      const year = tradingYear.safeParse(tradingSince)
      if (!year.success) {
        context.addIssue({
          code: 'custom',
          path: ['tradingSince'],
          message: year.error.issues[0].message,
        })
      }
    }),
  contact: z.object({
    firstName: required('Enter your first name'),
    lastName: required('Enter your last name'),
    email: required('Enter your email address').pipe(
      z.email('Enter an email address like name@example.com'),
    ),
  }),
  cover: z
    .object({
      liability: z.boolean(),
      equipment: z.boolean(),
      equipmentAmount: z.string(),
    })
    .superRefine((cover, context) => {
      if (!cover.liability && !cover.equipment) {
        context.addIssue({
          code: 'custom',
          path: ['liability'],
          message: 'Choose at least one thing to protect',
        })
      }
      const isListed = equipmentAmountOptions.some(
        (option) => option.value === cover.equipmentAmount,
      )
      if (cover.equipment && !isListed) {
        context.addIssue({
          code: 'custom',
          path: ['equipmentAmount'],
          message: 'Choose how much equipment cover you need',
        })
      }
    }),
  details: z.object({
    employees,
    turnover: pounds('Enter your yearly turnover in pounds, such as 100,000'),
    claims: z.string().min(1, 'Choose whether you’ve made a claim before'),
    startDate: z.iso
      .date('Enter the date you want cover to start')
      .refine((date) => date >= TODAY, 'Cover can’t start in the past'),
  }),
}

/** First and last name together, as they appear on the policy. */
export const fullName = (answers: Pick<Answers, 'firstName' | 'lastName'>) =>
  `${answers.firstName.trim()} ${answers.lastName.trim()}`.trim()
