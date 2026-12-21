import { useFormContext, useWatch } from 'react-hook-form'

import { formatPounds, parsePounds } from '@/lib/format'
import { TODAY } from '@/lib/today'

import businessEquipmentImage from '../assets/business-equipment.jpg'
import publicLiabilityImage from '../assets/public-liability.jpg'
import { ActivitySearch } from '../components/ActivitySearch'
import { ChoiceField } from '../components/ChoiceField'
import { CoverCard } from '../components/CoverCard'
import { FieldError } from '../components/FieldError'
import { StepForm } from '../components/StepForm'
import { StockExclusion } from '../components/StockExclusion'
import { TextField } from '../components/TextField'
import { BAKERY_ID } from '../model/activities'
import type { Answers } from '../model/answers'
import { claimsOptions, premisesOptions } from '../model/options'
import {
  EQUIPMENT_EXCESS,
  EQUIPMENT_LIMIT,
  LIABILITY_LIMIT,
} from '../model/quote'
import { useQuote } from '../state/quote-context'

export function ActivityScreen() {
  return (
    <StepForm
      step="activity"
      title="What kind of business do you run?"
      intro="Search, then pick the closest match."
    >
      <ActivitySearch label="Type of business" />
    </StepForm>
  )
}

export function BusinessScreen() {
  return (
    <StepForm step="business" title="Tell us about your business">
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
      <TextField
        name="tradingSince"
        label="What year did you start trading?"
        inputMode="numeric"
        className="sm:max-w-80"
      />
    </StepForm>
  )
}

export function ContactScreen() {
  return (
    <StepForm
      step="contact"
      title="Who should we contact?"
      intro="We’ll use these details for your quote and your policy."
    >
      <TextField name="contactName" label="Full name" autoComplete="name" />
      <TextField
        name="email"
        label="Email address"
        type="email"
        autoComplete="email"
      />
    </StepForm>
  )
}

function CoverChoices() {
  const { formState, control } = useFormContext<Answers>()
  const [liability, equipment, amount] = useWatch({
    control,
    name: ['liability', 'equipment', 'equipmentAmount'],
  })
  const { answers } = useQuote().state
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
              answers.activity === BAKERY_ID
                ? 'What if your oven is damaged?'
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
      <StockExclusion />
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

export function CoverScreen() {
  const { businessName } = useQuote().state.answers
  return (
    <StepForm
      step="cover"
      title="What would you like to protect?"
      intro={`Choose the cover ${businessName.trim() || 'your business'} needs.`}
    >
      <CoverChoices />
    </StepForm>
  )
}

export function DetailsScreen() {
  return (
    <StepForm
      step="details"
      title="A few more details"
      intro="These are the last questions before your price."
    >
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
    </StepForm>
  )
}
