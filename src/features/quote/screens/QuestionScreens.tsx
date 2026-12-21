import { CoverCount } from '../components/CoverCount'
import { ExclusionNote } from '../components/ExclusionNote'
import { StepFields } from '../components/StepFields'
import { StepForm } from '../components/StepForm'
import { useQuote } from '../state/quote-context'

export function ActivityScreen() {
  return (
    <StepForm
      step="activity"
      title="What does your business do?"
      intro="Search, then pick the closest match."
    >
      <StepFields step="activity" />
    </StepForm>
  )
}

export function BusinessScreen() {
  return (
    <StepForm
      step="business"
      title="Tell us about your business"
      intro="We’ll use these details to work out your quote."
    >
      <StepFields step="business" />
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
      <StepFields step="contact" />
    </StepForm>
  )
}

const coverButtonLabels = [
  'Next',
  'Continue with 1 cover',
  'Continue with 2 covers',
]

export function CoverScreen() {
  const { businessName, liability, equipment } = useQuote().state.answers
  return (
    <StepForm
      step="cover"
      title="What would you like to protect?"
      intro={`Choose the cover ${businessName.trim() || 'your business'} needs.`}
      aside={<CoverCount />}
      nextLabel={coverButtonLabels[Number(liability) + Number(equipment)]}
    >
      <StepFields step="cover" />
      <div className="border-t pt-6">
        <ExclusionNote />
      </div>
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
      <StepFields step="details" />
    </StepForm>
  )
}
