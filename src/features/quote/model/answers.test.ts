import { expect, test } from 'vitest'

import { sampleAnswers } from '@/test/sample-business'

import {
  type Answers,
  answersSchema,
  emptyAnswers,
  stepSchemas,
} from './answers'
import { type QuestionStep, questionSteps } from './steps'

const errorsFor = (step: QuestionStep, change: Partial<Answers>) => {
  const result = stepSchemas[step].safeParse({ ...sampleAnswers, ...change })
  return result.success ? [] : result.error.issues.map(({ message }) => message)
}

test.each(questionSteps)('accepts Rise & Crumb’s %s answers', (step) => {
  expect(errorsFor(step, {})).toEqual([])
})

test.each(questionSteps)('rejects an empty %s step', (step) => {
  expect(stepSchemas[step].safeParse(emptyAnswers).success).toBe(false)
})

test.each([
  ['', 'Enter how many employees you have'],
  ['-2', 'Employees can’t be a minus number'],
  ['2.5', 'Enter a whole number of employees, such as 3'],
  ['two', 'Enter the number of employees in digits, such as 3'],
])('explains what is wrong with "%s" employees', (employees, message) => {
  expect(errorsFor('details', { employees })[0]).toBe(message)
})

test('asks for a trading year unless the business has not started', () => {
  expect(errorsFor('business', { tradingSince: '' })).toHaveLength(1)
  expect(
    errorsFor('business', { tradingSince: '', notTradingYet: true }),
  ).toEqual([])
})

test.each<[QuestionStep, Partial<Answers>]>([
  ['business', { postcode: 'Bristol' }],
  ['business', { tradingSince: '2030' }],
  ['contact', { email: 'robin' }],
  ['cover', { liability: false, equipment: false }],
  ['cover', { equipmentAmount: 'lots' }],
  ['details', { startDate: '2026-12-06' }],
  ['details', { turnover: '-5' }],
])('rejects an invalid answer in %s: %o', (step, change) => {
  expect(errorsFor(step, change)).toHaveLength(1)
})

test.each([
  ['leased', 'lease'],
  ['owned', 'own'],
])('opens a draft saved as %s as a shop', (premises, shopTenure) => {
  const saved = { ...sampleAnswers, premises, shopTenure: undefined }
  expect(answersSchema.parse(saved)).toMatchObject({
    premises: 'shop',
    shopTenure,
  })
})

test('asks whether a shop is owned or leased', () => {
  expect(errorsFor('business', { shopTenure: '' })).toEqual([
    'Choose whether you own or lease your shop',
  ])
})
