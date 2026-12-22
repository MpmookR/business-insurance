import { useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

import { formatPounds, parsePounds } from '@/lib/format'
import { TODAY } from '@/lib/today'

import { coverPhotos } from '../assets/cover-photos'
import { BAKERY_ID } from '../model/activities'
import type { Answers } from '../model/answers'
import {
  claimsOptions,
  equipmentAmountOptions,
  premisesOptions,
  shopTenureOptions,
} from '../model/options'
import { EQUIPMENT_LIMIT, LIABILITY_LIMIT } from '../model/quote'
import type { QuestionStep } from '../model/steps'
import { ActivitySearch } from './ActivitySearch'
import { CheckboxField } from './CheckboxField'
import { Collapse } from './Collapse'
import { ChoiceField } from './ChoiceField'
import { CoverCard } from './CoverCard'
import { FieldError } from './FieldError'
import { MoneyField } from './MoneyField'
import { SelectField } from './SelectField'
import { TextField } from './TextField'

const fieldsByStep = {
  activity: ActivityFields,
  business: BusinessFields,
  contact: ContactFields,
  cover: CoverFields,
  details: DetailsFields,
}

/** The questions for one step, shared by its screen and by in-place editing. */
export function StepFields({ step }: { step: QuestionStep }) {
  const Fields = fieldsByStep[step]
  return <Fields />
}

function ActivityFields() {
  return <ActivitySearch label="Type of business" />
}

function BusinessFields() {
  const [notTradingYet, premises] = useWatch<
    Answers,
    ['notTradingYet', 'premises']
  >({ name: ['notTradingYet', 'premises'] })
  const shopTenure = useRef<HTMLDivElement>(null)
  const isInstant = useReducedMotion()
  const showShopTenure = () =>
    shopTenure.current?.scrollIntoView?.({
      block: 'nearest',
      behavior: isInstant ? 'instant' : 'smooth',
    })
  return (
    <>
      <TextField
        name="businessName"
        label="Business name"
        autoComplete="organization"
      />
      <fieldset className="grid gap-5 sm:grid-cols-2">
        <legend className="mb-4 font-serif text-2xl font-semibold">
          Business address
        </legend>
        <TextField
          name="addressLine"
          label="Building and street"
          autoComplete="address-line1"
          className="sm:col-span-2"
        />
        <TextField
          name="town"
          label="Town or city"
          autoComplete="address-level2"
        />
        <TextField
          name="postcode"
          label="Postcode"
          autoComplete="postal-code"
        />
      </fieldset>
      <ChoiceField
        name="premises"
        legend="Where do you operate your business?"
        options={premisesOptions}
      />
      {/* On a small screen the new question could open out of sight. */}
      <Collapse isOpen={premises === 'shop'} onOpened={showShopTenure}>
        <div ref={shopTenure} className="scroll-mb-6">
          <ChoiceField
            name="shopTenure"
            legend="Do you own or lease your shop?"
            options={shopTenureOptions}
          />
        </div>
      </Collapse>
      <div className="grid gap-2">
        <TextField
          name="tradingSince"
          label="What year did you start trading?"
          hint="Not sure? Check your first invoice or tax records."
          inputMode="numeric"
          disabled={notTradingYet}
          className="sm:max-w-96"
        />
        <CheckboxField
          name="notTradingYet"
          label="I haven’t started trading yet"
          affects={['tradingSince']}
        />
      </div>
    </>
  )
}

function ContactFields() {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField
          name="firstName"
          label="First name"
          autoComplete="given-name"
        />
        <TextField
          name="lastName"
          label="Last name"
          autoComplete="family-name"
        />
      </div>
      <TextField
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
      />
    </>
  )
}

function CoverFields() {
  const { formState } = useFormContext<Answers>()
  const [activity, equipment, amount] = useWatch<
    Answers,
    ['activity', 'equipment', 'equipmentAmount']
  >({ name: ['activity', 'equipment', 'equipmentAmount'] })
  const equipmentLimit = parsePounds(amount) || EQUIPMENT_LIMIT

  return (
    <>
      <fieldset
        className="grid gap-6"
        aria-describedby={formState.errors.liability && 'liability-error'}
      >
        <legend className="sr-only">Choose your cover</legend>
        <div className="grid gap-6 md:grid-cols-2">
          <CoverCard
            name="liability"
            photo={coverPhotos.liability}
            protects="Your customers"
            term="Public liability"
            situation="What if a customer slips in your shop?"
            explanation="Helps if someone says your business hurt them or damaged their property."
            limit={formatPounds(LIABILITY_LIMIT)}
          />
          <CoverCard
            name="equipment"
            photo={coverPhotos.equipment}
            protects="Your equipment"
            term="Business equipment"
            situation={
              activity === BAKERY_ID
                ? 'What if your mixer is damaged?'
                : 'What if your equipment is damaged?'
            }
            explanation="Helps repair or replace the equipment you keep at your premises."
            limit={formatPounds(equipmentLimit)}
          />
        </div>
        <FieldError
          id="liability-error"
          message={formState.errors.liability?.message}
        />
      </fieldset>
      {equipment && (
        <div className="grid sm:grid-cols-2">
          <SelectField
            name="equipmentAmount"
            label="How much equipment cover do you need?"
            options={equipmentAmountOptions}
          />
        </div>
      )}
    </>
  )
}

function DetailsFields() {
  return (
    <>
      <TextField
        name="employees"
        label="How many employees do you have?"
        inputMode="numeric"
      />
      <MoneyField
        name="turnover"
        label="What is your yearly turnover?"
        hint="Turnover is everything your business takes in a year, before costs."
      />
      <ChoiceField
        name="claims"
        legend="Have you made a business insurance claim before?"
        options={claimsOptions}
      />
      <TextField
        name="startDate"
        label="When should your cover start?"
        type="date"
        min={TODAY}
      />
    </>
  )
}
