import { useFormContext, useWatch } from 'react-hook-form'

import { formatPounds, parsePounds } from '@/lib/format'
import { TODAY } from '@/lib/today'

import businessEquipmentImage from '../assets/business-equipment.jpg'
import publicLiabilityImage from '../assets/public-liability.jpg'
import { BAKERY_ID } from '../model/activities'
import type { Answers } from '../model/answers'
import { claimsOptions, premisesOptions } from '../model/options'
import {
  EQUIPMENT_EXCESS,
  EQUIPMENT_LIMIT,
  LIABILITY_LIMIT,
} from '../model/quote'
import type { QuestionStep } from '../model/steps'
import { ActivitySearch } from './ActivitySearch'
import { CheckboxField } from './CheckboxField'
import { ChoiceField } from './ChoiceField'
import { CoverCard } from './CoverCard'
import { FieldError } from './FieldError'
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
  const notTradingYet = useWatch<Answers, 'notTradingYet'>({
    name: 'notTradingYet',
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
        legend="Which best describes your premises?"
        options={premisesOptions}
      />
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
      <TextField name="contactName" label="Full name" autoComplete="name" />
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
  const [activity, liability, equipment, amount] = useWatch<
    Answers,
    ['activity', 'liability', 'equipment', 'equipmentAmount']
  >({ name: ['activity', 'liability', 'equipment', 'equipmentAmount'] })
  const count = Number(liability) + Number(equipment)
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
            image={publicLiabilityImage}
            protects="Your customers"
            term="Public liability"
            situation="What if a customer slips in your shop?"
            explanation="Helps if someone says your business hurt them or damaged their property."
            limit={formatPounds(LIABILITY_LIMIT)}
          >
            The most we’d pay, subject to policy terms.
          </CoverCard>
          <CoverCard
            name="equipment"
            image={businessEquipmentImage}
            protects="Your equipment"
            term="Business equipment"
            situation={
              activity === BAKERY_ID
                ? 'What if your mixer is damaged?'
                : 'What if your equipment is damaged?'
            }
            explanation="Helps repair or replace the equipment you keep at your premises."
            limit={formatPounds(equipmentLimit)}
          >
            The most we’d pay, subject to policy terms. You pay the first{' '}
            {formatPounds(EQUIPMENT_EXCESS)} of each equipment claim. This is
            called the excess.
          </CoverCard>
        </div>
        <FieldError
          id="liability-error"
          message={formState.errors.liability?.message}
        />
        <p aria-live="polite" className="font-semibold">
          {count === 1 ? '1 cover selected' : `${count} covers selected`}
        </p>
      </fieldset>
      <div className="grid gap-6 sm:grid-cols-2">
        {equipment && (
          <TextField
            name="equipmentAmount"
            label="How much equipment cover do you need?"
            prefix="£"
            inputMode="numeric"
          />
        )}
        <TextField
          name="startDate"
          label="When should your cover start?"
          type="date"
          min={TODAY}
        />
      </div>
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
        className="sm:max-w-80"
      />
      <TextField
        name="turnover"
        label="What is your yearly turnover?"
        hint="Turnover is everything your business takes in a year, before costs."
        prefix="£"
        inputMode="numeric"
        className="sm:max-w-96"
      />
      <ChoiceField
        name="claims"
        legend="Have you made a business insurance claim before?"
        options={claimsOptions}
      />
    </>
  )
}
