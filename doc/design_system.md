# Design System

Use this document to define the visual style and shared UI rules.

## Suggested Sections

| Section | What to include |
| --- | --- |
| Brand direction | The visual personality and overall feel. |
| Color tokens | Primary, secondary, background, surface, text, and state colors. |
| Typography | Fonts, sizes, weights, and line heights. |
| Spacing | A consistent spacing scale. |
| Radius and shadows | Rules for corners, borders, and elevation. |
| Components | Buttons, inputs, cards, navigation, modals, and other UI elements. |
| States | Hover, focus, active, disabled, loading, empty, and error states. |
| Responsive rules | Breakpoints and mobile, tablet, and desktop behavior. |
| Accessibility | Contrast, focus states, semantic elements, and keyboard behavior. |

## Direction

Warm, plain and confident: a neighbourhood bakery's paperwork, not a finance dashboard.

- **Relevance:** start from the owner's bakery, then introduce the insurance term.
- **Clarity:** one topic per screen, everyday words, one obvious next action.
- **Confidence:** the price, limits, excess and exclusions are always visible and correct.

Cream page, black text and outlines, green for the next step. Red, pink, lime, handwriting and the hard shadow are accents, used sparingly.

## Colors

The values live in [`src/index.css`](../src/index.css), the source of truth. This table explains how to use them. If the two disagree, the CSS is right.

| Token | Value | Use |
| --- | --- | --- |
| `cream` | `#FFFEEE` | Page background |
| `white` | `#FFFFFF` | Cards, inputs, text on green or red |
| `black` | `#000000` | Main text, borders, hard shadow |
| `muted-ink` | `#5C5A4F` | Secondary text |
| `green` | `#187C26` | Main actions, with white text |
| `green-dark` | `#0E4F17` | Bottom edge of buttons, and the key amounts: what's due today and the cover limits |
| `green-light` | `#EEF6E1` | Soft green fill |
| `red` | `#C4381D` | Highlight pills and stamps only, never main actions |
| `red-tint` | `#FFF1EE` | Soft red fill |
| `pink` | `#FBA49A` | Fill only, with black text |
| `lime` | `#D5DF7E` | Fill only, with black text |
| `amber` | `#F2B134` | "Needs attention" in the step list. Fill only, with a black "!" and outline |
| `amber-tint` | `#FEF3DC` | The soft box behind what isn't covered, with black text |
| `amber-dark` | `#8A5A00` | The icon in that box |
| `disabled-bg` | `#E9E7D6` | Disabled controls, and a main button whose answers aren't complete yet |
| `selection-start` | `#1F5FD1` | Selected text only, before it fades to red |

## Typography

| Role | Font | Class |
| --- | --- | --- |
| Page headings | Fraunces | `font-serif` |
| Body and UI (default) | Hanken Grotesk | `font-sans` |
| Handwritten notes | Caveat | `font-hand` |
| Condensed headlines and stamps | Anton | `font-display` |

Sizes in use. They come from Tailwind's default scale and are set in `rem`, so they grow with the browser's text size.

| Role | Size / line height | Font and weight | Class |
| --- | --- | --- | --- |
| Price | 72/72px, or 60/60px on a phone | Fraunces, 600 | `text-6xl md:text-7xl` |
| Page heading | 48/60px, or 36/45px on a phone | Fraunces, 600 | `text-4xl md:text-5xl leading-tight` |
| Section heading | 30/36px | Fraunces, 600 | `text-3xl` |
| Card heading | 24/32px | Fraunces, 600 | `text-2xl` |
| Key amount when choosing cover | 30/36px | Hanken Grotesk, 600 | `text-3xl` |
| Key amount in a summary | 24/32px | Hanken Grotesk, 600 | `text-2xl` |
| Small heading, or text beside a price | 20/28px | Hanken Grotesk, 400 or 600 | `text-xl` |
| Intro, or a row that matters more | 18/28px | Hanken Grotesk, 400 to 600 | `text-lg` |
| Body, labels, inputs and buttons | 16/24px | Hanken Grotesk, 400 to 600 | `text-base` |
| Status labels and step numbers | 14/20px | Hanken Grotesk, 500 | `text-sm` |
| Field hints, under a label | 14/20px | Hanken Grotesk, 400, muted | `text-sm` |

- 14px is the smallest size. Use it for short labels and field hints only. A field hint is the one place a short sentence can be 14px, as is common practice; keep it to one short line where possible.
- Show importance with size first, then weight, then colour.
- The Cover wordmark is 30px Fraunces at 700. The only other use of 700 is key words inside a sentence, such as "**4 employees**".

## Spacing

4px base scale. This is Tailwind's default, so `p-1` is 4px, `p-4` is 16px and `p-6` is 24px. Avoid one-off values.

### Fields

- **Text lines up with the field, not its edge.** A label, hint, group question or error above or below a pill-shaped field starts 16px in, where the field's own text starts and its rounded corner ends. Use `fieldInset` from `FieldText`, so the rule lives in one place.
- **A label and its hint stay together:** 4px apart, so the gap between their text is about 8px. The field comes 8px below them.
- A checkbox that belongs to a field, such as "I haven't started trading yet" under the trading year, moves in with it.
- Page headings, cards and buttons stay at the page edge.

## Radius and shadows

- Corners are 24px with 60% smoothing by default. Every size (`rounded`, `rounded-sm` to `rounded-4xl`) gives the same corner, so there is nothing to choose.
- Buttons, inputs and badges are shorter than 48px, so a 24px corner makes them pills.
- `rounded-full` is for true pills and circles, and is never smoothed.
- Every field is a round pill: text inputs, the search box, the dropdown and the choice pills. A field that isn't a shadcn/ui input, such as the native dropdown, uses `rounded-full`, so it doesn't pick up the smoothed card corner.
- Smoothing uses CSS `corner-shape`, which not every browser supports. The others show plain 24px corners.
- Hard shadow: `shadow-hard` (6px right, 6px down, no blur, black)
- Scrollbars inside a component use `scrollbar-muted`: a `muted-ink` handle with no track colour
- Button edge: `shadow-edge` (2px down, no blur, dark green). Main green buttons only. The button sinks into it when pressed

## Components

Build each component when a screen first needs it, and add it here.

**Base** (`src/components/ui`): Button, Input, Label, Textarea, Card, Badge, Popover, Command, Dialog, InputGroup

**Quote journey** (`src/features/quote/components`)

| Component | Used for |
| --- | --- |
| StepList, StepBar | Clickable progress on desktop; a bar that opens the same list on iPad and phone |
| StepForm | One question screen: heading, fields, Back and Next |
| StepFields | The questions for a step, shared by its screen and by editing in place |
| EditableSection | A section of the quote page with Edit, Save and Cancel |
| PricePanel | The top of the quote page: every state of the price, and what changed |
| ScreenHeading | The page heading, which takes focus when a screen opens |
| TextField, ChoiceField, CheckboxField | Label, hint, control and error together |
| FieldHeading, FieldLegend | A field's label and hint, or a group's question, set in line with the field's text |
| RevealQuestion | A follow-up question that opens below the answer it depends on, such as own or lease after choosing a shop. On a small screen the page moves with it as it opens |
| ActivitySearch | The first question, with its list of activities |
| CoverCard | Choosing a cover: what it protects, the term, limit and excess |
| ActionRow | The main button from the middle to the right edge, with Back or Cancel on the left. Both fill the width on a phone |
| SelectField | A native dropdown with the field's label, hint and error. Used for the equipment cover level |
| MoneyField | An amount in pounds with a £ in front. Commas appear as the customer types, and the cursor stays where it was |
| PaymentMethods | The "Pay with" list on the payment page, like a checkout's. "Card" opens the card number, a short expiry date and security code side by side, and the name on the card. The test cards sit where a saved wallet such as Apple Pay would, so paying with one needs no typing. The number spaces itself in fours and the expiry adds its slash as they're typed. The formats live inside the fields, and are read out too |
| CoverFigure | One key amount with its label and explanation. The limit and the excess always get the same weight |
| CoverCount | How many covers are selected, beside the intro on the cover step. Green with a tick once there's at least one, a plain outline at none |
| CoverDetailsDialog | "What's covered and what's not" on a cover card, and the overlay it opens. Fills the screen on a phone |
| PreviousQuote | The old price, crossed out and marked "No longer valid". Only when a new price can't be given, never while one is being worked out |
| PaymentSummary | On the payment page: the business's cover, dates, employees, covers and payments in one card, written from the answers. Open to start with; the header closes it and still shows the monthly price |
| PaymentPlan | What's due today, largest and in dark green, then the payments left, fees and the yearly total |
| CoverSummary | Each cover with its limit on the right. The excess is the same size, in a soft green box |
| CoverPeriod | The first and last day of cover |
| ReadyPrice | The price, how much it changed, then short labelled facts: why, the cover limits and the dates. The change is large and black, never red, so a higher price doesn't look like an error |
| ExclusionNote | What isn't covered. Explained in full on the cover step, review and accept, and policy pages, and as one short line on the quote. Information only, so no checkbox |
| Notice | Messages and errors, always with an icon and text. Not for exclusions, which aren't something to fix |
| SaveIndicator | "Answers save as you go" before the first answer, then "Saved", or "Couldn’t save". It stays still while the customer types |
| Disclosure | A heading that opens and closes what's under it, with the same motion as the step list |
| DemoGuide | "Demo guide" in the header, beside the name. The save status shows on the first question only, under the step bar on a phone and tablet. A failed save always shows. Both use the hint style, so they don't pull attention from the name. Opens the replay guide over the page, so the link still starts on the first question. Its button says "Start the quote", or "Back to your quote" once there's progress |
| DemoControls | For reviewers only, closed at first: starting over, and short steps to see a price update or a payment fail |

**Purchase part:** cover summary; payment plan; test cards and payment form; policy card; receipt with a red "Paid" stamp

## States

- Errors use an icon and a message, never colour alone.
- Anything that isn't covered sits in a soft amber box with a thin line icon, so it's easy to find but doesn't look like an error. The icon is an "i", and a triangle on review and accept, the last check before buying.
- Steps: an empty circle (not started), a green tick (done), or amber with "!" (needs attention). Warn only about a step the customer has visited and left unfinished.
- Other states: TODO

## Responsive rules

A main button looks inactive (grey, `aria-disabled`) until its answers are complete, then turns green. It can still be pressed, and pressing it shows what's missing, so nobody is stuck wondering why nothing happens.

The main button is always in the same place: from the middle to the right edge on desktop and iPad, full width on a phone. In a narrow box (the price card, the welcome back card, the payment form and overlays) it fills the box. Edit and other small buttons sit on the right, beside what they change.

The step list and the questions start in the same place on every screen on desktop and iPad: headings fit on one line, and every question screen has an intro line, so the questions start at the same height. On desktop the step list stays in view while the page scrolls. Only the current stage shows its steps, and it glides open and closed (instantly with reduced motion).

Design for desktop first, then check every screen on iPad and phone before it counts as finished.

| Device | Width | Layout |
| --- | --- | --- |
| Desktop | 1024px and up | Step list on the left, content on the right, cover cards side by side |
| iPad | 640px to 1023px | Step bar on top that opens the step list, cover cards side by side where they fit |
| Phone | Below 640px | One column, full-width main button |

- Nothing scrolls sideways at 320px wide or with text at 200%.
- Touch targets are 44x44px where possible, and never below 24x24px.

## Accessibility

WCAG 2.2 AA at minimum. The rules are in [CLAUDE.md](CLAUDE.md), and the contrast ratios are noted beside the colours in `src/index.css`.
